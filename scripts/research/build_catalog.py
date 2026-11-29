"""Builds the Research and evidence catalog from the material already in the application.

    python scripts/research/build_catalog.py            # catalog + inventory (uses link-status.json if present)
    python scripts/research/build_catalog.py --check    # also open every outside link and record the result

Writes lib/content/research-catalog.json and output/research-inventory.csv. No paid service; link checks are
ordinary page requests.
"""
import concurrent.futures as cf
import csv
import json
from pathlib import Path
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

ROOT = Path(__file__).resolve().parents[2]
STATUS = ROOT / 'scripts/research/link-status.json'
OUT = ROOT / 'lib/content/research-catalog.json'


def load(path):
    return json.loads((ROOT / path).read_text(encoding='utf8'))


TOPICS = [
    ('Disability inclusion and rights', r'disab|ada\b|olmstead|waiver|accommodat|self.direct|person.centered|504|guardian|long.term services|hcbs'),
    ('Language access and communication', r'language|interpret|translat|plain|limited english|lep\b|communicat|accessib|wcag|508|caption|document'),
    ('Communities and culture', r'communit|cultur|tribal|nation|immigra|refugee|indian|somali|hmong|latino|karen|oromo|deaf|faith|religio|lgbt|veteran|rural'),
    ('Leadership and teams', r'leader|supervis|manag|team|psychological safety|conflict|coaching|meeting'),
    ('Workforce and hiring', r'hiring|recruit|workforce|employee|employment|retention|career|interview|respectful workplace|harass'),
    ('Data and measurement', r'data|measure|statistic|census|survey|disparit|outcome|dashboard'),
    ('Equity policy and practice', r'equity|discriminat|civil rights|title vi|policy|bias|racis|inclusion'),
    ('Health and human services', r'health|medicaid|human services|child|aging|mental|substance|benefit|eligib|food|housing'),
]


def topics_for(*texts):
    blob = ' '.join(t for t in texts if t).lower()
    found = [name for name, pattern in TOPICS if re.search(pattern, blob)]
    return found[:3] or ['General']


def evidence_kind(href, host, title):
    h = (host or '').lower()
    t = title.lower()
    if re.search(r'(^|\.)doi\.org$|pubmed|ncbi\.nlm|sagepub|tandfonline|wiley|springer|sciencedirect|apa\.org|journals\.|jstor|frontiersin|plos|nature\.com|bmj\.com|oup\.com|cambridge\.org|aom\.org|emerald', h):
        return 'Published study or article'
    if re.search(r'revisor\.mn\.gov|ecfr\.gov|law\.cornell|uscode|federalregister|congress\.gov|courtlistener|justia', h) or re.search(r'\bstatute|\bc\.f\.r|minnesota rules|public law|executive order', t):
        return 'Law, rule or order'
    if re.search(r'w3\.org|section508|iso\.org', h):
        return 'Technical standard'
    if re.search(r'census\.gov|mncompass|data\.|demograph|statistics|bls\.gov', h) or re.search(r'\bdata\b|statistics|dashboard', t):
        return 'Data source'
    if h.endswith('.gov') or h.endswith('.mn.us') or 'mn.gov' in h:
        return 'Government policy, guidance or report'
    if h.endswith('.edu'):
        return 'University resource'
    return 'Organization or practitioner resource'


def entry(**k):
    k.setdefault('authors', '')
    k.setdefault('year', '')
    k.setdefault('note', '')
    k.setdefault('cited', [])
    k['title'] = re.sub(r'\s+', ' ', k['title']).strip()
    return k


def build():
    items = []

    # 1. Cultural intelligence studies (checked against Crossref).
    source = (ROOT / 'lib/content/cq-research.ts').read_text(encoding='utf8')
    for m in re.finditer(r'\{ title: "(.*?)", authors: "(.*?)", year: (\d+), venue: "(.*?)".*?doi: "(.*?)".*?about: "(.*?)",', source, re.S):
        title, authors, year, venue, doi, about = m.groups()
        items.append(entry(title=title, type='Research studies', evidence='Published study or article', authors=authors, year=year,
                           source=venue, href=f'https://doi.org/{doi}', note=about, topics=topics_for(title, about, 'culture')))

    # Organization case studies. Labeled so they never pass as research.
    source = (ROOT / 'lib/content/cq-case-studies.ts').read_text(encoding='utf8')
    for m in re.finditer(r'\{ id: "([a-z-]+)", title: "(.*?)", setting: "(.*?)",\s+did: "(.*?)",', source, re.S):
        slug, title, setting, did = m.groups()
        items.append(entry(title=title, type='Case studies', evidence='Organization case study (not independent research)', source='Cultural Intelligence Center',
                           href=f'/learn/cultural-intelligence/research/case-studies#{slug}', note=f'{setting}. {did}'[:220],
                           topics=topics_for(title, setting, did, 'culture')))

    # 2. Outside sources cited anywhere in the program.
    register = load('data/source-register/source-register.json')
    for s in register['sources']:
        if s['kind'] != 'external' or not s.get('href'):
            continue
        cited = []
        for c in s['citations']:
            pair = {'title': c['resourceTitle'], 'href': c['route']}
            if pair not in cited:
                cited.append(pair)
        kind = evidence_kind(s['href'], s.get('host'), s['title'])
        area = {'Published study or article': 'Research studies', 'Law, rule or order': 'Laws and policies', 'Data source': 'Data and measures',
                'Technical standard': 'Guides and toolkits', 'Government policy, guidance or report': 'Government guidance and reports',
                'University resource': 'Guides and toolkits', 'Organization or practitioner resource': 'Guides and toolkits'}[kind]
        items.append(entry(title=s['title'], type=area, evidence=kind, source=s.get('host') or '', href=s['href'], cited=cited[:4],
                           topics=topics_for(s['title'], ' '.join(c['title'] for c in cited))))

    # 3. Disability services policy summaries.
    for p in load('lib/content/hub/dsd-policies.json').get('policies', []):
        pid = p.get('id') or p.get('slug')
        items.append(entry(title=p.get('title') or p.get('name'), type='Laws and policies', evidence='Plain-language policy summary', source=str(p.get('kind') or ''),
                           href=f'/community-outreach/policies/{pid}', note=str(p.get('summary') or p.get('plainSummary') or '')[:220],
                           topics=topics_for(p.get('title', ''), str(p.get('appliesTo', '')), 'disability')))

    # 4. Minnesota community briefs (the pages listed on /minnesota-communities).
    for href, title in load('scripts/research/communities.json').items():
        items.append(entry(title=title, type='Minnesota communities', evidence='Program community brief', source='This program', href=href,
                           note='Background for preparation. It is never a profile of an individual.', topics=topics_for(title, 'community')))

    # 5. Data pages inside the application.
    for title, href, note in [('Equity baseline', '/data/equity-baseline', 'Agency equity measures and what they cover.'),
                              ('Equity baseline glossary', '/data/equity-baseline/glossary', 'Terms used in the equity measures.')]:
        items.append(entry(title=title, type='Data and measures', evidence='Program data page', source='This program', href=href, note=note, topics=['Data and measurement', 'Equity policy and practice']))

    # 6. Book and reading summaries. Labeled as books so they never pass as research.
    for r in load('lib/content/reading-collection.json'):
        authors = r.get('authors')
        items.append(entry(title=r['title'], type='Books and reading summaries', evidence='Book summary (not research evidence)',
                           authors=', '.join(authors) if isinstance(authors, list) else (authors or ''), source=r.get('section', ''),
                           href=f"/learn/readings/{r['id']}", note=str(r.get('overview') or '')[:220],
                           topics=topics_for(r['title'], ' '.join(r.get('themes') or []))))

    # Follow the application's own link rules: reviewed replacements are used, withdrawn addresses are dropped.
    moved = {r['from'].split('#')[0].rstrip('/'): r['to'] for r in load('data/source-readings/source-redirects.json')}
    gone = set(load('data/source-readings/unavailable.json'))
    kept = []
    for item in items:
        if item['href'].startswith('http'):
            base = item['href'].split('#')[0].rstrip('/')
            item['href'] = moved.get(base, item['href'])
            if item['href'].split('#')[0].rstrip('/') in gone:
                continue
        kept.append(item)
    items = kept

    unique, keys = [], set()
    for item in items:
        key = item['href'].rstrip('/').lower()
        if item['title'] and key not in keys:
            keys.add(key)
            unique.append(item)
    unique.sort(key=lambda i: re.sub(r'^(the|a|an)\s+|^[^a-z0-9]+', '', i['title'].lower()))
    return unique


def check_link(url):
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36',
               'Accept': 'text/html,application/pdf,*/*'}
    for attempt in range(2):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as response:
                return 'opens'
        except urllib.error.HTTPError as error:
            if error.code in (404, 410):
                return 'not found'
            if urllib.parse.urlsplit(url).netloc == 'doi.org' and error.code in (403, 401, 429):
                return 'opens'  # the DOI resolved; the publisher refused an automated reader
            return f'not confirmed ({error.code})'
        except Exception as error:
            last = type(error).__name__
    return f'not confirmed ({last})'


def main():
    items = build()
    status = json.loads(STATUS.read_text(encoding='utf8')) if STATUS.exists() else {}
    if '--check' in sys.argv or '--check-new' in sys.argv:
        urls = sorted({i['href'] for i in items if i['href'].startswith('http') and ('--check' in sys.argv or i['href'] not in status)})
        with cf.ThreadPoolExecutor(max_workers=8) as pool:
            for url, result in zip(urls, pool.map(check_link, urls)):
                status[url] = result
        STATUS.write_text(json.dumps(status, indent=0, sort_keys=True), encoding='utf8')
    for i in items:
        i['link'] = status.get(i['href'], 'not yet checked') if i['href'].startswith('http') else 'inside the application'

    # The page shows only links that open (owner rule: no dead links); everything is listed in the inventory.
    shown = [{k: v for k, v in i.items() if k != 'link' and v not in ('', [])} for i in items if i['link'] in ('opens', 'inside the application')]
    OUT.write_text(json.dumps(shown, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
    (ROOT / 'output').mkdir(exist_ok=True)
    with open(ROOT / 'output/research-inventory.csv', 'w', newline='', encoding='utf-8-sig') as handle:
        writer = csv.writer(handle)
        writer.writerow(['Title', 'Section', 'Kind of evidence', 'Topics', 'Authors', 'Year', 'Published by', 'Link', 'Link check', 'Used in'])
        for i in items:
            writer.writerow([i['title'], i['type'], i['evidence'], '; '.join(i['topics']), i['authors'], i['year'], i['source'], i['href'], i['link'],
                             '; '.join(c['title'] for c in i['cited'])])
    from collections import Counter
    print('entries:', len(items), '| shown on page:', len(shown))
    print('by section:', dict(Counter(i['type'] for i in items).most_common()))
    print('link check:', dict(Counter(i['link'] for i in items).most_common(12)))


if __name__ == '__main__':
    main()
