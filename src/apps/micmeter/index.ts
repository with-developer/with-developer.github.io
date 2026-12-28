import type { App } from '../types';
import icon from '../../assets/micmeter/icon.png';
import Hero from './Hero.astro';
import Explain from './Explain.astro';
import Card from './Card.astro';
import { en } from './en';
import { ko } from './ko';
import * as policyEn from './privacy.en.md';
import * as policyKo from './privacy.ko.md';

export const micmeter: App = {
  slug: 'micmeter',
  name: 'MicMeter',
  repo: 'https://github.com/with-developer/MicMeter',
  icon,
  iconUrl: '/assets/img/app-icon-512.png',
  ogImage: { en: '/assets/img/og-micmeter.png', ko: '/assets/img/og-micmeter-ko.png' },
  ogAlt: {
    en: 'MicMeter in the Mac menu bar: a live gauge while you speak, a red crossed-out mic while muted',
    ko: '맥 메뉴 막대의 MicMeter: 말할 때는 움직이는 게이지, 껐을 때는 사선이 그어진 빨간 마이크',
  },
  languages: ['en', 'ko', 'ja', 'zh-Hans', 'zh-Hant', 'de', 'fr', 'es', 'it', 'pt-BR', 'ru', 'nl', 'pl', 'tr', 'vi', 'id'],
  build: `git clone https://github.com/with-developer/MicMeter.git
cd MicMeter
./build.sh
open build/MicMeter.app`,
  Hero,
  Explain,
  Card,
  text: { en, ko },
  policy: { en: policyEn, ko: policyKo },
};
