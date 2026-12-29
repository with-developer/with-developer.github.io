/** Facts and words shared by every page. */

export const langs = ['en', 'ko'] as const;
export type Lang = (typeof langs)[number];

export const SITE = {
  name: 'With Developer',
  url: 'https://with-developer.github.io',
  email: 'miki3079@gmail.com',
  github: 'https://github.com/with-developer',
  /** Search engine ownership tags. Add Bing ("msvalidate.01") and Naver ("naver-site-verification") here. */
  verification: {
    'google-site-verification': 'bXKbpy8TvT4xTGTTnfrjUItXB1hP3ulLJxO9HVZp09M',
  } as Record<string, string>,
};

/** English lives at the root, Korean under /ko/. `path` starts and ends with a slash. */
export const localPath = (lang: Lang, path: string) => (lang === 'en' ? path : `/${lang}${path}`);
export const absolute = (path: string) => SITE.url + path;

/** getStaticPaths value for the [...lang] folder. */
export const langParam = (lang: Lang) => (lang === 'en' ? undefined : lang);

export const ui = {
  en: {
    ogLocale: 'en_US',
    skip: 'Skip to content',
    siteNav: 'Site',
    footerNav: 'Footer',
    home: 'Home',
    overview: 'Overview',
    products: 'Products',
    openSource: 'Open source',
    contact: 'Contact',
    support: 'Support',
    privacy: 'Privacy Policy',
    soon: 'Coming soon to the Mac App Store',
    getApp: 'Get it on the Mac App Store',
    viewSource: 'View source on GitHub',
    build: 'Have Xcode? You can also build it from source',
    issues: 'Report a bug or suggest a feature',
    email: 'Email',
    faq: 'Frequently asked questions',
    moreHelp: 'More help is on the {support page}.',
    effective: 'Effective date',
  },
  ko: {
    ogLocale: 'ko_KR',
    skip: '본문으로 건너뛰기',
    siteNav: '사이트',
    footerNav: '바닥글',
    home: '홈',
    overview: '소개',
    products: '제품',
    openSource: '오픈 소스',
    contact: '연락처',
    support: '지원',
    privacy: '개인정보 처리방침',
    soon: 'Mac App Store 출시 준비 중',
    getApp: 'Mac App Store에서 받기',
    viewSource: 'GitHub에서 소스 보기',
    build: 'Xcode가 있다면 소스에서 직접 빌드할 수도 있습니다',
    issues: '버그 제보나 기능 제안 남기기',
    email: '이메일',
    faq: '자주 묻는 질문',
    moreHelp: '더 많은 도움말은 {지원 페이지}에 있습니다.',
    effective: '시행일',
  },
} satisfies Record<Lang, Record<string, string>>;
