// Shared layout for heynomnom.in: the header (nav), footer, <head> tags and the sitemap list.
// Used by tools/build-pages.mjs (marketing pages, blog, and the homepage's header/footer) and by
// tools/build-restaurants.mjs (partner restaurant pages). Change the nav or footer here, then run
//   node tools/build-pages.mjs && node tools/build-restaurants.mjs

export const SITE = 'https://heynomnom.in';
export const MENU = 'https://menu.heynomnom.in/';
export const EMAIL = 'contact@heynomnom.in';
export const DEMO_MENU = `${MENU}?r=pink-apron`;

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Who NomNom is, for structured data. Pages refer to it by @id.
export const ORG_ID = `${SITE}/#org`;
export const ORG = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'NomNom',
  alternateName: ['Hey NomNom', 'heynomnom', 'Nom Nom', 'NomNom video menu'],
  url: `${SITE}/`,
  logo: `${SITE}/assets/nomnom-512.png`,
  email: EMAIL,
  description: 'Video-first QR menus for modern restaurants and cafés in India.',
  slogan: 'Make them see it. Make them crave it.',
  areaServed: { '@type': 'Country', name: 'India' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: EMAIL, areaServed: 'IN', availableLanguage: ['en', 'hi'] },
  // Official profiles.
  sameAs: ['https://www.instagram.com/heyynomnom/', 'https://www.linkedin.com/company/heynomnom/'],
};

// Header links (desktop shows these; the mobile menu shows MENU_LINKS).
export const NAV = [
  ['/qr-code-menu/', 'QR menu'],
  ['/video-menu/', 'Video menu'],
  ['/qr-table-ordering/', 'Table ordering'],
  ['/digital-menu-for-cafes/', 'Cafés'],
  ['/restaurants/', 'Restaurants'],
  ['/pricing/', 'Pricing'],
  ['/blog/', 'Blog'],
];

export const FOOTER = [
  ['Product', [
    ['/qr-code-menu/', 'QR code menu'],
    ['/video-menu/', 'Video menu software'],
    ['/qr-table-ordering/', 'QR table ordering'],
    ['/menu-management/', 'Menu management'],
    ['/digital-menu-card/', 'Digital menu card'],
    ['/qr-menu-generator/', 'Free QR menu generator'],
    ['/pricing/', 'Pricing'],
    ['/demo/', 'Live demo'],
  ]],
  ['Made for', [
    ['/restaurants/', 'Restaurants'],
    ['/digital-menu-for-cafes/', 'Cafés'],
    ['/restaurants/#partners', 'Partner menus'],
  ]],
  ['Guides', [
    ['/blog/', 'Blog'],
    ['/blog/what-is-a-video-menu/', 'What is a video menu?'],
    ['/blog/how-to-create-a-qr-code-menu/', 'How to create a QR code menu'],
    ['/blog/how-qr-table-ordering-works/', 'How QR table ordering works'],
  ]],
  ['Company', [
    ['/about/', 'About'],
    ['/contact/', 'Contact'],
    [`${MENU}admin/`, 'Owner sign-in'],
  ]],
];

const MENU_LINKS = [...NAV.slice(0, 5), ['/menu-management/', 'Menu management'], ['/digital-menu-card/', 'Digital menu card'], ['/qr-menu-generator/', 'Free QR generator'], ['/demo/', 'Live demo'], ...NAV.slice(5), ['/about/', 'About'], ['/contact/', 'Contact']];

const cur = (href, path) => (href === path ? ' aria-current="page"' : '');

export function header(path = '/') {
  return `<header class="bar site-bar">
    <div class="wrap">
      <a class="logo" href="/" aria-label="NomNom home"></a>
      <nav class="site-nav" aria-label="Main">${NAV.map(([h, t]) => `<a href="${h}"${cur(h, path)}>${t}</a>`).join('')}</nav>
      <div class="site-actions">
        <a class="btn btn-dark" href="/demo/#book" data-track="cta_book_demo">Book a demo</a>
        <details class="site-menu">
          <summary aria-label="Open the menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary>
          <nav class="site-menu-panel" aria-label="Menu">${MENU_LINKS.map(([h, t]) => `<a href="${h}"${cur(h, path)}>${t}</a>`).join('')}</nav>
        </details>
      </div>
    </div>
  </header>`;
}

export function footer() {
  return `<footer class="site-foot">
    <div class="wrap">
      <div class="foot-brand">
        <a class="logo" href="/" aria-label="NomNom home"></a>
        <p>Video-first QR menus for modern restaurants and cafés in India.</p>
        <p class="foot-contact"><a href="mailto:${EMAIL}" data-track="email_click">${EMAIL}</a><a href="#" data-wa hidden data-track="whatsapp_click">WhatsApp</a></p>
      </div>
      <nav class="foot-cols" aria-label="Footer">${FOOTER.map(([h, links]) => `
        <div><h2>${h}</h2><ul>${links.map(([u, t]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul></div>`).join('')}
      </nav>
      <p class="foot-legal">© ${new Date().getFullYear()} NomNom · Make them see it. Make them crave it. <span class="foot-legal-links"><a href="/terms/">Terms</a><a href="/privacy/">Privacy</a></span></p>
    </div>
  </footer>`;
}

// Analytics: paste the tag of the tool you choose here (GA4, Plausible, …) and rebuild. Leave empty for none.
// site.js already sends conversion events (demo_request, pilot_signup, whatsapp_click, email_click, cta_*) to
// window.dataLayer, gtag() and plausible() when they exist.
// Google Analytics 4: property heynomnom.in, web stream "NomNom website".
export const GA_ID = 'G-QGCWWM7G1R';
export const ANALYTICS = `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
  <script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}');</script>`;

export function head({ title, description, path, type = 'website', image, jsonld, css = ['/assets/site.css', '/assets/page.css'], robots = 'index, follow', canonical = true }) {
  const url = SITE + path;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robots}">
${canonical ? `  <link rel="canonical" href="${esc(url)}">\n` : ''}  <meta name="theme-color" content="#0b0b0c">
  <meta name="color-scheme" content="dark">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="NomNom">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(image || `${SITE}/assets/intro-poster.jpg`)}">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
${jsonld ? `  <script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>\n` : ''}  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon-16.png">
  <link rel="apple-touch-icon" href="/assets/nomnom-512.png">
  <!-- Fonts are served from this site (assets/fonts), not Google Fonts: no extra connection blocks the first paint. -->
  <link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin>
  <style>
    @font-face { font-family: 'Inter'; font-style: normal; font-weight: 400 600; font-display: swap; src: url(/assets/fonts/inter-latin-ext.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; }
    @font-face { font-family: 'Inter'; font-style: normal; font-weight: 400 600; font-display: swap; src: url(/assets/fonts/inter-latin.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
    @font-face { font-family: 'Inter Tight'; font-style: normal; font-weight: 500 800; font-display: swap; src: url(/assets/fonts/inter-tight-latin-ext.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; }
    @font-face { font-family: 'Inter Tight'; font-style: normal; font-weight: 500 800; font-display: swap; src: url(/assets/fonts/inter-tight-latin.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
  </style>
${css.map((c) => `  <link rel="stylesheet" href="${c}">`).join('\n')}
  <script src="/assets/site.js" defer></script>${ANALYTICS ? `\n  ${ANALYTICS}` : ''}
</head>`;
}

export const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
});

// Every canonical marketing URL, with the date its content last changed. The restaurant pages are added by
// tools/build-restaurants.mjs. Add a new page here when you add it to tools/content/.
export const PAGES = [
  ['/', '2026-12-03'],
  ['/qr-code-menu/', '2026-12-03'],
  ['/video-menu/', '2026-12-03'],
  ['/digital-menu-for-cafes/', '2026-12-03'],
  ['/qr-table-ordering/', '2026-12-03'],
  ['/menu-management/', '2026-12-03'],
  ['/digital-menu-card/', '2026-12-03'],
  ['/qr-menu-generator/', '2026-12-03'],
  ['/demo/', '2026-12-03'],
  ['/pricing/', '2026-12-03'],
  ['/contact/', '2026-12-03'],
  ['/about/', '2026-12-03'],
  ['/blog/', '2026-12-03'],
];

// restaurants: [{ path: '/restaurants/x/', lastmod }] including the /restaurants/ list itself.
export function sitemapXml(pages, restaurants) {
  const urls = [...pages, ...restaurants.map((r) => [r.path, r.lastmod])];
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- Built by tools/build-pages.mjs and tools/build-restaurants.mjs from the PAGES list in tools/site.mjs. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([loc, mod]) => `  <url>\n    <loc>${SITE}${loc}</loc>\n    <lastmod>${mod}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;
}

// Real partner menus used as examples (taglines as the restaurants wrote them).
export const EXAMPLES = {
  'arabico': ['Arabico', 'Specialty coffee café in Janakpuri, Delhi'],
  'pink-apron': ['Pink Apron', 'Desserts made fresh to order'],
  'cafe-delhi-heights': ['Cafe Delhi Heights', 'International, Italian, Chinese, North Indian, Continental'],
  'beyond-bakes': ['Beyond Bakes', 'Coffee, cakes and conversations'],
  'giore-bakehouse': ['GIORE Bakehouse', 'Bakehouse, made fresh'],
  'monicas': ['Monica’s', 'Cakes and savouries from Chandigarh'],
  'lobby-co': ['Lobby and Co Elgin', 'Full restaurant menu'],
  'drips-coffee-house': ['Drips Coffee House', 'More than a coffee stop'],
};


export function demoForm({ id = 'book', heading = 'Book a demo', intro = 'Tell us about your restaurant. We’ll show you NomNom with your own dishes and answer your questions.', interest = 'demo' } = {}) {
  return `<form class="demo-form" id="${id}" data-demo-form novalidate>
          <h3>${heading}</h3>
          <p>${intro}</p>
          <label>Your name<input name="name" autocomplete="name" required></label>
          <label>Restaurant or café<input name="venue" autocomplete="organization" required></label>
          <label>City<input name="city" autocomplete="address-level2"></label>
          <label>Phone / WhatsApp<input name="phone" type="tel" autocomplete="tel" inputmode="tel"></label>
          <label class="full">Email<input name="email" type="email" autocomplete="email"></label>
          <label class="full">I’d like to<select name="interest"><option value="demo"${interest === 'demo' ? ' selected' : ''}>See a demo</option><option value="pilot"${interest === 'pilot' ? ' selected' : ''}>Start a free 30-day pilot</option><option value="question">Ask a question</option></select></label>
          <label class="full">Anything we should know? <textarea name="message" placeholder="Number of tables, what you serve, the menu you use today…"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <div class="actions"><button class="btn btn-heat" type="submit">Send</button><a class="btn btn-ghost" href="#" data-wa hidden data-track="whatsapp_click" data-track-label="form">Or WhatsApp us</a><small>We only use these details to reply to you about NomNom.</small></div>
          <p class="status" role="status" hidden></p>
        </form>`;
}


// Phone screenshots that also exist as a lighter 600 px copy (name-600.jpg): serve that to phones.
const SMALL = new Set(['/assets/app-top.jpg', '/assets/app-swiped.jpg', '/assets/app-dish.jpg', '/assets/app-sheet.jpg']);
export const srcset = (src, sizes = '(max-width: 860px) 240px, 300px') =>
  SMALL.has(src) ? ` srcset="${src.replace('.jpg', '-600.jpg')} 600w, ${src} 780w" sizes="${sizes}"` : '';
