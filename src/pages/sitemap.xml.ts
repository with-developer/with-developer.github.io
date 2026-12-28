import type { APIRoute } from 'astro';
import { lastChanged, pages } from '../lib/pages';
import { absolute, langs, localPath } from '../site';

/** Sites in other repositories under the same address that have no sitemap of their own. */
const external = ['/emberwave/'];

export const GET: APIRoute = () => {
  const entries = pages.flatMap(({ path, files }) => {
    const day = lastChanged(files);
    const alternates = [...langs.map((l) => [l, localPath(l, path)]), ['x-default', path]]
      .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(p)}"/>\n`)
      .join('');
    return langs.map(
      (lang) =>
        `  <url>\n    <loc>${absolute(localPath(lang, path))}</loc>\n` +
        (day ? `    <lastmod>${day}</lastmod>\n` : '') +
        `${alternates}  </url>\n`,
    );
  });
  const others = external.map((path) => `  <url>\n    <loc>${absolute(path)}</loc>\n  </url>\n`);
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
      `${[...entries, ...others].join('')}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
