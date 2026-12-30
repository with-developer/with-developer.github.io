import type { App, Faq } from '../apps/types';
import { SITE, absolute, localPath, ui, type Lang } from '../site';

/** Structured data (schema.org), built from the same text the pages show. */

const ORG = { '@id': `${SITE.url}/#org` };

/** Visible text of an HTML answer. */
const plain = (html: string) =>
  html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const organization = () => ({
  '@type': 'Organization',
  ...ORG,
  name: SITE.name,
  url: absolute('/'),
  logo: absolute('/assets/img/logo-512.png'),
  email: SITE.email,
  description: 'Independent developer who builds apps and open-source tools whenever a need comes up.',
  sameAs: [SITE.github],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: SITE.email,
    availableLanguage: ['English', 'Korean'],
  },
});

/** Google takes the site's name in results from here: the domain is the fallback for a name it isn't sure of. */
export const website = () => ({
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  alternateName: new URL(SITE.url).host,
  url: absolute('/'),
  inLanguage: ['en', 'ko'],
  publisher: ORG,
});

export const webPage = (lang: Lang, path: string, name: string, description: string, extra: object = {}) => ({
  '@type': 'WebPage',
  '@id': absolute(localPath(lang, path)),
  url: absolute(localPath(lang, path)),
  name,
  description,
  inLanguage: lang,
  isPartOf: { '@id': `${SITE.url}/#website` },
  publisher: ORG,
  ...extra,
});

export const breadcrumbs = (lang: Lang, ...trail: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [[ui[lang].home, '/'] as const, ...trail].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absolute(localPath(lang, path)),
  })),
});

export const appId = (app: App) => ({ '@id': absolute(`/${app.slug}/#app`) });

/**
 * Google shows app details in results only with a rating. Once the App Store has some, add
 * "aggregateRating" (ratingValue, ratingCount) here, with the numbers the App Store page shows.
 */
export const software = (app: App, lang: Lang, screenshots: string[]) => {
  const t = app.text[lang];
  const sameAs = [app.repo, app.text.en.storeUrl].filter(Boolean);
  // Facts the app does not have yet are undefined, and so left out of the page.
  return {
    '@type': 'SoftwareApplication',
    ...appId(app),
    name: app.name,
    url: absolute(localPath(lang, `/${app.slug}/`)),
    description: t.description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: t.os,
    offers: t.storeUrl && { '@type': 'Offer', price: t.price.amount, priceCurrency: t.price.currency, url: t.storeUrl },
    downloadUrl: t.storeUrl,
    installUrl: t.storeUrl,
    image: app.iconUrl && absolute(app.iconUrl),
    screenshot: screenshots.length ? screenshots.map(absolute) : undefined,
    featureList: t.featureList,
    inLanguage: app.languages,
    license: app.repo && 'https://opensource.org/licenses/MIT',
    sameAs: sameAs.length ? sameAs : undefined,
    author: ORG,
    publisher: ORG,
  };
};

export const faqPage = (lang: Lang, path: string, faq: Faq[]) => ({
  '@type': 'FAQPage',
  '@id': `${absolute(localPath(lang, path))}#faq`,
  inLanguage: lang,
  mainEntity: faq.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: plain(a) },
  })),
});
