import type { App } from '../types';
import Hero from './Hero.astro';
import Explain from './Explain.astro';
import Card from './Card.astro';
import { en } from './en';
import { ko } from './ko';
import * as policyEn from './privacy.en.md';
import * as policyKo from './privacy.ko.md';

/** Still to come: icon, iconUrl, ogImage, ogAlt, the other languages, and storeUrl and settings in the texts. */
export const salaryRun: App = {
  slug: 'salary-run',
  name: 'Salary Run',
  languages: ['en', 'ko'],
  Hero,
  Explain,
  Card,
  text: { en, ko },
  policy: { en: policyEn, ko: policyKo },
};
