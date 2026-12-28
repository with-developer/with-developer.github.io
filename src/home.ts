import type { Lang } from './site';

/** Words of the home page. Apps on this site bring their own card (see src/apps). */
export const home = {
  en: {
    title: 'With Developer — Apps and tools, built when I need them',
    description:
      'With Developer makes MicMeter, a microphone level meter for the Mac menu bar, and open-source tools: vmsctl for Linux security audits, the emberwave video codec and Dreamhack cards for GitHub READMEs.',
    headline: 'I build what I need, when I need it',
    intro:
      'With Developer is an independent developer making Mac apps, iPhone apps and open-source tools, whichever the problem calls for.',
    contactText: 'Questions, bug reports and ideas are welcome.',
  },
  ko: {
    title: 'With Developer — 필요할 때 만드는 앱과 도구',
    description:
      'With Developer는 맥 메뉴 막대에 마이크 음량을 보여 주는 MicMeter와 오픈 소스 도구를 만듭니다. 리눅스 서버 보안 점검 도구 vmsctl, 영상 코덱 emberwave, GitHub README용 Dreamhack 카드가 있습니다.',
    headline: '필요한 게 생기면 직접 만듭니다',
    intro:
      'With Developer는 필요에 따라 맥 앱, 아이폰 앱, 오픈 소스 도구를 만드는 개인 개발자입니다.',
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
export const tools: { id: string; name: string; wide?: boolean; text: Record<Lang, ToolText> }[] = [
  {
    id: 'vmsctl',
    name: 'vmsctl',
    text: {
      en: {
        href: '/vmsctl/',
        kind: 'Open source · Linux security audits',
        summary:
          'Checks a Linux server’s security settings against the KISA CII and DISA STIG baselines. Every verdict shows the file and value behind it, and what can’t be decided is never marked as passing.',
        more: 'More about vmsctl',
      },
      ko: {
        href: '/vmsctl/ko/',
        kind: '오픈 소스 · 리눅스 서버 취약점 점검',
        summary:
          '리눅스 서버의 보안 설정을 KISA 주요정보통신기반시설 기준과 DISA STIG에 맞춰 점검합니다. 판정마다 어느 파일의 어떤 값 때문인지 보여 주고, 확인할 수 없는 항목은 통과로 처리하지 않습니다.',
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
          'PyroWave’s low-latency wavelet video codec, rewritten in Rust and WGSL on wgpu. Runs on Metal, Vulkan, DX12 and WebGPU, with a C API, an iOS XCFramework and a browser player.',
        more: 'Open the emberwave player',
      },
      ko: {
        href: '/emberwave/',
        hreflang: 'en',
        kind: '오픈 소스 · 영상 코덱',
        summary:
          'PyroWave의 저지연 웨이블릿 영상 코덱을 Rust와 WGSL로 wgpu 위에 다시 작성했습니다. Metal, Vulkan, DX12, WebGPU에서 동작하고, C API와 iOS XCFramework, 브라우저 플레이어를 함께 제공합니다.',
        more: 'emberwave 플레이어 열기(영어)',
      },
    },
  },
  {
    id: 'dreamhack',
    name: 'Dreamhack Readme Stats',
    wide: true,
    text: {
      en: {
        href: 'https://dreamhack-readme-stats.vercel.app/',
        hreflang: 'ko',
        kind: 'Open source · Web service',
        summary:
          'Shows your wargame and CTF record on Dreamhack, a Korean hacking practice site, as cards in your GitHub README. Enter your nickname and copy the code. Not an official Dreamhack service.',
        more: 'Make your card (in Korean)',
      },
      ko: {
        href: 'https://dreamhack-readme-stats.vercel.app/',
        kind: '오픈 소스 · 웹 서비스',
        summary:
          'Dreamhack 워게임과 CTF 기록을 GitHub README에 카드로 보여 줍니다. 닉네임을 입력하면 README에 붙여 넣을 코드를 만들어 줍니다. Dreamhack 공식 서비스는 아닙니다.',
        more: '내 카드 만들기',
      },
    },
  },
];
