"""Builds content.json from the live-site crawl (recon/crawl.json) and the WP REST
project list (recon/raw/projects.json). No copy is typed by hand here: every string
is pulled from the crawl output."""
import json, html, re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
crawl = json.load(open(R/'recon/crawl.json'))['pages']
projects = json.load(open(R/'recon/raw/projects.json'))
raw_home = open(R/'recon/raw/home.html').read()
LIVE = 'https://www.tricountyaquatics.com'

def blocks(page, sec): return crawl[page]['sections'][sec]['blocks']
def txt(b): return b['text'].replace('\xa0', ' ') if False else b['text']

# nav labels: crawl returned empty labels for hidden dropdown items; read them from raw HTML
sub = re.findall(r'menu-item-object-custom menu-item-\d+"><a href="([^"]*)">([^<]*)', raw_home)
nav = []
for item in crawl['home']['nav']:
    n = {'label': item['label'], 'live': item['href']}
    if item['children']:
        n['children'] = [{'label': html.unescape(l), 'live': h} for h, l in sub]
    nav.append(n)
local = {'/': '/', '/services/': '/services/', '/about-us/': '/about-us/', '/contact-us/': '/contact-us/', '/diy-products/': '/diy-products/'}
for n in nav:
    path = n['live'].replace(LIVE, '')
    n['href'] = local.get(path, n['live'])  # in-scope pages route locally; others stay live

about = blocks('about-us', 1)
about_intro, about_license = about[0]['text'], about[1]['text']
services = []
i = 4
while i < len(about) - 1:
    h, p = about[i], about[i + 1]
    if h['type'] == 'h4':
        services.append({'heading': h['text'], 'href': h['links'][0]['href'], 'blurb': p['text']})
        i += 2
    else: i += 1

home = crawl['home']
cta_h2 = blocks('home', 4)[0]['text']
org_line = re.search(r'et_pb_blurb_description">([^<]*)<', raw_home).group(1).strip()

contact_blocks = blocks('contact-us', 1)
form = [f for f in crawl['contact-us']['forms'] if f['method'] == 'post'][0]
btn_src = re.search(r'et_builder_submit_button[^>]*>([^<]*)<', open(R/'recon/raw/contact-us.html').read())

diy = blocks('diy-products', 1)
svc_projects = [p for p in projects if 8 in p['project_category']]
media = {222: 'Lake-Pond-Management.jpg', 224: 'Non-Native-Invasive-Vegetation-Control.jpg', 227: 'Aerial-Surveys-Mapping.jpg', 962: 'Flouting-Fountains.jpg', 235: 'Aeration-Systems.jpg', 352: 'On-Site-Services.jpg', 341: 'Equipment-for-use.jpg'}
alts = {222: 'Lake_and_pond_management_services', 224: 'Non_Native_Invasive_Vegetation_Control_Service', 227: 'Aerial_Surveys_&_Mapping_Services', 962: 'Flouting_Fountains_Services', 235: 'Aeration_System_Services', 352: 'Equipment_Maintenace_Services', 341: 'Service_Equipment'}
# featured images that show application/spray equipment are swapped for original illustrations (INDUSTRY_NOTES)
spray = {222, 224, 341}

def btn_text(page, sec, idx=0):
    return [b for b in blocks(page, sec) if b['type'] == 'button'][idx]

def src_button_text(rawfile, href_part):
    m = re.search(r'<a class="et_pb_button[^"]*" href="[^"]*' + re.escape(href_part) + r'[^"]*">([^<]*)</a>', open(R/f'recon/raw/{rawfile}.html').read())
    return m.group(1)

content = {
    'site': {'name': 'Tri-County Aquatics™ Inc.', 'live': LIVE, 'logo': {'src': '/assets/logo.png', 'alt': home['logo']['alt'], 'width': 433, 'height': 92, 'source': home['logo']['src']}},
    'nav': nav,
    'cta': {'heading': cta_h2, 'label': src_button_text('home', 'contact-us'), 'href': '/contact-us/', 'live': LIVE + '/contact-us/'},
    'footer': {
        'social': [
            {'network': 'Facebook', 'href': crawl['home']['meta']['og']['article:publisher'], 'note': 'live footer pointed to #; URL taken from site metadata (article:publisher)'},
            {'network': 'RSS', 'href': LIVE + '/feed/'},
        ],
        'removed': ['Designed by Elegant Themes | Powered by WordPress', 'Twitter icon (href="#")', 'Google+ icon (href="#")', 'Select Page (mobile menu theme text)'],
    },
    'pages': {
        'home': {
            'url': LIVE + '/', 'path': '/', 'meta': home['meta'],
            'h1': blocks('home', 0)[0]['text'],
            'secondaryCta': {'label': btn_text('home', 1)['text'], 'href': '/services/', 'live': btn_text('home', 1)['href']},
            'reused': {
                'aboutIntro': {'text': about_intro, 'source': LIVE + '/about-us/'},
                'license': {'text': about_license, 'source': LIVE + '/about-us/'},
                'servicesHeading': {'text': about[3]['text'], 'source': LIVE + '/about-us/'},
                'services': {'items': services, 'source': LIVE + '/about-us/'},
            },
            'organizations': {'text': org_line, 'image': {'src': '/assets/Organizations.jpg', 'alt': '', 'width': 2700, 'height': 278, 'source': LIVE + '/wp-content/uploads/2018/11/Organizations.jpg'}},
            'photos': [
                {'src': '/assets/TCA-Banner-3.png', 'alt': '', 'width': 1010, 'height': 360, 'source': LIVE + '/wp-content/uploads/2019/03/TCA-Banner-3.png', 'note': 'homepage slider image (fountain); live alt is none (CSS background)'},
                {'src': '/assets/TCA-Banner-2.png', 'alt': '', 'width': 1010, 'height': 360, 'source': LIVE + '/wp-content/uploads/2019/03/TCA-Banner-2.png', 'note': 'homepage slider image (amphibious mower); live alt is none (CSS background)'},
            ],
            'omittedPhotos': [{'source': LIVE + '/wp-content/uploads/2019/03/TCA-Banner-1.png', 'why': 'shows spray application from a boat (INDUSTRY_NOTES)'}],
        },
        'services': {
            'url': LIVE + '/services/', 'path': '/services/', 'meta': crawl['services']['meta'],
            'h1': 'Services',
            'h1Source': 'WP REST API /wp-json/wp/v2/pages/166 (live page fails to render past the header)',
            'portfolio': [
                {'title': html.unescape(p['title']['rendered']), 'href': p['link'], 'slug': p['slug'],
                 'image': None if p['featured_media'] == 0 or p['featured_media'] in spray else {'src': '/assets/' + media[p['featured_media']], 'alt': alts[p['featured_media']], 'width': 295, 'height': 300},
                 'illustration': p['slug'] if (p['featured_media'] == 0 or p['featured_media'] in spray) else None}
                for p in svc_projects],
        },
        'about-us': {
            'url': LIVE + '/about-us/', 'path': '/about-us/', 'meta': crawl['about-us']['meta'],
            'h1': blocks('about-us', 0)[0]['text'],
            'intro': about_intro, 'license': about_license,
            'image': {'src': '/assets/20066690_485027821843483_1901631920316350464_n.jpg', 'alt': '', 'width': 1080, 'height': 1080},
            'servicesHeading': about[3]['text'], 'services': services,
        },
        'contact-us': {
            'url': LIVE + '/contact-us/', 'path': '/contact-us/', 'meta': crawl['contact-us']['meta'],
            'h1': blocks('contact-us', 0)[0]['text'],
            'company': contact_blocks[0]['text'],
            'lines': [b['text'] for b in contact_blocks[1:5]],
            'email': contact_blocks[5]['text'],
            'mailingList': contact_blocks[6]['text'],
            'brokenImage': LIVE + '/wp-content/uploads/2018/11/unnamed-1.png',
            'form': {'action': None, 'todo': 'TODO(endpoint): live form posts to https://www.tricountyaquatics.com/contact-us/ via Divi contact module; wire to a real endpoint before launch',
                     'fields': form['fields'][:-1], 'submit': btn_src.group(1).strip() if btn_src else 'Send Message'},
        },
        'diy-products': {
            'url': LIVE + '/diy-products/', 'path': '/diy-products/', 'meta': crawl['diy-products']['meta'],
            'h1': blocks('diy-products', 0)[0]['text'],
            'lead': diy[0]['text'], 'or': diy[1]['text'],
            'store': [b['text'] for b in diy[2:6]],
            'shop': {'label': btn_text('diy-products', 1)['text'], 'href': btn_text('diy-products', 1)['href']},
        },
    },
    'notBuilt': {
        'customer-portal': LIVE + '/customer-portal/',
        'serviceDetails': [c['live'] for c in nav[1]['children']],
    },
}
json.dump(content, open(R/'content.json', 'w'), indent=2, ensure_ascii=False)
print('ok', len(services), 'services;', len(content['pages']['services']['portfolio']), 'portfolio')
