"""Generate IACLE edition from canonical Manchester pages and central edition config."""
import json,re,html
from pathlib import Path
ROOT=Path(__file__).resolve().parent
CFG=json.loads((ROOT/'editions.json').read_text())
VERSION='v'+CFG['version']
MODULES={x['file']:x['title'] for x in CFG['modules']}
def enabled(edition):
    v=CFG[edition]['enabled']
    files=list(MODULES) if v=='all' else v
    if not files or files[0]!='index.html' or len(set(files))!=len(files) or not set(files)<=set(MODULES):
        raise ValueError('Enable index.html first, with unique known modules.')
    return files
def nav(edition,current):
    return '<nav aria-label="Calculators" class="nav">'+''.join(
        '<a '+('aria-current="page" ' if file==current else '')+'href="'+file+'">'+html.escape(MODULES[file])+'</a>' for file in enabled(edition))+'</nav>'
def sponsor():
    groups=[]
    for group in CFG['iacle']['sponsors']:
        logos=''.join('<img class="sponsor-logo" src="../iacle-assets/'+html.escape(logo['file'])+'" alt="'+html.escape(logo['name'])+'">' for logo in group['logos'])
        groups.append('<section class="sponsor-tier"><h3>'+html.escape(group['tier'])+'</h3><div class="sponsor-logos" style="--count:'+str(len(group['logos']))+'">'+logos+'</div></section>')
    return '<div class="iacle-sponsor-wrap"><section class="sponsor-panel" aria-label="IACLE industry partners"><h2>IACLE industry partners</h2>'+''.join(groups)+'<p class="review-notice">2027 sponsorship brochure</p>'+'</section></div>'
def source(file):
    p=ROOT/file
    s=p.read_text()
    s=re.sub(r'(<span class="version"(?: title="Private review build")?>)v[0-9.]+(</span>)',r'\g<1>'+VERSION+r'\2',s)
    s=s.replace(' title="Private review build"', '')
    s=re.sub(r'<nav aria-label="Calculators" class="nav">.*?</nav>',nav('manchester',file),s,count=1)
    # Neutral developer credit is not an ownership determination.
    s=s.replace('Developed by PB Morgan (2026) and © University of Manchester (2026)<br>Developed with AI assistance','Developed by PB Morgan (2026) with AI assistance')
    s=s.replace('Developed by PB Morgan (2026) · © University of Manchester (2026) · Teaching prototype v0.3.1','Developed by PB Morgan (2026) with AI assistance · Teaching prototype v0.3.1')
    p.write_text(s)
    return s
def generate_iacle(file,s):
    s=re.sub(r'<nav aria-label="Calculators" class="nav">.*?</nav>',nav('iacle',file),s,count=1)
    # Share scripts, fonts and styles from the canonical root. Page links remain relative to edition.
    def rel(m):
        attr,val=m.group(1),m.group(2)
        if val in MODULES or val=='manifest.webmanifest' or val.startswith(('#','http','mailto:','data:','../')):return m.group(0)
        if val in ['contact-lenses-192.png','contact-lenses-180.png']:return m.group(0)
        if (ROOT/val).is_file():return attr+'="../'+val+'"'
        return m.group(0)
    s=re.sub(r'\b(src|href)="([^"]+)"',rel,s)
    s=s.replace('url(\'OpenSans-', 'url(\'../OpenSans-')
    s=s.replace('href="contact-lenses-192.png"','href="../iacle-assets/icon-192.png"').replace('href="contact-lenses-180.png"','href="../iacle-assets/icon-180.png"')
    s=s.replace('src="contact-lenses-192.png" alt="Contact lenses · Optometry Manchester"','src="../iacle-assets/logo.png" alt="International Association of Contact Lens Educators (IACLE)"')
    s=s.replace('Optometry · University of Manchester','IACLE · Contact lens education')
    s=re.sub(r'<title>(.*?)</title>',r'<title>IACLE · \1</title>',s,count=1)
    s=s.replace('<meta name="theme-color" content="#660099">','<meta name="theme-color" content="#0777a1">')
    s=s.replace('</head>','<link rel="stylesheet" href="../iacle-assets/theme.css"></head>',1)
    s=s.replace('<footer>',sponsor()+'<footer>',1)
    return s
def make_workers():
    # Each edition owns its own scope and cache key. Cache shared runtime from /iacle/ too.
    base=(ROOT/'sw.js').read_text()
    base=re.sub(r'const CACHE = PREFIX \+ "v[0-9.]+";',f'const CACHE = PREFIX + "{VERSION}";',base)
    root_assets=re.findall(r'"\./([^"]+)"',base.split('const scope')[0])
    shared=[x for x in root_assets if x not in MODULES and x!='manifest.webmanifest' and not x.startswith('contact-lenses-')]
    man=['./']+['./'+x for x in enabled('manchester')+shared+['manifest.webmanifest','contact-lenses-192.png','contact-lenses-512.png','contact-lenses-maskable.png','contact-lenses-180.png']]
    def worker(assets,scope):
        result=re.sub(r'const ASSETS = \[.*?\];','const ASSETS = '+json.dumps(assets,indent=2)+';',base,flags=re.S,count=1)
        if scope=='iacle':result=result.replace(' || !url.href.startsWith(scope)','')
        return result
    (ROOT/'sw.js').write_text(worker(man,'manchester'))
    iacle=['./']+['./'+x for x in enabled('iacle')+['manifest.webmanifest']]+['../'+x for x in shared]
    iacle+=['../iacle-assets/'+p.name for p in sorted((ROOT/'iacle-assets').glob('*')) if p.is_file()]
    (ROOT/'iacle/sw.js').write_text(worker(iacle,'iacle'))
def main():
    out=ROOT/'iacle';out.mkdir(exist_ok=True)
    for path in out.glob('*.html'):
        if path.name not in enabled('iacle'):path.unlink()
    for file in MODULES:
        s=source(file)
        if file in enabled('iacle'):(out/file).write_text(generate_iacle(file,s))
    m=json.loads((ROOT/'manifest.webmanifest').read_text());m.update(name='IACLE CL Calculator',short_name='IACLE CL',theme_color='#0777a1')
    m['icons']=[{'src':'../iacle-assets/icon-192.png','sizes':'192x192','type':'image/png','purpose':'any'},{'src':'../iacle-assets/icon-512.png','sizes':'512x512','type':'image/png','purpose':'any'},{'src':'../iacle-assets/icon-maskable.png','sizes':'512x512','type':'image/png','purpose':'maskable'}]
    (out/'manifest.webmanifest').write_text(json.dumps(m,indent=2)+'\n')
    make_workers()
if __name__=='__main__':main()
