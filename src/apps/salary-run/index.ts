import type { App } from '../types';
import icon from '../../assets/salary-run/icon.png';
import Hero from './Hero.astro';
import Explain from './Explain.astro';
import Card from './Card.astro';
import { en } from './en';
import { ko } from './ko';
import * as policyEn from './privacy.en.md';
import * as policyKo from './privacy.ko.md';

/** Still to come: ogImage, ogAlt, the other languages, and storeUrl and settings in the texts. */
export const salaryRun: App = {
  slug: 'salary-run',
  name: 'Salary Run',
  icon,
  iconUrl: '/assets/img/salary-run-icon-512.png',
  languages: ['en', 'ko'],
  Hero,
  Explain,
  Card,
  text: { en, ko },
  policy: { en: policyEn, ko: policyKo },
};
