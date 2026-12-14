#!/usr/bin/env node
// Builds heynomnom.in/restaurants/ (a list of live partner restaurants) and one page per restaurant with its full
// menu as plain HTML, so Google can index every dish. Also rewrites sitemap.xml.
// Data: the public menus in Supabase (the same ones guests see). Each build saves the part of every live menu these
// pages show to data/menus/<slug>.json. When a partner is paused or archived, its menu is no longer readable with the
// public key, so its page is built from that saved copy instead, marked as not live on NomNom right now, and kept
// until the menu is deleted. data/live-partners.json lists the live ones for the marketing pages' examples.
// Run: node tools/build-restaurants.mjs   (a GitHub Action runs it every day and commits any changes)
import { writeFileSync, readFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { head as siteHead, header, footer, sitemapXml, ORG_ID } from './site.mjs';
import { allPages } from './build-pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://heynomnom.in';
const MENU = 'https://menu.heynomnom.in/';
const SUPABASE = process.env.SUPABASE_URL || 'https://fjdfzjslxxbqeavbbcvb.supabase.co';
// The public (anon) key: it can only read published menus.
const ANON = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqZGZ6anNseHhicWVhdmJiY3ZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ5MDMyMTQsImV4cCI6MjExMDQ3OTIxNH0.NFMUV0gBewjmw2R0Z616nzdiFXIDq9_GgoWdOu1jcrQ';
// Internal and test menus never get a public page.
const SKIP = new Set(['demo', 'nomnom-test-cafe', 'zz-onboard-test', 'frootys']);
const MIN_DISHES = 5;
// Where each partner is (data/places.json): shown in the page title and heading, so searches like "<name> menu <city>" match.
const PLACES = JSON.parse(readFileSync(join(ROOT, 'data', 'places.json'), 'utf8'));
const placeOf = (slug) => clean(PLACES[slug]?.place);
// A name override from places.json wins over the menu's own name, for names that read badly in search results.
const named = (r) => { const n = clean(PLACES[r.slug]?.name); if (n && r.data) r.data.name = n; return r; };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const today = new Date().toISOString().slice(0, 10);
const rupee = (n) => (Number(n) > 0 ? `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Number(n))}` : '');
const httpsOnly = (u) => (/^https:\/\//.test(String(u || '')) ? u : '');
// Saved copies carry hasVideo instead of the video URL.
const hasVideo = (x) => Boolean(httpsOnly(x.video) || x.hasVideo === true);
const longDate = (iso) => new Date(`${String(iso).slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

async function fetchMenus() {
  const res = await fetch(`${SUPABASE}/rest/v1/menus?select=slug,data,updated_at&order=slug`, {
    headers: { apikey: ANON, Authorization: `Bearer ${ANON}` },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return res.json();
}

// True while a menu exists but is paused or archived; false once it is deleted (or if it is live).
async function unavailable(slug) {
  const res = await fetch(`${SUPABASE}/rest/v1/rpc/menu_suspended`, {
    method: 'POST',
    headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_slug: slug }),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return (await res.json()) === true;
}

// Only what the restaurant page shows: no ordering, payment or contact settings.
function savedCopy(r) {
  const d = r.data;
  const pick = (o, keys) => Object.fromEntries(keys.filter((k) => o?.[k] !== undefined && o[k] !== '').map((k) => [k, o[k]]));
  return {
    slug: r.slug,
    updated_at: r.updated_at,
    data: {
      ...pick(d, ['name', 'tagline', 'logo', 'currency', 'footerNote']),
      links: pick(d.links, ['instagram', 'google']),
      sections: (d.sections || []).filter((s) => s.type === 'category').map((s) => pick(s, ['type', 'label', 'match'])),
      dishes: sectionsOf(d).flatMap((s) => s.dishes).map((x) => ({
        ...pick(x, ['name', 'description', 'category', 'price', 'image', 'thumb']),
        ...(x.sizes?.length ? { sizes: x.sizes.map((z) => pick(z, ['label', 'price'])) } : {}),
        ...(hasVideo(x) ? { hasVideo: true } : {}),
        ...(x.diet?.veg === false ? { diet: { veg: false } } : {}),
      })),
    },
  };
}

function sectionsOf(d) {
  // Category sections in menu order; any dish whose category has no section goes under its own category name.
  const cats = (d.sections || []).filter((s) => s.type === 'category');
  const byMatch = new Map(cats.map((c) => [c.match, { label: clean(c.label).replace(/^(.+?) · \1$/i, '$1'), dishes: [] }]));
  const extra = new Map();
  for (const dish of d.dishes || []) {
    if (dish.available === false || !clean(dish.name)) continue;
    const sec = byMatch.get(dish.category) || extra.get(dish.category) || extra.set(dish.category, { label: clean(dish.category) || 'More', dishes: [] }).get(dish.category);
    sec.dishes.push(dish);
  }
  return [...byMatch.values(), ...extra.values()].filter((s) => s.dishes.length);
}

const vegMark = (dish) => {
  const veg = dish.diet?.veg !== false;
  return `<span class="mark ${veg ? 'veg' : 'nonveg'}" role="img" aria-label="${veg ? 'Vegetarian' : 'Non-vegetarian'}"></span>`;
};

// Shared <head>, header and footer (tools/site.mjs), so these pages carry the same nav as the rest of the site.
const head = ({ title, description, url, image, jsonld, path = url.replace(SITE, '') }) => `${siteHead({ title, description, path, image, jsonld, css: ['/assets/site.css', '/assets/restaurants.css'] })}
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${header(path)}`;

const foot = `
  ${footer()}
</body>
</html>
`;

function restaurantPage(r, offline = false) {
  const d = r.data;
  const name = clean(d.name);
  const place = placeOf(r.slug);
  const url = `${SITE}/restaurants/${r.slug}/`;
  const menuLink = `${MENU}?r=${encodeURIComponent(r.slug)}`;
  const secs = sectionsOf(d);
  const dishes = secs.flatMap((s) => s.dishes);
  // An offline menu can't be opened, so its page doesn't promise videos or link to it.
  const withVideo = dishes.filter(hasVideo);
  const videos = offline ? [] : withVideo;
  const loved = (withVideo.length ? withVideo : dishes.filter((x) => httpsOnly(x.image))).slice(0, 8);
  const priced = dishes.filter((x) => Number(x.price) > 0).map((x) => Number(x.price));
  const cover = httpsOnly(loved[0]?.thumb || loved[0]?.image) || httpsOnly(d.logo);
  const tagline = clean(d.tagline);
  const insta = httpsOnly(d.links?.instagram);
  const maps = httpsOnly(d.links?.google);
  const top = dishes.slice(0, 4).map((x) => clean(x.name)).join(', ');
  const description = `${name}${place ? `, ${place},` : ''} menu with prices: ${dishes.length} items${secs.length ? ` across ${secs.slice(0, 3).map((s) => s.label).join(', ')}` : ''}. ${top ? `Popular: ${top}.` : ''} ${offline ? `The menu as last published on NomNom.` : `See every dish on ${name}'s NomNom video menu.`}`.slice(0, 300);
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Restaurant',
        '@id': `${url}#restaurant`,
        name,
        url,
        ...(tagline ? { description: tagline } : {}),
        ...(place ? { address: { '@type': 'PostalAddress', addressLocality: place, addressCountry: 'IN' } } : {}),
        ...(httpsOnly(d.logo) ? { logo: d.logo, image: cover || d.logo } : cover ? { image: cover } : {}),
        servesCuisine: [...new Set((d.sections || []).filter((s) => s.type === 'category').slice(0, 6).map((s) => clean(s.label).split(' · ')[0]))],
        ...(priced.length ? { priceRange: `${rupee(Math.min(...priced))}–${rupee(Math.max(...priced))}` } : {}),
        ...(insta || maps ? { sameAs: [insta, maps].filter(Boolean) } : {}),
        hasMenu: { '@id': `${url}#menu` },
      },
      {
        '@type': 'Menu',
        '@id': `${url}#menu`,
        name: `${name} menu`,
        url: offline ? url : menuLink,
        inLanguage: 'en-IN',
        hasMenuSection: secs.map((s) => ({
          '@type': 'MenuSection',
          name: s.label,
          hasMenuItem: s.dishes.map((x) => ({
            '@type': 'MenuItem',
            name: clean(x.name),
            ...(clean(x.description) ? { description: clean(x.description).slice(0, 300) } : {}),
            ...(httpsOnly(x.image) ? { image: x.image } : {}),
            ...(x.sizes?.length
              ? { offers: x.sizes.filter((z) => Number(z.price) > 0).map((z) => ({ '@type': 'Offer', name: clean(z.label), price: String(z.price), priceCurrency: d.currency || 'INR' })) }
              : Number(x.price) > 0 ? { offers: { '@type': 'Offer', price: String(x.price), priceCurrency: d.currency || 'INR' } } : {}),
            suitableForDiet: x.diet?.veg !== false ? 'https://schema.org/VegetarianDiet' : undefined,
          })),
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'NomNom', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Restaurants', item: `${SITE}/restaurants/` },
          { '@type': 'ListItem', position: 3, name, item: url },
        ],
      },
    ],
  };
  const dishRow = (x) => {
    const img = httpsOnly(x.thumb || x.image);
    return `
          <li class="dish">
            ${img ? `<img src="${esc(img)}" alt="${esc(clean(x.name))}" loading="lazy" decoding="async" width="72" height="72">` : '<span class="ph" aria-hidden="true"></span>'}
            <div class="dish-main">
              <h4>${vegMark(x)}${esc(clean(x.name))}${!offline && hasVideo(x) ? ' <span class="has-video" title="Has a video on the menu">▶ video</span>' : ''}</h4>
              ${x.sizes?.length ? `<p class="sizes">${x.sizes.map((z) => `${esc(clean(z.label))} ${esc(rupee(z.price))}`).join(' · ')}</p>` : ''}
              ${clean(x.description) ? `<p>${esc(clean(x.description))}</p>` : ''}
            </div>
            <span class="price">${x.sizes?.length > 1 ? 'from ' : ''}${esc(rupee(x.price))}</span>
          </li>`;
  };
  return `${head({ title: `${name} Menu & Prices${place ? `, ${place}` : ''} · NomNom`, description, url, image: cover, jsonld })}
  <main id="main"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">NomNom</a> / <a href="/restaurants/">Restaurants</a> / ${esc(name)}</nav>
    <section class="r-hero">
      ${httpsOnly(d.logo) ? `<img class="r-logo" src="${esc(d.logo)}" alt="${esc(name)} logo" width="88" height="88">` : `<span class="r-logo mono" aria-hidden="true">${esc(name[0] || '?')}</span>`}
      <div>
        <p class="eyebrow">${offline ? 'Restaurant menu' : 'Partner restaurant'}${place ? ` · ${esc(place)}` : ''}</p>
        <h1>${esc(name)} menu</h1>
        ${tagline ? `<p class="lede">${esc(tagline)}</p>` : ''}${offline ? `
        <p class="offline">${esc(name)}’s menu isn’t live on NomNom right now. This is the menu as last published on ${esc(longDate(r.updated_at))}; dishes and prices may have changed since.</p>` : ''}
        <p class="meta">${dishes.length} items · ${secs.length} sections${videos.length ? ` · ${videos.length} dish videos` : ''}${priced.length ? ` · ${esc(rupee(Math.min(...priced)))}–${esc(rupee(Math.max(...priced)))}` : ''}</p>
        <div class="ctas">
          ${offline ? '' : `<a class="btn btn-heat" href="${esc(menuLink)}" target="_blank" rel="noopener" data-track="cta_open_menu" data-track-label="hero">Open the video menu</a>`}
          ${insta ? `<a class="btn btn-dark" href="${esc(insta)}" target="_blank" rel="noopener">Instagram</a>` : ''}
          ${maps ? `<a class="btn btn-ghost" href="${esc(maps)}" target="_blank" rel="noopener">Google Maps</a>` : ''}
        </div>
      </div>
    </section>
    ${loved.length ? `
    <section class="loved" aria-labelledby="loved-title">
      <h2 id="loved-title">${videos.length ? 'See them in motion' : 'Highlights'}</h2>
      <div class="rail">${loved.map((x, i) => `
        ${offline ? '<div class="tile">' : `<a class="tile" href="${esc(menuLink)}" target="_blank" rel="noopener" data-track="cta_open_menu" data-track-label="dish">`}
          ${httpsOnly(x.thumb || x.image) ? `<img src="${esc(x.thumb || x.image)}" alt="${esc(clean(x.name))}" ${i < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">` : '<span class="ph"></span>'}
          ${!offline && hasVideo(x) ? '<span class="play" aria-hidden="true">▶</span>' : ''}
          <span class="cap"><b>${esc(clean(x.name))}</b>${Number(x.price) > 0 ? `<small>${esc(rupee(x.price))}</small>` : ''}</span>
        </${offline ? 'div' : 'a'}>`).join('')}
      </div>
    </section>` : ''}
    <p class="owner-note">Run a café or restaurant? This menu is made with NomNom. <a href="/demo/#book" data-track="cta_owner_note">Get a video menu like this →</a></p>
    <nav class="toc" aria-label="Menu sections">${secs.map((s, i) => `<a href="#s${i}">${esc(s.label)}</a>`).join('')}</nav>
    <div class="menu">${secs.map((s, i) => `
      <section class="sec" id="s${i}" aria-labelledby="h${i}">
        <h3 id="h${i}">${esc(s.label)} <small>${s.dishes.length}</small></h3>
        <ul>${s.dishes.map(dishRow).join('')}
        </ul>
      </section>`).join('')}
    </div>
    ${clean(d.footerNote) ? `<p class="note">${esc(clean(d.footerNote))}</p>` : ''}
    ${offline ? `<section class="cta">
      <h2>A video menu for your restaurant</h2>
      <p>NomNom turns your menu into a video menu guests open from the table QR, with veg filters, search and table ordering.</p>
      <div class="ctas"><a class="btn btn-heat" href="/demo/#book" data-track="cta_book_demo">Get NomNom for your restaurant</a><a class="btn btn-dark" href="/restaurants/">See live menus</a></div>
    </section>` : `<section class="cta">
      <h2>Order the way ${esc(name)}’s guests do</h2>
      <p>Scan the QR at ${esc(name)} or open the live menu to see every dish as a short video, filter veg and non-veg, and order.</p>
      <div class="ctas"><a class="btn btn-heat" href="${esc(menuLink)}" target="_blank" rel="noopener" data-track="cta_open_menu" data-track-label="bottom">Open ${esc(name)}’s video menu</a><a class="btn btn-dark" href="/demo/#book" data-track="cta_book_demo">Get NomNom for your restaurant</a></div>
    </section>`}
    <section class="owner" aria-labelledby="owner-title">
      <p class="eyebrow">For restaurant and café owners</p>
      <h2 id="owner-title">Get a menu like ${esc(name)}’s</h2>
      <p>Guests scan the table QR and see every dish as a short video, with veg filters, search and table ordering. ₹999 a month including GST, with a free 30-day pilot.</p>
      <div class="ctas"><a class="btn btn-heat" href="/demo/#book" data-track="cta_pilot" data-track-label="restaurant_page">Start a free pilot</a><a class="btn btn-ghost" href="#" data-wa hidden data-track="whatsapp_click" data-track-label="restaurant_page">WhatsApp us</a></div>
      <ul class="owner-links">
        <li><a href="/video-menu/">Video menu for restaurants</a></li>
        <li><a href="/qr-code-menu/">QR code menu</a></li>
        <li><a href="/digital-menu-for-cafes/">Digital menu for cafés</a></li>
        <li><a href="/qr-table-ordering/">QR table ordering</a></li>
        <li><a href="/pricing/">Pricing</a></li>
      </ul>
    </section>
  </div></main>${foot}`;
}

const LIST_FAQ = [
  ['What is a digital menu for restaurants?', 'A digital menu is a restaurant menu guests open on their own phone, usually by scanning a QR code on the table. A good one is easier to read than paper, always up to date, and can show photos, dish videos and take table orders.'],
  ['Can NomNom handle a long restaurant menu?', 'Yes. Categories open one at a time with a sticky heading, a floating Menu button jumps between sections, and search and filters (veg, non-veg, drinks, spice, price) find dishes in a few taps. Partner menus with more than 200 items run on NomNom today.'],
  ['Do guests need to install anything?', 'No. Guests scan the table QR with their phone camera and the menu opens in the browser on Android and iPhone.'],
  ['Can guests call a waiter or ask for the bill from the menu?', 'Yes. With table service switched on, guests can call a waiter, ask for the bill, water or cutlery, and staff see the request with the table number.'],
];

function listPage(list) {
  const url = `${SITE}/restaurants/`;
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        name: 'Digital menu for restaurants: live NomNom menus',
        url,
        inLanguage: 'en-IN',
        publisher: { '@id': ORG_ID },
        about: { '@id': `${SITE}/#app` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: list.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/restaurants/${r.slug}/`, name: clean(r.data.name) })),
        },
      },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'NomNom', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Restaurants', item: url }] },
      { '@type': 'FAQPage', mainEntity: LIST_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  return `${head({ image: `${SITE}/assets/og/restaurants.jpg`, title: 'Digital Menu for Restaurants in India · Live NomNom Menus', description: `A digital menu for restaurants with dish videos, veg filters, search and QR table ordering. Explore ${list.length} live NomNom menus from across India.`, url, jsonld })}
  <main id="main"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">NomNom</a> / Restaurants</nav>
    <section class="list-hero">
      <p class="eyebrow">Digital menu for restaurants</p>
      <h1>A digital menu your guests <span class="heat">enjoy using.</span></h1>
      <p class="lede">NomNom gives restaurants a QR menu built for phones: signature dishes on video, veg and non-veg filters, search that understands everyday words, and table ordering when you want it. ${list.length} restaurants, cafés and bakeries use it today.</p>
      <div class="ctas"><a class="btn btn-heat" href="/demo/#book" data-track="cta_book_demo">Book a demo</a><a class="btn btn-ghost" href="/demo/" data-track="cta_explore_menu">Explore live menu</a></div>
    </section>

    <section class="r-info" aria-labelledby="why-title">
      <h2 id="why-title">Built for long, busy restaurant menus</h2>
      <p>Restaurant menus run to dozens of sections and hundreds of dishes. A PDF makes guests pinch and zoom through all of it. NomNom turns the same menu into something guests can actually navigate.</p>
      <div class="r-feat">
        <article><h3>Sections that stay tidy</h3><p>Categories open one at a time, with the heading pinned while guests scroll, and a floating Menu button to jump anywhere.</p></article>
        <article><h3>Filters for Indian diners</h3><p>Veg, egg, non-veg, vegan, spice level, hot or cold, and a maximum price, so guests find their dish fast.</p></article>
        <article><h3>Signature dishes on video</h3><p>Short muted clips of your best dishes play first, so guests see the portion and texture before they order.</p></article>
        <article><h3>Table ordering and service</h3><p>Optional ordering from the table QR, plus buttons to call a waiter or ask for the bill, all labelled with the table.</p></article>
        <article><h3>Always the right menu</h3><p>Change prices, mark dishes sold out and add specials from the dashboard. Every table sees it at once.</p></article>
        <article><h3>Know what sells</h3><p>Top dishes, busiest hours and tables, items nobody ordered, and how video dishes sell compared with photo-only ones.</p></article>
      </div>
    </section>

    <section class="r-info" aria-labelledby="partners-title" id="partners">
      <h2 id="partners-title">Live menus from our partners</h2>
      <p>Real NomNom menus from restaurants, cafés and bakeries, including partners in Delhi, Chandigarh and Ludhiana. Explore the dishes here, then open the live video menu.</p>
    </section>
    <div class="grid" style="margin-top:24px">${list.map((r) => {
      const d = r.data;
      const secs = sectionsOf(d);
      const dishes = secs.flatMap((s) => s.dishes);
      const pic = dishes.find((x) => hasVideo(x) && httpsOnly(x.thumb || x.image)) || dishes.find((x) => httpsOnly(x.thumb || x.image));
      const vids = dishes.filter(hasVideo).length;
      return `
      <a class="card" href="/restaurants/${esc(r.slug)}/">
        <span class="card-img">${pic ? `<img src="${esc(pic.thumb || pic.image)}" alt="${esc(clean(pic.name))} at ${esc(clean(d.name))}" loading="lazy" decoding="async" fetchpriority="low">` : ''}${vids ? `<span class="badge">▶ ${vids} videos</span>` : ''}</span>
        <span class="card-body">
          ${httpsOnly(d.logo) ? `<img class="card-logo" src="${esc(d.logo)}" alt="" loading="lazy" fetchpriority="low" width="44" height="44">` : `<span class="card-logo mono">${esc(clean(d.name)[0] || '?')}</span>`}
          <span><b>${esc(clean(d.name))}</b><small>${esc(clean(d.tagline) || secs.slice(0, 3).map((s) => s.label).join(' · '))}</small><small class="count">${dishes.length} items</small></span>
        </span>
      </a>`;
    }).join('')}
    </div>

    <section class="r-info" aria-labelledby="ncr-title">
      <h2 id="ncr-title">Digital menus for restaurants in Delhi NCR</h2>
      <p>NomNom menus are live in Delhi at places like <a href="/restaurants/arabico/">Arabico</a> in Janakpuri and <a href="/restaurants/cafe-delhi-heights/">Cafe Delhi Heights</a>. If you run a restaurant or café in Delhi NCR, or anywhere in India, book a demo and we’ll show you your own menu on NomNom.</p>
    </section>

    <section class="r-info" aria-labelledby="faq-title">
      <h2 id="faq-title">Questions</h2>
      <div class="r-faq">${LIST_FAQ.map(([q, a]) => `
        <details><summary>${esc(q)}<i aria-hidden="true">+</i></summary><p>${esc(a)}</p></details>`).join('')}
      </div>
      <nav class="r-links" aria-label="Related pages"><a href="/qr-code-menu/">QR code menu</a><a href="/video-menu/">Video menu software</a><a href="/qr-table-ordering/">QR table ordering</a><a href="/menu-management/">Menu management</a><a href="/blog/how-to-create-a-qr-code-menu/">How to create a QR code menu</a></nav>
    </section>

    <section class="cta">
      <h2>Want your restaurant here?</h2>
      <p>NomNom turns your menu into a video menu guests open from the table QR. We set it up for you in a free 30-day pilot.</p>
      <div class="ctas"><a class="btn btn-heat" href="/demo/#book" data-track="cta_pilot">Start a pilot</a><a class="btn btn-dark" href="/video-menu/">Video menu software</a></div>
    </section>
  </div></main>${foot}`;
}

// Every marketing page (tools/site.mjs PAGES + blog posts) plus the restaurant pages.
function sitemap(list, kept) {
  const restaurants = [
    { path: '/restaurants/', lastmod: list.map((r) => String(r.updated_at || '').slice(0, 10)).sort().pop() || today },
    ...[...list, ...kept].map((r) => ({ path: `/restaurants/${r.slug}/`, lastmod: String(r.updated_at || today).slice(0, 10) })),
  ];
  return sitemapXml(allPages(), restaurants);
}

const rows = await fetchMenus();
// Some owners leave the name blank because their logo already shows it. Fall back to the slug ("cafe-delhi-heights" →
// "Cafe Delhi Heights") so the restaurant keeps its page.
for (const r of rows) if (r.data && !clean(r.data.name)) r.data.name = r.slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
const list = rows
  .map(named)
  .filter((r) => !SKIP.has(r.slug) && clean(r.data?.name) && sectionsOf(r.data).flatMap((s) => s.dishes).length >= MIN_DISHES)
  .sort((a, b) => {
    const v = (r) => (r.data.dishes || []).filter((x) => httpsOnly(x.video)).length;
    return v(b) - v(a) || clean(a.data.name).localeCompare(clean(b.data.name));
  });

const out = join(ROOT, 'restaurants');
const saved = join(ROOT, 'data', 'menus');
mkdirSync(saved, { recursive: true });
// Save every live menu, so its page can stay up if the partner is paused later.
for (const r of list) {
  const file = join(saved, `${r.slug}.json`);
  const next = `${JSON.stringify(savedCopy(r), null, 1)}\n`;
  if (!existsSync(file) || readFileSync(file, 'utf8') !== next) writeFileSync(file, next);
}
// Paused or archived partners keep their page from the saved copy; deleted menus lose both.
const kept = [];
for (const f of readdirSync(saved).filter((f) => f.endsWith('.json')).sort()) {
  const slug = f.slice(0, -5);
  if (list.some((r) => r.slug === slug) || SKIP.has(slug)) continue;
  if (await unavailable(slug)) kept.push(named(JSON.parse(readFileSync(join(saved, f), 'utf8'))));
  else rmSync(join(saved, f));
}

// Remove pages of restaurants that are neither live nor kept.
if (existsSync(out)) for (const dir of readdirSync(out, { withFileTypes: true })) {
  if (dir.isDirectory() && ![...list, ...kept].some((r) => r.slug === dir.name)) rmSync(join(out, dir.name), { recursive: true });
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), listPage(list));
for (const r of list) {
  mkdirSync(join(out, r.slug), { recursive: true });
  writeFileSync(join(out, r.slug, 'index.html'), restaurantPage(r));
}
for (const r of kept) {
  mkdirSync(join(out, r.slug), { recursive: true });
  writeFileSync(join(out, r.slug, 'index.html'), restaurantPage(r, true));
}
writeFileSync(join(ROOT, 'sitemap.xml'), sitemap(list, kept));
// For the marketing pages' "Live examples" (tools/build-pages.mjs).
writeFileSync(join(ROOT, 'data', 'live-partners.json'), `${JSON.stringify(list.map((r) => ({ slug: r.slug, name: clean(r.data.name), line: clean(r.data.tagline) || sectionsOf(r.data).slice(0, 3).map((x) => x.label).join(' · ') })), null, 1)}\n`);
console.log(`Built ${list.length} restaurant pages: ${list.map((r) => r.slug).join(', ')}`);
if (kept.length) console.log(`Kept ${kept.length} paused or archived from saved copies: ${kept.map((r) => r.slug).join(', ')}`);
