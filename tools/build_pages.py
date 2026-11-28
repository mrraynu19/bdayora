from pathlib import Path
import html
import json

ROOT = Path(__file__).resolve().parents[1] / "public"
PAGES = {
    "about": {
        "title": "About Bdayora — Make Their Day Magical",
        "description": "Learn about Bdayora, a free birthday wish link generator built to make sharing birthday happiness effortless for everyone, everywhere.",
        "heading": "About Bdayora",
        "body": '''<p>Bdayora is a free browser-based birthday wish link generator. Choose a greeting design, add a name, personalize a message if you like, and share one link to a small celebration page. There is no signup, account, database of greetings, or app to install.</p>
<h2>Our mission</h2><p>“To make sharing birthday happiness effortless for everyone, everywhere.”</p>
<h2>How it works</h2><p>The greeting is assembled in your browser. The shareable link carries the recipient’s name, selected design, greeting language, and optional message as URL parameters. Anyone with the link may be able to view that greeting, so share it thoughtfully. Social platforms may show a generic Bdayora preview rather than a unique preview for every greeting.</p>
<h2>What we value</h2><p>Warmth, creativity, simplicity, accessibility, and respect for the people who use the service. The core product is free and does not ask visitors to create an account.</p>
<h2>Brand attribution</h2><p><strong>Powered by MR BELTOLAYN</strong></p><p><strong>Made &amp; Founded by</strong> <a href="https://www.instagram.com/m_r_rehan_23/" target="_blank" rel="noopener noreferrer">@m_r_rehan_23</a></p>
<p>Questions? Contact <a href="mailto:support.mrbeltolayn@gmail.com">support.mrbeltolayn@gmail.com</a>.</p>'''
    },
    "privacy-policy": {
        "title": "Privacy Policy — Bdayora",
        "description": "How Bdayora handles greeting links, browser preferences, advertising on the generator, sharing services, and contact requests.",
        "heading": "Privacy Policy",
        "body": '''<p class="review-note"><strong>Review note:</strong> This policy is a launch draft and should be reviewed for the applicable jurisdictions and actual hosting configuration before production.</p>
<p>Bdayora is designed to create birthday greetings in your browser without account registration. This page explains what the product does and what may be processed when you visit or share a greeting.</p>
<h2>Information in greeting links</h2><p>The name, selected theme, greeting language, and optional message are encoded in the shareable URL. The greeting is not saved to a Bdayora greeting database. Anyone who receives or can access the complete URL may be able to read its greeting; avoid putting sensitive information in a greeting and share links thoughtfully.</p>
<h2>Browser preferences</h2><p>If you choose a greeting language, Bdayora may save that language preference in your browser’s local storage. The core generator does not require cookies. Clearing browser storage removes that preference.</p>
<h2>Hosting, advertising, and network requests</h2><p>Like other websites, the static hosting and network providers may process ordinary request information, such as an IP address, requested URL (which may include greeting query parameters), browser details, and security logs, according to their own policies and retention practices. Bdayora does not send recipient names or message text to an analytics service. On the main Generator page, enabled Adsterra formats may load third-party advertising code and transmit technical or interaction data to the ad provider; the provider’s privacy practices apply. The labeled Smartlink card navigates to its supplied destination only when you choose to click it. Pages opened with recognized greeting parameters do not load the advertising module, the Smartlink card, or ad-network scripts. The site owner should enable formats only after reviewing applicable notice and consent requirements for the audience and publisher account.</p>
<p>The site loads typography from Google Fonts. A font request may disclose ordinary network information such as your IP address and browser details to that provider. The privacy and terms policies of that provider apply to its service. This hosting, font, and log behavior should be checked against the final production setup.</p>
<h2>Sharing with third parties</h2><p>If you choose WhatsApp or another native sharing destination, the browser opens that third-party service with the content you chose to share. The third party handles the message under its own privacy policy. Bdayora cannot control a recipient’s device or how a third-party platform processes a shared message.</p>
<h2>Children, rights, and contact</h2><p>Bdayora does not request an account or age information. Applicable privacy rights depend on where you live and on the final hosting configuration. To ask a question or make a privacy request, email <a href="mailto:support.mrbeltolayn@gmail.com">support.mrbeltolayn@gmail.com</a>. Requests will be handled as required by applicable law and the service’s actual capabilities.</p>
<h2>Changes</h2><p>This draft may be updated as the service and hosting configuration change. The effective date and final legal terms should be confirmed by the operator before launch.</p>'''
    },
    "terms": {
        "title": "Terms of Service — Bdayora",
        "description": "Draft terms for using the free Bdayora birthday greeting-link service.",
        "heading": "Terms of Service",
        "body": '''<p class="review-note"><strong>Review note:</strong> These terms are a launch draft, not legal advice. Have them reviewed for the applicable jurisdictions before production.</p>
<p>These draft terms describe the intended use of Bdayora, a free browser-based birthday greeting tool. By using the service, you agree to use it responsibly and to review the final terms once they are published.</p>
<h2>Acceptable use and your content</h2><p>You are responsible for names and messages that you enter and share. Do not use Bdayora to create unlawful, threatening, harassing, deceptive, or otherwise harmful content, or to violate another person’s rights. Because greeting content is encoded in a link, anyone with that link may be able to view it.</p>
<h2>Intellectual property</h2><p>Bdayora’s original name, logo, visual design, and site content are presented for the service. Do not copy or misuse Bdayora branding. You remain responsible for having the rights needed for content you add to a greeting.</p>
<h2>Third-party services and advertising</h2><p>External sharing platforms, font providers, and any enabled Adsterra advertising formats are independent services with their own terms, privacy practices, availability, and compatibility. Labeled advertisements and the Smartlink Sponsored Card are limited to the main Generator page; generated birthday celebration links remain ad-free. Bdayora does not control third-party services or their content. The site operator is responsible for confirming publisher approval and any applicable advertising notice or consent requirements.</p>
<h2>Availability and limitations</h2><p>The service is provided as available. Browsers, networks, and third-party platforms may affect functionality. A generated link is not a guarantee that a message will be delivered or opened. To the extent permitted by applicable law, the operator disclaims warranties and limits liability for losses arising from use or unavailability of the service; the final scope and enforceability of these terms require legal review.</p>
<h2>Updates and contact</h2><p>Terms may be revised as the service changes. Questions can be sent to <a href="mailto:support.mrbeltolayn@gmail.com">support.mrbeltolayn@gmail.com</a>.</p>'''
    },
    "disclaimer": {
        "title": "Disclaimer — Bdayora",
        "description": "Important information about Bdayora availability, sharing, browser compatibility, and search visibility.",
        "heading": "Disclaimer",
        "body": '''<p class="review-note"><strong>Review note:</strong> This explanatory page should be checked as part of the service’s production legal review.</p>
<p>Bdayora is a free browser-based tool provided on an “as available” basis. It is intended to help create a birthday greeting and share a link; it is not a delivery service.</p>
<h2>Links and third-party platforms</h2><p>Bdayora does not guarantee that a shared link will be delivered, opened, displayed, or retained. WhatsApp and other sharing platforms have independent policies and may change their behavior. The sender is responsible for choosing a suitable recipient and message.</p>
<h2>Browser support</h2><p>Animation, downloads, native sharing, fonts, and other features can vary by browser, device, network, and accessibility settings. The greeting text remains the focus if a decorative effect is unavailable.</p>
<h2>Search and social previews</h2><p>Search ranking and visibility are not guaranteed. A static website uses a generic social preview; it does not create a different Open Graph image for every name and message in a query-string link.</p>
<h2>Contact</h2><p>For questions about this page, email <a href="mailto:support.mrbeltolayn@gmail.com">support.mrbeltolayn@gmail.com</a>.</p>'''
    },
    "contact": {
        "title": "Contact Bdayora — Support",
        "description": "Contact Bdayora support about the free birthday wish link generator.",
        "heading": "Contact Us",
        "body": '''<p>Have a question about creating or opening a Bdayora birthday wish? We welcome product and accessibility feedback.</p>
<h2>Email support</h2><p><a href="mailto:support.mrbeltolayn@gmail.com">support.mrbeltolayn@gmail.com</a></p>
<h2>Social profile</h2><p><a href="https://www.instagram.com/m_r_rehan_23/" target="_blank" rel="noopener noreferrer">@m_r_rehan_23</a> <span class="page-copy">(opens in a new tab)</span></p>
<p>Please do not email sensitive personal information. The name and message in a greeting are embedded in its URL.</p>'''
    },
    "accessibility": {
        "title": "Accessibility Statement — Bdayora",
        "description": "Bdayora’s accessibility commitments and contact information for reporting barriers.",
        "heading": "Accessibility Statement",
        "body": '''<p>Bdayora aims to make creating and opening birthday greetings usable across devices, input methods, and accessibility preferences.</p>
<h2>Current commitments</h2><ul><li>Semantic page structure, labeled form controls, keyboard-operable theme and sharing buttons, and visible focus indicators.</li><li>Responsive layouts with touch-friendly controls and no intentional horizontal scrolling on narrow screens.</li><li>Color contrast designed for legibility, with errors and selected states identified in more than one way.</li><li>Reduced-motion support; decorative confetti and transitions do not block the greeting or its controls.</li><li>Text-based greeting content and safe text rendering for international names and scripts.</li></ul>
<h2>Ongoing improvement</h2><p>Accessibility can vary with browser, assistive technology, device settings, and content. We welcome reports of barriers and will review them as the site evolves. This statement is not a claim of formal conformance certification.</p>
<h2>Contact</h2><p>Email <a href="mailto:support.mrbeltolayn@gmail.com">support.mrbeltolayn@gmail.com</a> with the page, device/browser, and a description of the issue. Please avoid sending private greeting details unless necessary.</p>'''
    }
}

navigation = [
    ("about", "About"), ("privacy-policy", "Privacy"), ("terms", "Terms"),
    ("disclaimer", "Disclaimer"), ("contact", "Contact"), ("accessibility", "Accessibility")
]

def render(slug, page):
    canonical = f"https://bdayora.com/{slug}/"
    title = html.escape(page["title"])
    description = html.escape(page["description"], quote=True)
    nav = "".join(f'<li><a href="/{path}/">{label}</a></li>' for path, label in navigation)
    jsonld = json.dumps({"@context":"https://schema.org", "@type":"BreadcrumbList", "itemListElement":[
        {"@type":"ListItem","position":1,"name":"Home","item":"https://bdayora.com/"},
        {"@type":"ListItem","position":2,"name":page["heading"],"item":canonical}
    ]}, ensure_ascii=False)
    return f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#fff5fa">
  <title>{title}</title><meta name="description" content="{description}"><link rel="canonical" href="{canonical}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <meta property="og:type" content="article"><meta property="og:site_name" content="Bdayora"><meta property="og:url" content="{canonical}"><meta property="og:title" content="{title}"><meta property="og:description" content="{description}"><meta property="og:image" content="https://bdayora.com/assets/social-preview.png">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title}"><meta name="twitter:description" content="{description}"><meta name="twitter:image" content="https://bdayora.com/assets/social-preview.png">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/base.css"><link rel="stylesheet" href="/assets/css/site.css">
  <script type="application/ld+json">{jsonld}</script>
</head>
<body class="support-page">
  <header class="support-header"><div class="page-width support-head-inner"><a class="brand" href="/" aria-label="Bdayora home"><img src="/assets/logo.svg" width="142" height="42" alt="Bdayora — Make Their Day Magical"></a><a class="text-link" href="/#generator">Create a birthday wish <span aria-hidden="true">→</span></a></div></header>
  <main class="support-main"><div class="page-width"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{html.escape(page["heading"])}</span></nav><article class="support-card"><h1>{html.escape(page["heading"])}</h1>{page["body"]}<h2>Explore Bdayora</h2><p>Create a free personalized birthday surprise on the <a href="/">Bdayora home page</a>. Learn more:</p><ul>{nav}</ul></article></div></main>
  <footer class="support-footer"><div class="page-width support-footer-inner"><span>© Bdayora · Make Their Day Magical.</span><span>Powered by <strong>MR BELTOLAYN</strong></span><span>Made &amp; Founded by <a href="https://www.instagram.com/m_r_rehan_23/" target="_blank" rel="noopener noreferrer">@m_r_rehan_23</a></span><a href="mailto:support.mrbeltolayn@gmail.com">Support: support.mrbeltolayn@gmail.com</a></div></footer>
</body></html>'''

for slug, page in PAGES.items():
    output = ROOT / slug / "index.html"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(render(slug, page), encoding="utf-8")
    print(output.relative_to(ROOT))
