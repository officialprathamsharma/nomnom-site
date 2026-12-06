#!/usr/bin/env node
// Makes a 1200×630 share image (og:image) for every page into assets/og/<name>.jpg, using headless Chrome.
// Run after adding a page or post: node tools/og.mjs   (then node tools/build-pages.mjs)
// Needs Google Chrome installed (macOS path below, or set CHROME=/path/to/chrome).
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LANDING } from './content/pages.mjs';
import { POSTS } from './content/blog.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = join(ROOT, 'assets/og');
mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'og-'));
const asset = (p) => pathToFileURL(join(ROOT, p)).href;
const strip = (h) => h.replace(/<span class="heat">(.*?)<\/span>/g, '<em>$1</em>').replace(/<(?!\/?em)[^>]+>/g, '');
const small = (src) => (existsSync(join(ROOT, src.replace('.jpg', '-600.jpg'))) ? src.replace('.jpg', '-600.jpg') : src);
const shotOf = (v) => (!v || v.type === 'wide' ? '/assets/app-top.jpg' : v.type === 'clip' ? v.poster : v.src);
const name = (path) => (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

const pages = [
  { path: '/', eyebrow: 'Video &amp; QR menus for restaurants', title: 'Menus that make people <em>hungry.</em>', shot: '/assets/app-top-600.jpg' },
  ...LANDING.map((p) => ({ path: p.path, eyebrow: p.hero.eyebrow, title: strip(p.hero.h1), shot: small(shotOf(p.hero.visual)) })),
  { path: '/blog/', eyebrow: 'Restaurant technology guides', title: 'Guides for owners who want guests to <em>order more.</em>', shot: '/assets/app-swiped-600.jpg' },
  { path: '/restaurants/', eyebrow: 'Digital menu for restaurants', title: 'A digital menu your guests <em>enjoy using.</em>', shot: '/assets/app-full.jpg' },
  ...POSTS.map((x) => ({ path: `/blog/${x.slug}/`, eyebrow: `Guide · ${x.kicker}`, title: x.title, shot: x.ogShot || '/assets/app-sheet-600.jpg' })),
];

const html = (p) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: D; src: local('Inter Tight'), local('SF Pro Display'), local('Helvetica Neue'); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; font-family: 'Inter Tight', -apple-system, 'SF Pro Display', 'Helvetica Neue', sans-serif;
  background: radial-gradient(70% 90% at 85% 60%, rgba(255,106,0,.32), transparent 60%), linear-gradient(160deg, #18120e, #0b0b0c 55%); color: #f5f5f7; }
.logo { position: absolute; left: 72px; top: 60px; width: 120px; height: 72px; background: url('${asset('assets/nomnom-logo-t.png')}') left center / contain no-repeat; }
.txt { position: absolute; left: 72px; top: 178px; width: 680px; }
.eb { font: 600 22px/1.2 -apple-system, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: #ff8a3d; }
h1 { margin-top: 22px; font-weight: 800; font-size: ${p.title.replace(/<[^>]+>/g, '').length > 48 ? 54 : 68}px; line-height: 1.02; letter-spacing: -.04em; }
em { font-style: normal; background: linear-gradient(95deg, #ff8a00, #ff6a00 38%, #ff3d2e); -webkit-background-clip: text; color: transparent; }
.url { position: absolute; left: 72px; bottom: 56px; font: 600 22px -apple-system, sans-serif; color: #a1a1a6; }
.phone { position: absolute; right: 90px; top: 70px; width: 300px; height: 650px; padding: 10px; border-radius: 50px; background: linear-gradient(160deg, #4a4a50, #121214 40%, #2a2a2e); box-shadow: 0 40px 90px rgba(0,0,0,.6); transform: rotate(4deg); }
.phone div { width: 100%; height: 100%; border-radius: 40px; background: #fbf6ef url('${asset(p.shot.replace(/^\//, ''))}') top center / cover no-repeat; }
</style></head><body><div class="logo"></div><div class="txt"><p class="eb">${p.eyebrow}</p><h1>${p.title}</h1></div><p class="url">heynomnom.in</p><div class="phone"><div></div></div></body></html>`;

for (const p of pages) {
  const file = join(tmp, `${name(p.path)}.html`);
  writeFileSync(file, html(p));
  const png = join(tmp, `${name(p.path)}.png`);
  execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', `--screenshot=${png}`, '--window-size=1200,630', '--virtual-time-budget=2000', pathToFileURL(file).href], { stdio: 'ignore' });
  // JPEG is a fraction of the size of Chrome's PNG (needs ffmpeg).
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-q:v', '3', join(OUT, `${name(p.path)}.jpg`)]);
}
console.log(`Made ${pages.length} share images in assets/og/`);
