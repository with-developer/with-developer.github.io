/**
 * Checks the built site before it goes live: addresses, links, search tags, structured data and
 * the sitemap. Run by "npm run build", so a broken page stops the deployment.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const SITE = 'https://with-developer.github.io';
/** Addresses the App Store, the apps and search engines point to. They must never go away. */
const PERMANENT = ['/', ...['/micmeter/', '/salary-run/'].flatMap((app) => [app, `${app}support/`, `${app}privacy/`])].flatMap((p) => [p, `/ko${p}`]);
/** Sites under the same address that live in other repositories. */
const EXTERNAL = /^\/(vmsctl|emberwave)\//;

const problems = [];
const files = readdirSync('dist', { recursive: true }).map((f) => `/${f}`);
const html = new Map(
  files.filter((f) => f.endsWith('.html')).map((f) => [f.replace(/index\.html$/, ''), readFileSync(`dist${f}`, 'utf8')]),
);
const pages = [...html].filter(([path]) => path !== '/404.html');

const all = (text, pattern) => [...text.matchAll(pattern)].map((m) => m[1]);
const seen = new Map();

for (const path of PERMANENT) if (!html.has(path)) problems.push(`${path}: page is missing`);

for (const [path, page] of html) {
  const fail = (what) => problems.push(`${path}: ${what}`);

  // Every address on the page leads somewhere, in links, pictures, search tags and structured data.
  const refs = [
    ...all(page, /\s(?:href|src|content)="((?:https:\/\/with-developer\.github\.io)?\/[^"]*)"/g),
    ...all(page, /\ssrcset="([^"]*)"/g).flatMap((set) => set.split(',').map((s) => s.trim().split(' ')[0])),
    ...all(page, /"(https:\/\/with-developer\.github\.io\/[^"#]*)"/g),
  ].map((ref) => ref.replace(SITE, ''));
  for (const ref of new Set(refs)) {
    const [target, anchor] = ref.split('#');
    if (EXTERNAL.test(target)) continue;
    if (!html.has(target) && !existsSync(`dist${target}`)) fail(`broken link ${ref}`);
    else if (anchor && html.has(target) && !html.get(target).includes(`id="${anchor}"`)) fail(`no such place ${ref}`);
  }

  if (all(page, /(<h1)[\s>]/g).length !== 1) fail('needs exactly one h1');
  for (const img of all(page, /(<img[^>]*>)/g)) if (!/\salt[\s=>]/.test(img)) fail(`picture without alt: ${img}`);
}

for (const [path, page] of pages) {
  const fail = (what) => problems.push(`${path}: ${what}`);
  const ko = path.startsWith('/ko/');
  const english = ko ? path.slice(3) : path;

  for (const [name, [value = '']] of Object.entries({
    title: all(page, /<title>([^<]*)/g),
    description: all(page, /<meta name="description" content="([^"]*)"/g),
  })) {
    if (!value) fail(`no ${name}`);
    if (seen.has(value)) fail(`same ${name} as ${seen.get(value)}`);
    seen.set(value, path);
  }

  if (!page.includes(`<html lang="${ko ? 'ko' : 'en'}"`)) fail('wrong language');
  if (page.includes('noindex')) fail('is hidden from search engines');
  if (!page.includes(`<link rel="canonical" href="${SITE}${path}"`)) fail('wrong canonical address');
  for (const [lang, to] of [['en', english], ['ko', `/ko${english}`], ['x-default', english]]) {
    if (!html.has(to) || !page.includes(`hreflang="${lang}" href="${SITE}${to}"`)) fail(`wrong ${lang} version`);
  }

  const blocks = all(page, /<script type="application\/ld\+json">(.*?)<\/script>/gs);
  if (blocks.length !== 1) fail('needs one block of structured data');
  for (const node of blocks.flatMap((b) => JSON.parse(b)['@graph'])) {
    if (node['@type'] !== 'FAQPage') continue;
    const questions = all(page, /<summary[^>]*>([^<]*)<\/summary>\s*<p[\s>]/g);
    if (node.mainEntity.length !== questions.length) fail('questions differ from the structured data');
  }
}

const listed = all(readFileSync('dist/sitemap.xml', 'utf8'), /<loc>https:\/\/with-developer\.github\.io([^<]*)/g);
for (const [path] of pages) if (!listed.includes(path)) problems.push(`${path}: not in the sitemap`);
for (const path of listed) if (!html.has(path) && !EXTERNAL.test(path)) problems.push(`sitemap: no such page ${path}`);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Checked ${html.size} pages: links, search tags, structured data and sitemap are fine.`);
