import type { ImageMetadata } from 'astro';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import type { Lang } from '../site';

/** `a` is HTML. The structured data uses the same text with the tags removed. */
export interface Faq {
  q: string;
  a: string;
}

export interface AppText {
  /** Search result title and description. */
  title: string;
  description: string;
  /** Home page. */
  kind: string;
  summary: string;
  more: string;
  /** Top of the product page. The lede says what the app is in one sentence. */
  headline: string;
  lede: string;
  requirements: string;
  /** Leave out until the app is on the Mac App Store: the pages then say that it is coming. */
  storeUrl?: string;
  /** Shown on the page and in the structured data. Keep equal to the App Store price of that country. */
  price: { amount: string; currency: string; label: string };
  features: { title: string; items: { name: string; text: string }[] }[];
  uses: { title: string; items: { name: string; text: string }[] };
  settings?: { title: string; text: string; points: string[]; image: ImageMetadata; alt: string };
  faq: Faq[];
  download: { title: string; text: string; spec: [string, string][] };
  support: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    includeTitle: string;
    include: string[];
    faq: Faq[];
    privacy: string;
  };
  privacy: { title: string; description: string; heading: string };
  /** Structured data only. */
  os: string;
  featureList: string[];
}

export interface App {
  slug: string;
  name: string;
  /** The public repository, for an open-source app. */
  repo?: string;
  icon?: ImageMetadata;
  /** Icon for structured data, and 1200x630 PNG per language for link previews. Both under public/. */
  iconUrl?: string;
  ogImage?: Record<Lang, string>;
  ogAlt?: Record<Lang, string>;
  languages: string[];
  /** Shell commands that build the app from source. */
  build?: string;
  /** The picture at the top of the product page, and an explanation below it. */
  Hero: AstroComponentFactory;
  Explain?: AstroComponentFactory;
  /** The picture on the home page. */
  Card: AstroComponentFactory;
  text: Record<Lang, AppText>;
  policy: Record<Lang, { Content: AstroComponentFactory; frontmatter: Record<string, any> }>;
}
