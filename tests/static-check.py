from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / "public"

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.attrs=[]; self.title=''; self.title_depth=0; self.h1=0; self.links=[]; self.schemas=[]; self.current_script=None; self.stack=[]
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        if tag=='title': self.title_depth=1
        hidden=(self.stack[-1][1] if self.stack else False) or ('hidden' in attrs)
        if tag=='h1' and not hidden: self.h1 += 1
        if tag not in ('area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'): self.stack.append((tag,hidden))
        if tag in ('a','link','script','img'):
            key={'a':'href','link':'href','script':'src','img':'src'}[tag]
            if attrs.get(key): self.links.append((tag,attrs[key]))
        if tag=='script' and attrs.get('type')=='application/ld+json': self.current_script=[]
    def handle_endtag(self, tag):
        if tag=='title': self.title_depth=0
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0]==tag:
                del self.stack[i:]; break
        if tag=='script' and self.current_script is not None:
            self.schemas.append(''.join(self.current_script)); self.current_script=None
    def handle_data(self, data):
        if self.title_depth: self.title += data
        if self.current_script is not None: self.current_script.append(data)

pages=[ROOT/'index.html',ROOT/'404.html',*sorted(ROOT.glob('*/index.html'))]
for page in pages:
    parser=PageParser(); parser.feed(page.read_text(encoding='utf-8'))
    if page.name!='404.html':
        assert parser.title.strip(), f'missing title: {page}'
        html_text=page.read_text(encoding='utf-8')
        assert 'name="description"' in html_text, f'missing meta description: {page}'
        assert parser.h1==1, f'expected one h1 on {page}, found {parser.h1}'
    for schema in parser.schemas:
        json.loads(schema)
    for tag, href in parser.links:
        if href.startswith('/') and not href.startswith('//'):
            route=urlparse(href).path
            if route in ('/',''): local=ROOT/'index.html'
            elif route.endswith('/'):
                local=ROOT/route.lstrip('/')/'index.html'
            else: local=ROOT/route.lstrip('/')
            assert local.exists(), f'broken local {tag} reference {href} from {page.relative_to(ROOT)}'

routes=json.loads((ROOT/'manus-routes.json').read_text())['routes']
assert len(routes)==7
assert {entry['path'] for entry in routes}=={'/','/about/','/privacy-policy/','/terms/','/disclaimer/','/contact/','/accessibility/'}
xml=ET.parse(ROOT/'sitemap.xml').getroot()
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
locs=[node.text for node in xml.findall('s:url/s:loc',ns)]
assert len(locs)==7
assert len({urlparse(loc).path.rstrip('/') or '/' for loc in locs})==7
home=(ROOT/'index.html').read_text(encoding='utf-8')
assert 'src="/assets/hero-birthday.webp"' in home and '/manus-storage/' not in home
for page in ROOT.glob('*/index.html'):
    assert '<ul><a ' not in page.read_text(encoding='utf-8'), f'invalid support-page list markup: {page}'
faq=re.search(r'<div class="faq-list" id="faq-list">(.*?)</div>',home,re.S).group(1)
questions=re.findall(r'<summary>(.*?)</summary>',faq)
assert len(questions)==7, f'expected seven static FAQs, got {len(questions)}'
home_parser=PageParser(); home_parser.feed(home)
faq_nodes=[schema for schema in home_parser.schemas if json.loads(schema).get('@type')=='FAQPage']
assert len(faq_nodes)==1
schema_questions=[item['name'] for item in json.loads(faq_nodes[0])['mainEntity']]
assert questions==schema_questions, 'FAQPage structured data does not exactly match static visible FAQs'
script=(ROOT/'assets/js/app.js').read_text(encoding='utf-8')
assert 'innerHTML' not in script, 'unsafe HTML injection API found'
assert "bdayora.lang" in script, 'locale preference must be the only app storage key'
assert 'navigator.share' in script and 'wa.me/?text=' in script
assert 'editedAfterGenerate' in script and "ArrowRight" in script
assert (ROOT/'_headers').is_file() and (ROOT/'_redirects').is_file() and (ROOT/'robots.txt').is_file()
print(f'PASS: {len(pages)} crawlable HTML files, route references, JSON-LD syntax, 7 FAQs, metadata, static safety and deployment files.')
