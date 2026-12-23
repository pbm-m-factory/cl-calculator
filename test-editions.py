"""Static, dependency-free edition build integrity checks."""
from html.parser import HTMLParser
from pathlib import Path
import json, re, hashlib, subprocess, sys
root = Path(__file__).resolve().parent
cfg = json.loads((root/'editions.json').read_text())
all_pages = [m['file'] for m in cfg['modules']]
def pages(e):
    return (all_pages if cfg[e]['enabled'] == 'all' else cfg[e]['enabled']) + (['about.html'] if e=='iacle' else [])
class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(); self.nav=False; self.links=[]; self.active=[]; self.assets=[]; self.sponsors=[]; self.scripts=[]; self.feed(path.read_text())
    def handle_starttag(self, tag, pairs):
        a=dict(pairs)
        if tag=='nav' and a.get('aria-label')=='Calculators': self.nav=True
        if self.nav and tag=='a':
            self.links.append(a['href'])
            if a.get('aria-current')=='page':self.active.append(a['href'])
        if tag=='img' and 'sponsor-logo' in a.get('class','').split():self.sponsors.append((a['src'],a['alt']))
        if tag=='script' and 'src' in a:self.scripts.append(a['src'])
        for attr in ('href','src'):
            if attr in a and not a[attr].startswith(('http:','https:','mailto:','#','data:')): self.assets.append(a[attr])
    def handle_endtag(self,tag):
        if tag=='nav':self.nav=False
for e,folder in [('manchester',root),('iacle',root/'iacle')]:
    for name in pages(e):
        file=folder/name; h=file.read_text(); p=Page(file)
        assert p.links==pages(e),(e,name,p.links)
        assert p.active==[name],(e,name,p.active)
        assert 'v'+cfg['version'] in h
        assert '© University of Manchester' not in h
        assert '<h1>Contact Lens Calculator</h1>' in h
        assert 'with AI assistance' not in h
        assert 'CL Calculator' not in h
        assert 'Contact Lens Calculator</title>' in h
        for link in p.assets: assert (folder/link.split('#')[0]).exists(),(name,link)
        if e=='iacle':
            expected=[('../iacle-assets/'+l['file'],l['name']) for g in cfg['iacle']['sponsors'] for l in g['logos']]
            assert p.sponsors==expected
            assert 'href="../iacle-assets/theme.css"' in h
            assert 'src="../iacle-assets/logo.png"' in h
            assert 'Optometry Manchester' not in h
            assert 'IACLE · Contact lens education' not in h
            assert 'Teaching context:' not in h
            assert not re.search(r'Sessions? 0[1-9]',h)
            assert '2027 sponsorship brochure' in h
            assert '../iacle-assets/localisation.js' in p.scripts
            if name!='about.html': assert [(folder/x).resolve() for x in p.scripts if x!='../iacle-assets/localisation.js']==[(root/x).resolve() for x in Page(root/name).scripts]
        else:
            assert not p.sponsors
            assert "Teaching context:" in h
            assert "localisation.js" not in h
    manifest=json.loads((folder/'manifest.webmanifest').read_text())
    assert manifest['scope']=='./' and manifest['id']=='./'
    assert manifest['name']==manifest['short_name']=='Contact Lens Calculator'
    for icon in manifest['icons']:assert (folder/icon['src']).is_file()
    sw=(folder/'sw.js').read_text()
    assets=json.loads(re.search(r'const ASSETS = (\[.*?\]);',sw,re.S).group(1))
    for a in assets:assert (folder/a).exists(),(e,a)
    assert 'v'+cfg['version'] in sw
    assert all('./'+p in assets for p in pages(e))
    assert len(assets)==len(set(assets))
def snapshot():
    return {str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file() and '.git' not in p.parts and '__pycache__' not in p.parts}
before=snapshot()
subprocess.run([sys.executable,str(root/'build-editions.py')],check=True)
assert before==snapshot(),'Builder is not idempotent'
print('Edition navigation, shared scripts, sponsor panels, local assets, manifests, cache lists and idempotence: passed.')
