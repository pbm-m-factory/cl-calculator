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
    pages={file:MODULES[file] for file in enabled(edition)}
    if edition=='iacle':pages['about.html']='About IACLE'
    return '<nav aria-label="Calculators" class="nav">'+''.join(
        '<a '+('aria-current="page" ' if file==current else '')+'href="'+file+'">'+html.escape(title)+'</a>' for file,title in pages.items())+'</nav>'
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
    s=s.replace('Developed by PB Morgan (2026) and © University of Manchester (2026)<br>Developed with AI assistance','Developed by PB Morgan (2026)')
    s=s.replace('Developed by PB Morgan (2026) · © University of Manchester (2026) · Teaching prototype v0.3.1','Developed by PB Morgan (2026) · Teaching prototype v0.3.1')
    s=s.replace(" with AI assistance", "").replace("CL Calculator", "Contact Lens Calculator")
    p.write_text(s)
    return s
def generate_iacle(file,s):
    # Manchester teaching-session context is edition-specific; independent model limitations stay shared.
    s=re.sub(r'<section class="teaching-context[^"]*">.*?</section>\s*','',s,flags=re.S)
    s=re.sub(r'<nav aria-label="Calculators" class="nav">.*?</nav>',nav('iacle',file),s,count=1)
    # Share scripts, fonts and styles from the canonical root. Page links remain relative to edition.
    def rel(m):
        attr,val=m.group(1),m.group(2)
        if val in MODULES or val=='about.html' or val=='manifest.webmanifest' or val.startswith(('#','http','mailto:','data:','../')):return m.group(0)
        if val in ['contact-lenses-192.png','contact-lenses-180.png']:return m.group(0)
        if (ROOT/val).is_file():return attr+'="../'+val+'"'
        return m.group(0)
    s=re.sub(r'\b(src|href)="([^"]+)"',rel,s)
    s=s.replace('url(\'OpenSans-', 'url(\'../OpenSans-')
    s=s.replace('href="contact-lenses-192.png"','href="../iacle-assets/icon-192.png"').replace('href="contact-lenses-180.png"','href="../iacle-assets/icon-180.png"')
    s=s.replace('src="contact-lenses-192.png" alt="Contact lenses · Optometry Manchester"','src="../iacle-assets/logo.png" alt="International Association of Contact Lens Educators (IACLE)"')
    s=s.replace('<p>Optometry · University of Manchester</p>','')
    s=re.sub(r'<title>(.*?)</title>',r'<title>IACLE · \1</title>',s,count=1)
    s=s.replace('<meta name="theme-color" content="#660099">','<meta name="theme-color" content="#0777a1">')
    s=s.replace('</head>','<link rel="stylesheet" href="../iacle-assets/theme.css"><script src="../iacle-assets/localisation.js" defer></script></head>',1)
    s=s.replace('<footer>',sponsor()+'<footer>',1)
    return s
def about_page():
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0777a1">
<title>About IACLE · Contact Lens Calculator</title>
<link rel="stylesheet" href="../styles.css">
<link rel="stylesheet" href="../iacle-assets/theme.css">
<link rel="icon" href="../iacle-assets/icon-192.png">
<link rel="apple-touch-icon" href="../iacle-assets/icon-180.png">
<link rel="manifest" href="manifest.webmanifest">
<script src="../pwa.js" defer></script>
<script src="../iacle-assets/localisation.js" defer></script>
</head>
<body>
<header class="masthead"><div class="wrap head">
<div class="brand-icon"><img src="../iacle-assets/logo.png" alt="International Association of Contact Lens Educators (IACLE)"></div>
<div><h1>Contact Lens Calculator</h1></div>
<span class="version">{VERSION}</span>
</div></header>
<main class="wrap">
{nav('iacle','about.html')}
<section class="panel">
<div class="panel-heading"><h2>About IACLE</h2><p>International Association of Contact Lens Educators</p></div>
<div class="panel-body">
<h3>Our mission</h3>
<p>IACLE advances contact lens education internationally to improve the quality of contact lens practice and patient care. Founded in 1979, the Association supports educators and institutions around the world through teaching resources, professional development, qualifications and a global network of colleagues.</p>
<h3>Join IACLE</h3>
<p>Become part of an international community of contact lens educators. Visit the IACLE website and its Membership menu for eligibility, benefits and application information.</p>
<p><a href="https://www.iacle.org/">IACLE website</a> · <a href="https://iacle.s3.amazonaws.com/uploads/2023/11/Join_IACLE_Brochure_Final_13.11.23.pdf">How to join IACLE (membership brochure)</a></p>
<h3>Our industry partners</h3>
<p>We gratefully acknowledge the support of our industry partners. Their investment in education helps IACLE develop and share resources, connect educators and extend the reach of contact lens education worldwide.</p>
</div></section>
{sponsor()}
<footer>Educational prototype · Verify results independently before clinical use.<br><span class="credit">Developed by PB Morgan (2026)</span></footer>
</main>
</body></html>
"""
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
    iacle=['./']+['./'+x for x in enabled('iacle')+['about.html','manifest.webmanifest']]+['../'+x for x in shared]
    iacle+=['../iacle-assets/'+p.name for p in sorted((ROOT/'iacle-assets').glob('*')) if p.is_file()]
    (ROOT/'iacle/sw.js').write_text(worker(iacle,'iacle'))
def main():
    out=ROOT/'iacle';out.mkdir(exist_ok=True)
    for path in out.glob('*.html'):
        if path.name not in enabled('iacle')+['about.html']:path.unlink()
    for file in MODULES:
        s=source(file)
        if file in enabled('iacle'):(out/file).write_text(generate_iacle(file,s))
    (out/'about.html').write_text(about_page())
    m=json.loads((ROOT/'manifest.webmanifest').read_text());m.update(name='Contact Lens Calculator',short_name='Contact Lens Calculator',theme_color='#0777a1')
    m['icons']=[{'src':'../iacle-assets/icon-192.png','sizes':'192x192','type':'image/png','purpose':'any'},{'src':'../iacle-assets/icon-512.png','sizes':'512x512','type':'image/png','purpose':'any'},{'src':'../iacle-assets/icon-maskable.png','sizes':'512x512','type':'image/png','purpose':'maskable'}]
    (out/'manifest.webmanifest').write_text(json.dumps(m,indent=2)+'\n')
    make_workers()
if __name__=='__main__':main()
