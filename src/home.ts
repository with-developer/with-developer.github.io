import type { Lang } from './site';

/** Words of the home page. Apps on this site bring their own card (see src/apps). */
export const home = {
  en: {
    title: 'With Developer — Apps and tools, built when I need them',
    description:
      'With Developer makes Mac menu bar apps, MicMeter for your microphone level and Salary Run for today’s earnings, and open-source tools: vmsctl for Linux security audits, the emberwave video codec and Dreamhack cards for GitHub READMEs.',
    headline: 'I build what I need, when I need it',
    intro:
      'I’m an independent developer, making Mac apps and open-source tools under the name With Developer.',
    contactText: 'Questions, bug reports and ideas are welcome.',
  },
  ko: {
    title: 'With Developer — 필요할 때 만드는 앱과 도구',
    description:
      'With Developer는 맥 메뉴 막대 앱과 오픈 소스 도구를 만듭니다. 마이크 음량을 보여 주는 MicMeter, 오늘 번 돈을 보여 주는 Salary Run, 리눅스 서버 보안 점검 도구 vmsctl, 비디오 코덱 emberwave, GitHub README용 Dreamhack 카드가 있습니다.',
    headline: '필요한 게 생기면 직접 만듭니다',
    intro:
      'With Developer는 맥 앱과 오픈 소스 도구를 만드는 개인 개발자입니다.',
    contactText: '질문, 버그 제보, 아이디어 모두 환영합니다.',
  },
} satisfies Record<Lang, Record<string, string>>;

interface ToolText {
  href: string;
  /** Language of the linked page, when it differs from this one. */
  hreflang?: Lang;
  kind: string;
  summary: string;
  more: string;
}

/** Tools with a site of their own, in home page and footer order. Their pictures are in the home page. */
export const tools: { id: string; name: string; text: Record<Lang, ToolText> }[] = [
  {
    id: 'vmsctl',
    name: 'vmsctl',
    text: {
      en: {
        href: '/vmsctl/',
        kind: 'Open source · Linux security audits',
        summary:
          'Checks a Linux server’s security settings against Korea’s KISA guide and the US DISA STIG. Every failure comes with the evidence and a fix, and anything it can’t determine is never reported as a pass. A dashboard brings the results of all your servers together.',
        more: 'More about vmsctl',
      },
      ko: {
        href: '/vmsctl/ko/',
        kind: '오픈 소스 · 리눅스 서버 취약점 점검',
        summary:
          '리눅스 서버의 보안 설정을 KISA 주요정보통신기반시설 가이드와 미국 DISA STIG에 맞춰 점검합니다. 실패한 항목마다 근거와 조치 방법을 보여 주고, 판단하지 못한 항목은 통과로 처리하지 않습니다. 여러 서버의 결과는 대시보드에서 한 번에 봅니다.',
        more: 'vmsctl 자세히 보기',
      },
    },
  },
  {
    id: 'emberwave',
    name: 'emberwave',
    text: {
      en: {
        href: '/emberwave/',
        kind: 'Open source · Video codec',
        summary:
          'A Rust and WGSL rewrite of PyroWave, a video codec for streaming games over a local network. On an Apple M3 Max, a 4K frame encodes in 1.9 ms and decodes in 1.2 ms. Runs on Mac, Windows, Linux and iPhone, and in the browser.',
        more: 'Play it in your browser',
      },
      ko: {
        href: '/emberwave/',
        hreflang: 'en',
        kind: '오픈 소스 · 비디오 코덱',
        summary:
          '로컬 네트워크에서 게임을 스트리밍하는 데 쓰는 비디오 코덱 PyroWave를 Rust와 WGSL로 새로 구현했습니다. Apple M3 Max에서 4K 프레임 하나를 1.9 ms에 인코딩하고 1.2 ms에 디코딩합니다. 맥, Windows, Linux, iPhone은 물론 브라우저에서도 동작합니다.',
        more: '브라우저에서 재생해 보기(영어)',
      },
    },
  },
  {
    id: 'dreamhack',
    name: 'Dreamhack Readme Stats',
    text: {
      en: {
        href: 'https://dreamhack-readme-stats.vercel.app/#builder',
        hreflang: 'ko',
        kind: 'Open source · Web service',
        summary:
          'Turns your wargame and CTF record from Dreamhack, a Korean hacking practice site, into cards for your GitHub README. Enter your nickname and copy the code. Not an official Dreamhack service.',
        more: 'Make your card (in Korean)',
      },
      ko: {
        href: 'https://dreamhack-readme-stats.vercel.app/#builder',
        kind: '오픈 소스 · 웹 서비스',
        summary:
          'Dreamhack 워게임과 CTF 기록을 GitHub README에 카드로 보여 줍니다. 닉네임을 입력하면 README에 붙여 넣을 코드를 만들어 줍니다. Dreamhack 공식 서비스는 아닙니다.',
        more: '내 카드 만들기',
      },
    },
  },
];
