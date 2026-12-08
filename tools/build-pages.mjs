#!/usr/bin/env node
// Builds the heynomnom.in marketing pages and blog from tools/content/*.mjs, puts the shared header and footer
// into the homepage (between the site:header / site:footer markers), and rewrites sitemap.xml.
// Run: node tools/build-pages.mjs
import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, MENU, ORG, ORG_ID, esc, head, header, footer, breadcrumbs, PAGES, sitemapXml, demoForm, EXAMPLES, srcset, ANALYTICS } from './site.mjs';
import { LANDING } from './content/pages.mjs';
import { POSTS as ALL_POSTS } from './content/blog.mjs';
import { LEGAL } from './content/legal.mjs';

// Scheduled publishing: a post goes live on its `date` (India time). The daily GitHub Action rebuilds the site, so
// posts dated in the future publish themselves on the morning of that day.
export const TODAY = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
const POSTS = ALL_POSTS.filter((x) => x.date <= TODAY).sort((a, b) => b.date.localeCompare(a.date));
export const SCHEDULED = ALL_POSTS.filter((x) => x.date > TODAY).sort((a, b) => a.date.localeCompare(b.date));

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// Share image for a page: assets/og/<name>.jpg (made by tools/og.mjs), else the default poster.
const ogName = (path) => (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-'));
export const ogImage = (path) => (existsSync(join(ROOT, 'assets/og', `${ogName(path)}.jpg`)) ? `${SITE}/assets/og/${ogName(path)}.jpg` : `${SITE}/assets/intro-poster.jpg`);
// Links to posts that haven't been published yet: chips in link bands are dropped, links in text become plain text.
const QUEUED = new Set(SCHEDULED.map((x) => `/blog/${x.slug}/`));
const hideQueued = (html) => html
  .replace(/<nav class="links-band"[^>]*>[\s\S]*?<\/nav>/g, (nav) => nav.replace(/<a href="(\/blog\/[^"#]+\/)"[^>]*>.*?<\/a>/g, (m, href) => (QUEUED.has(href) ? '' : m)))
  .replace(/<a href="(\/blog\/[^"#]+\/)"[^>]*>(.*?)<\/a>/g, (m, href, text) => (QUEUED.has(href) ? text : m));
const out = (path, html) => { const dir = join(ROOT, path); mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, 'index.html'), hideQueued(html)); };

// "Live examples" link only to partners whose menus are live today (data/live-partners.json, written by
// tools/build-restaurants.mjs, which the daily build runs first). The section's own picks come first, in order; any
// that aren't live are replaced by other live partners, so the section keeps its size.
const LIVE = existsSync(join(ROOT, 'data/live-partners.json')) ? JSON.parse(readFileSync(join(ROOT, 'data/live-partners.json'), 'utf8')) : null;
const liveExamples = (slugs) => {
  const row = (slug) => { const p = LIVE?.find((x) => x.slug === slug); return [slug, EXAMPLES[slug]?.[0] || p?.name, EXAMPLES[slug]?.[1] || p?.line]; };
  if (!LIVE) return slugs.map(row);
  const live = new Set(LIVE.map((x) => x.slug));
  const picks = slugs.filter((x) => live.has(x));
  const spare = [...Object.keys(EXAMPLES), ...LIVE.map((x) => x.slug)].filter((x, i, all) => live.has(x) && !picks.includes(x) && all.indexOf(x) === i);
  return [...picks, ...spare].slice(0, slugs.length).map(row);
};

const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const bookBtn = (label = 'Book a demo', cls = 'btn-heat') => `<a class="btn ${cls}" href="/demo/#book" data-track="cta_book_demo">${label}</a>`;
const exploreBtn = (label = 'Explore live menu', cls = 'btn-ghost') => `<a class="btn ${cls}" href="/demo/" data-track="cta_explore_menu">${label}</a>`;

const visual = (v) => {
  if (!v) return '';
  if (v.type === 'clip') return `<div class="phone"><video src="${v.src}" poster="${v.poster}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(v.alt)}"></video></div>`;
  if (v.type === 'wide') return `<figure class="wide-shot"><img src="${v.src}" alt="${esc(v.alt)}" width="${v.w}" height="${v.h}" fetchpriority="high"></figure>`;
  return `<div class="phone"><img src="${v.src}"${srcset(v.src)} alt="${esc(v.alt)}" width="780" height="1688" fetchpriority="high"></div>`;
};

const faqHtml = (faq) => `<div class="faq">${faq.map(([q, a]) => `
          <details><summary>${esc(q)}<i aria-hidden="true">+</i></summary><p>${esc(a)}</p></details>`).join('')}
        </div>`;
const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

const sectionHead = (s) => `<div class="sec-head">${s.eyebrow ? `<p class="eyebrow">${s.eyebrow}</p>` : ''}${s.h2 ? `<h2>${s.h2}</h2>` : ''}${s.lede ? `<p class="lede">${s.lede}</p>` : ''}</div>`;

function renderSection(s, page) {
  const inner = (() => {
    switch (s.type) {
      case 'features': return `${sectionHead(s)}<div class="feat">${s.items.map(([h, p]) => `<article><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>`;
      case 'steps': return `${sectionHead(s)}<ol class="steps">${s.items.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ol>`;
      case 'shots': return `${sectionHead(s)}<div class="shots">${s.items.map((x) => x.wide
        ? `<figure class="wide-shot-fig" style="grid-column: 1 / -1"><div class="wide-shot"><img src="${x.src}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}" loading="lazy" decoding="async"></div><figcaption><b>${x.title}</b>${x.caption}</figcaption></figure>`
        : `<figure><div class="phone">${x.video ? `<video data-src="${x.video}" poster="${x.src}" muted loop playsinline preload="none" aria-label="${esc(x.alt)}"></video>` : `<img src="${x.src}"${srcset(x.src, '240px')} alt="${esc(x.alt)}" width="780" height="1688" loading="lazy" decoding="async"${x.pos ? ` style="object-position: ${x.pos}"` : ''}>`}</div><figcaption><b>${x.title}</b>${x.caption}</figcaption></figure>`).join('')}</div>`;
      case 'examples': return `${sectionHead(s)}<div class="examples">${liveExamples(s.slugs || Object.keys(EXAMPLES)).map(([slug, name, line]) =>
        `<a href="/restaurants/${slug}/"><b>${esc(name)}</b><span>${esc(line)}</span><em>See the menu →</em></a>`).join('')}</div>`;
      case 'compare': return `${sectionHead(s)}<div class="compare"><table><thead><tr>${s.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${s.rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td data-label="${esc(s.head[i + 1])}"${i === r.length - 2 ? ' class="us"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'faq': return `${sectionHead({ eyebrow: 'FAQ', h2: s.h2 || 'Questions owners ask', ...s })}${faqHtml(page.faq)}`;
      case 'links': return `${sectionHead(s)}<nav class="links-band" aria-label="${esc(s.label || 'Related pages')}">${s.items.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>`;
      case 'form': return `${sectionHead(s)}<div style="margin-top:32px">${demoForm(s.form)}</div>`;
      case 'html': return `${sectionHead(s)}${s.html}`;
      default: throw new Error(`Unknown section type ${s.type}`);
    }
  })();
  return `
    <section class="sec${s.alt ? ' alt' : ''}"${s.id ? ` id="${s.id}"` : ''}><div class="wrap">${inner}</div></section>`;
}

const lazyVideoScript = `
  <script>
    // Clips below the fold load only when they scroll into view, and pause when they leave.
    (() => {
      const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {}); } else v.pause();
      }), { threshold: 0.2 });
      document.querySelectorAll('video[data-src]').forEach((v) => io.observe(v));
    })();
  </script>`;

function landingPage(p) {
  const crumbs = [['NomNom', '/'], [p.crumb, p.path]];
  const graph = [
    { '@type': 'WebPage', '@id': `${SITE}${p.path}#page`, url: SITE + p.path, name: p.title, description: p.description, inLanguage: 'en-IN', isPartOf: { '@id': `${SITE}/#site` }, about: { '@id': `${SITE}/#app` }, publisher: { '@id': ORG_ID } },
    breadcrumbs(crumbs),
    ...(p.faq?.length ? [faqLd(p.faq)] : []),
    ...(p.jsonld || []),
  ];
  const h = p.hero;
  return `${head({ title: p.title, description: p.description, path: p.path, image: ogImage(p.path), jsonld: { '@context': 'https://schema.org', '@graph': graph } })}
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${header(p.path)}
  <main id="main">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">NomNom</a> / ${esc(p.crumb)}</nav>
      <section class="p-hero">
        <div>
          <p class="eyebrow">${h.eyebrow}</p>
          <h1>${h.h1}</h1>
          <p class="lede">${h.lede}</p>
          ${h.points ? `<ul class="points">${h.points.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
          <div class="ctas">${h.ctas || `${bookBtn()}${exploreBtn()}`}</div>
        </div>
        ${visual(h.visual)}
      </section>
    </div>
    ${(p.sections || []).map((s) => renderSection(s, p)).join('')}
    ${p.after || ''}
    <div class="wrap">
      <section class="cta-band">
        <h2>${p.cta?.h2 || 'See NomNom with your own menu'}</h2>
        <p>${p.cta?.p || 'Book a demo. We’ll show you how your dishes look as a video menu and how table orders reach your counter.'}</p>
        <div class="ctas">${bookBtn()}${exploreBtn('Explore live menu', 'btn-dark')}</div>
      </section>
    </div>
  </main>
  ${footer()}${lazyVideoScript}${p.script || ''}
</body>
</html>
`;
}

function blogIndex() {
  const path = '/blog/';
  const graph = [
    { '@type': 'Blog', '@id': `${SITE}/blog/#blog`, url: SITE + path, name: 'NomNom guides: restaurant technology for Indian restaurants and cafés', inLanguage: 'en-IN', publisher: { '@id': ORG_ID },
      blogPost: POSTS.map((x) => ({ '@type': 'BlogPosting', headline: x.title, url: `${SITE}/blog/${x.slug}/`, datePublished: x.date })) },
    breadcrumbs([['NomNom', '/'], ['Blog', path]]),
  ];
  return `${head({ title: 'Restaurant Technology Guides for Indian Cafés & Restaurants · NomNom', description: 'Practical restaurant technology guides: QR code menus, video menus, table ordering and menu design for restaurants and cafés in India.', path, jsonld: { '@context': 'https://schema.org', '@graph': graph } })}
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${header(path)}
  <main id="main"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">NomNom</a> / Blog</nav>
    <section class="p-hero" style="grid-template-columns: 1fr; padding-bottom: 0">
      <div>
        <p class="eyebrow">Restaurant technology guides</p>
        <h1>Guides for owners who want guests to <span class="heat">order more.</span></h1>
        <p class="lede">Plain, practical guides on QR code menus, video menus, table ordering and menu design, written for restaurants and cafés in India.</p>
      </div>
    </section>
    <div class="posts">${POSTS.map((x) => `
      <a href="/blog/${x.slug}/"><small>${x.kicker}</small><h2>${esc(x.title)}</h2><p>${esc(x.description)}</p></a>`).join('')}
    </div>
    <section class="cta-band">
      <h2>Rather see it than read about it?</h2>
      <p>Open a live NomNom menu on your phone, or book a demo with your own dishes.</p>
      <div class="ctas">${bookBtn()}${exploreBtn('Explore live menu', 'btn-dark')}</div>
    </section>
  </div></main>
  ${footer()}
</body>
</html>
`;
}

// Table of contents from the article's <h2> headings (Google can show these as jump links).
const slugify = (t) => t.replace(/<[^>]+>/g, '').toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const withIds = (html) => html.replace(/<h2>(.*?)<\/h2>/g, (_, t) => `<h2 id="${slugify(t)}">${t}</h2>`);
const toc = (html) => {
  const hs = [...html.matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => m[1]);
  return hs.length < 3 ? '' : `<nav class="toc-box" aria-label="In this guide"><b>In this guide</b><ol>${hs.map((t) => `<li><a href="#${slugify(t)}">${t}</a></li>`).join('')}</ol></nav>`;
};

function postPage(x) {
  const path = `/blog/${x.slug}/`;
  const graph = [
    { '@type': 'BlogPosting', '@id': `${SITE}${path}#article`, headline: x.title, description: x.description, image: ogImage(path),
      datePublished: x.date, dateModified: x.modified || x.date, inLanguage: 'en-IN', mainEntityOfPage: SITE + path, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, keywords: x.keywords },
    { ...ORG },
    breadcrumbs([['NomNom', '/'], ['Blog', '/blog/'], [x.title, path]]),
    ...(x.faq?.length ? [faqLd(x.faq)] : []),
  ];
  const date = new Date(x.date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  return `${head({ title: x.seoTitle || `${x.title} · NomNom`, description: x.description, path, type: 'article', image: ogImage(path), jsonld: { '@context': 'https://schema.org', '@graph': graph } })}
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${header('/blog/')}
  <main id="main"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">NomNom</a> / <a href="/blog/">Blog</a> / ${esc(x.crumb || x.title)}</nav>
    <article class="prose">
      <header class="post-head">
        <p class="eyebrow">${x.kicker}</p>
        <h1>${esc(x.title)}</h1>
        <p class="lede">${x.lede}</p>
        <p class="post-meta">By the NomNom team · <time datetime="${x.date}">${date}</time></p>
      </header>
      ${toc(x.body)}
      ${withIds(x.body)}
      ${x.faq?.length ? `<section class="faq-wrap"><h2>Questions</h2>${faqHtml(x.faq)}</section>` : ''}
    </article>
    <aside class="related" aria-label="Related">
      <h2>Keep reading</h2>
      <nav class="links-band">${x.related.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
    </aside>
    <section class="cta-band">
      <h2>${x.cta?.h2 || 'Put your dishes in motion'}</h2>
      <p>${x.cta?.p || 'NomNom turns your menu into a video menu guests open from the table QR, with table ordering if you want it.'}</p>
      <div class="ctas">${bookBtn()}${exploreBtn('Explore live menu', 'btn-dark')}</div>
    </section>
  </div></main>
  ${footer()}${lazyVideoScript}
</body>
</html>
`;
}

// Terms and privacy: plain reading pages in the blog's prose layout.
function legalPage(x) {
  const date = new Date(x.updated + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const graph = [
    { '@type': 'WebPage', '@id': `${SITE}${x.path}#page`, url: SITE + x.path, name: x.title, description: x.description, inLanguage: 'en-IN', dateModified: x.updated, isPartOf: { '@id': `${SITE}/#site` }, publisher: { '@id': ORG_ID } },
    breadcrumbs([['NomNom', '/'], [x.crumb, x.path]]),
  ];
  return `${head({ title: x.title, description: x.description, path: x.path, jsonld: { '@context': 'https://schema.org', '@graph': graph } })}
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${header(x.path)}
  <main id="main"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">NomNom</a> / ${esc(x.crumb)}</nav>
    <article class="prose">
      <header class="post-head">
        <h1>${esc(x.h1)}</h1>
        <p class="post-meta">Last updated <time datetime="${x.updated}">${date}</time></p>
      </header>
      ${x.html}
    </article>
  </div></main>
  ${footer()}
</body>
</html>
`;
}

function notFound() {
  return `${head({ title: 'Page not found · NomNom', description: 'This page doesn’t exist. Explore NomNom’s QR and video menus for restaurants and cafés.', path: '/404.html', robots: 'noindex, follow', canonical: false })}
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${header('')}
  <main id="main"><div class="wrap">
    <section class="p-hero" style="grid-template-columns: 1fr">
      <div>
        <p class="eyebrow">404</p>
        <h1>This page isn’t on the <span class="heat">menu.</span></h1>
        <p class="lede">The link may be old or mistyped. Here’s where you probably wanted to go:</p>
        <nav class="links-band" aria-label="Popular pages"><a href="/">Home</a><a href="/qr-code-menu/">QR code menu</a><a href="/video-menu/">Video menu</a><a href="/pricing/">Pricing</a><a href="/demo/">Live demo</a><a href="/blog/">Blog</a><a href="/contact/">Contact</a></nav>
      </div>
    </section>
  </div></main>
  ${footer()}
</body>
</html>
`;
}

// Homepage: swap in the shared header and footer.
function patchHome() {
  const file = join(ROOT, 'index.html');
  let html = readFileSync(file, 'utf8');
  const swap = (name, content) => {
    const re = new RegExp(`(<!-- site:${name} -->)[\\s\\S]*?(<!-- /site:${name} -->)`);
    if (!re.test(html)) throw new Error(`index.html is missing the site:${name} markers`);
    html = html.replace(re, `$1\n  ${content}\n  $2`);
  };
  swap('header', header('/'));
  swap('footer', footer());
  swap('analytics', ANALYTICS || '<!-- analytics tag goes here (tools/site.mjs ANALYTICS) -->');
  swap('demoform', demoForm({ heading: 'Book a demo or start a pilot', intro: 'Tell us about your café or restaurant. We’ll show you NomNom with your own dishes, or set up your free 30-day pilot.' }));
  writeFileSync(file, html);
}

// Restaurant entries already in the sitemap (tools/build-restaurants.mjs owns those).
function restaurantEntries() {
  const file = join(ROOT, 'sitemap.xml');
  if (!existsSync(file)) return [];
  const xml = readFileSync(file, 'utf8');
  return [...xml.matchAll(/<loc>https:\/\/heynomnom\.in(\/restaurants\/[^<]*)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(([, path, lastmod]) => ({ path, lastmod }));
}

export const allPages = () => [...PAGES, ...LEGAL.map((x) => [x.path, x.updated]), ...POSTS.map((x) => [`/blog/${x.slug}/`, x.modified || x.date])];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const p of LANDING) out(p.path, landingPage(p));
  for (const x of LEGAL) out(x.path, legalPage(x));
  out('/blog/', blogIndex());
  for (const x of POSTS) out(`/blog/${x.slug}/`, postPage(x));
  patchHome();
  writeFileSync(join(ROOT, '404.html'), notFound());
  writeFileSync(join(ROOT, 'sitemap.xml'), sitemapXml(allPages(), restaurantEntries()));
  console.log(`Built ${LANDING.length} pages and ${POSTS.length + 1} blog pages; sitemap has ${allPages().length + restaurantEntries().length} URLs.`);
  if (SCHEDULED.length) console.log(`Scheduled: ${SCHEDULED.map((x) => `${x.date} ${x.slug}`).join(', ')}`);
}

