import type { App } from '../types';
import icon from '../../assets/salary-run/icon.png';
import Hero from './Hero.astro';
import Explain from './Explain.astro';
import Card from './Card.astro';
import { en } from './en';
import { ko } from './ko';
import * as policyEn from './privacy.en.md';
import * as policyKo from './privacy.ko.md';

/** Still to come: storeUrl and settings in the texts. */
export const salaryRun: App = {
  slug: 'salary-run',
  name: 'Salary Run',
  icon,
  iconUrl: '/assets/img/salary-run-icon-512.png',
  ogImage: { en: '/assets/img/og-salary-run.png', ko: '/assets/img/og-salary-run-ko.png' },
  ogAlt: {
    en: 'Salary Run over a day: $0.00 at 9:00 AM while the cat types, $104.66 at 1:20 PM over coffee, $217.39 at 6:00 PM when it sleeps',
    ko: '하루 동안의 Salary Run: 오전 9시 ₩0에서 타자를 치고, 오후 1시 20분 ₩62,801에서 커피를 마시고, 오후 6시 ₩130,434에서 잠든 고양이',
  },
  languages: ['en', 'ko', 'ja', 'zh-Hans', 'zh-Hant', 'de', 'fr', 'es', 'it', 'pt-BR', 'ru', 'nl', 'pl', 'tr', 'vi', 'id'],
  Hero,
  Explain,
  Card,
  text: { en, ko },
  policy: { en: policyEn, ko: policyKo },
};
