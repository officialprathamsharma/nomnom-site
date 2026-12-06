#!/usr/bin/env node
// Tells Bing, Yandex, Seznam and Naver (IndexNow) about heynomnom.in pages, so new and changed pages get crawled
// within hours instead of weeks. Bing also feeds ChatGPT search and Copilot. Google doesn't use IndexNow: for
// Google, the sitemap in Search Console does this job.
// Run: node tools/indexnow.mjs            (every URL in sitemap.xml)
//      node tools/indexnow.mjs --changed  (only URLs whose <lastmod> is today, for the daily GitHub Action)
// The key file at https://heynomnom.in/<KEY>.txt proves we own the site. Keep it published.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const KEY = 'e63581bbea2893692bfc8806cab75edc';
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
const xml = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
let urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
if (process.argv.includes('--changed')) urls = urls.filter(([, , mod]) => mod === today);
const list = urls.map(([, loc]) => loc);
if (!list.length) { console.log('IndexNow: nothing changed today.'); process.exit(0); }

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'heynomnom.in', key: KEY, keyLocation: `https://heynomnom.in/${KEY}.txt`, urlList: list }),
});
console.log(`IndexNow: sent ${list.length} URLs, response ${res.status}`);
if (res.status >= 400) process.exit(1);
