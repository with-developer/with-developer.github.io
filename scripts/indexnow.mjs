/**
 * Prints the IndexNow message for the pages whose content changed on the day of the latest commit,
 * or nothing. Bing, Naver and other search engines then look at them soon; Google does not take part.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';

const host = 'with-developer.github.io';
const key = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, -4);
const today = execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8' }).trim();
const urlList = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)/g)]
  .filter(([, , day]) => day === today)
  .map(([, url]) => url);

if (urlList.length) console.log(JSON.stringify({ host, key, urlList }));
