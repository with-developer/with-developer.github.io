import type { AppText } from '../types';
import image from '../../assets/micmeter/settings-en.png';

export const en: AppText = {
  title: 'MicMeter — Mic level meter and mute for the Mac menu bar',
  description:
    'MicMeter is a Mac app that shows your microphone’s input level as a live gauge in the menu bar, and mutes the mic from any app with one shortcut. No data collected. For macOS 14 or later.',
  kind: 'Mac app',
  summary: 'See your microphone’s level as a live gauge in the Mac menu bar, and mute the mic from any app with one shortcut.',
  more: 'More about MicMeter',
  headline: 'Your mic’s status, right in the menu bar',
  lede: 'MicMeter is a Mac app that shows your microphone’s input level as a small live gauge in the menu bar. It moves as you speak, and one shortcut mutes the mic from any app.',
  requirements: 'macOS 14 Sonoma or later · Apple silicon and Intel · 16 languages',
  storeUrl: 'https://apps.apple.com/app/id6848478320',
  storeLabel: 'Get it on the Mac App Store',
  sourceLabel: 'View source on GitHub',
  price: { amount: '0.49', currency: 'USD', label: '$0.49 in the US, pay once' },
  features: [
    {
      title: 'See your level',
      items: [
        {
          name: 'Follows the mic you’re using',
          text: 'When the system default input changes, the gauge changes with it. Or pick a device from the menu: the built-in mic, a USB mic, an audio interface or a virtual device. If the mic you picked is unplugged, the gauge shows the system default input until it’s back.',
        },
        {
          name: 'Leaves your AirPods alone',
          text: 'Opening a Bluetooth mic switches earbuds like AirPods to a lower-quality call mode. So when Bluetooth earbuds are the default input, MicMeter shows a mic icon instead of the gauge until you ask it to open them. The mute shortcut still works.',
        },
        {
          name: 'Ignores a noisy room',
          text: 'If the gauge moves when you aren’t speaking, start it at −50 or −40 dB in Settings. Quiet sounds then stay off the gauge.',
        },
      ],
    },
    {
      title: 'Mute your mic',
      items: [
        {
          name: 'One shortcut, from any app',
          text: 'Press <kbd>⌃⌥⌘M</kbd> (Control-Option-Command-M) to mute the mic, and again to unmute it. MicMeter mutes the mic itself, so every app hears silence. Change the shortcut or the device to mute in Settings.',
        },
        {
          name: 'Stays muted when the mic changes',
          text: 'If your earbuds connect during a call while you’re muted, MicMeter mutes their mic too.',
        },
        {
          name: 'Works with the Shortcuts app',
          text: 'MicMeter adds a “Mute or Unmute Microphone” action to Shortcuts. Set it to mute, to unmute, or to switch between the two.',
        },
        {
          name: 'Unmutes when it quits',
          text: 'When you quit MicMeter, it unmutes the mics it muted. If a mic was unplugged or the app was force-quit, MicMeter remembers that and lets you unmute the mic from the menu next time.',
        },
      ],
    },
    {
      title: 'Stays out of your way',
      items: [
        {
          name: 'Collects nothing',
          text: 'MicMeter never connects to the internet. Sound is only measured for its level, on your Mac, and is never recorded, saved or sent. No accounts, no analytics, no tracking.',
        },
        {
          name: 'Lives in the menu bar',
          text: 'No Dock icon and no window to manage. Turn on “Open at Login”, and MicMeter starts with your Mac.',
        },
        {
          name: 'Speaks 16 languages',
          text: 'English, Korean, Japanese, Simplified and Traditional Chinese, German, French, Spanish, Italian, Brazilian Portuguese, Russian, Dutch, Polish, Turkish, Vietnamese and Indonesian. MicMeter follows your Mac’s language, or you can pick another in Settings.',
        },
      ],
    },
  ],
  uses: {
    title: 'When it helps',
    items: [
      { name: 'Before a call or a recording', text: 'Check that the mic you expect is really picking you up, before you join.' },
      { name: 'When the wrong mic is on', text: 'Hold the pointer over the gauge to see which mic it’s measuring.' },
      { name: 'When you need to mute fast', text: 'Skip hunting for the call window. Press the shortcut, and the red icon tells you you’re muted.' },
      { name: 'Streaming, podcasts and voice-over', text: 'Keep an eye on your level, so you’re not too quiet and not peaking in the red.' },
    ],
  },
  settings: {
    title: 'One small settings window',
    text: 'It works as installed. Change only what you need.',
    points: [
      'Open at login',
      'Show the level for Bluetooth earbuds',
      'Where the gauge starts: −60, −50 or −40 dB',
      'The device to mute and the shortcut',
      'The app’s language',
    ],
    image,
    alt: 'The MicMeter Settings window: Open at Login, Show level for Bluetooth earbuds, Gauge starts at, Device to mute, Mute/unmute shortcut and Language',
  },
  faq: [
    {
      q: 'Does it work with Zoom, Teams and Google Meet?',
      a: 'Yes. MicMeter mutes the microphone itself in macOS, so every app using that mic hears silence. Just check that the mic picked in the meeting app is the one MicMeter mutes. The meeting app’s own mute button works separately: if you muted yourself there too, unmute there as well.',
    },
    {
      q: 'Does MicMeter record or upload my audio?',
      a: 'No. MicMeter reads the incoming signal only to measure its peak level, in memory, to draw the gauge. Audio is never recorded, saved or sent anywhere, and the app never connects to the internet. The <a href="/micmeter/privacy/">privacy policy</a> has the details.',
    },
    {
      q: 'How much does MicMeter cost? Is it a subscription?',
      a: 'It costs $0.49 on the US Mac App Store, and the price varies by country. You pay once, and there is no subscription. The source code is public too, so you can build it yourself with Xcode.',
    },
    {
      q: 'Why does MicMeter ask for microphone access?',
      a: 'macOS asks for permission before any app can read a microphone signal, even just to measure its level. MicMeter asks for nothing else, not even Accessibility access. If you said no, choose “Allow Microphone Access…” in the MicMeter menu to open System Settings.',
    },
    {
      q: 'Why is there no gauge when I use AirPods?',
      a: 'Opening a Bluetooth microphone switches earbuds like AirPods to a lower-quality call mode, which can make music sound worse. So when Bluetooth earbuds are the default input, MicMeter shows a mic icon instead of opening them. The mute shortcut works without the gauge. To see their level too, pick them in the MicMeter menu, or turn on “Show level for Bluetooth earbuds” in Settings.',
    },
    {
      q: 'Which microphone does the shortcut mute?',
      a: 'By default, the device you picked in the menu, or your Mac’s default input if you haven’t picked one. That includes AirPods, even while no gauge is shown. You can choose a different one under “Device to mute” in Settings. MicMeter turns on that device’s own input mute in macOS, so every app using it hears silence until you unmute.',
    },
    {
      q: 'What happens if I connect earbuds while muted?',
      a: 'If the earbuds become the new input, MicMeter mutes their mic too. If the new device can’t be muted, a message under the menu bar icon says so. Virtual devices such as BlackHole are left alone, because other apps may be recording from them.',
    },
    {
      q: 'Can I mute the mic from a Stream Deck or a script?',
      a: 'Yes. MicMeter adds a “Mute or Unmute Microphone” action to the Shortcuts app. Use it from anything that can run a shortcut, such as a Stream Deck, Spotlight or a script.',
    },
    {
      q: 'Does it run on Intel Macs?',
      a: 'Yes. MicMeter runs on Macs with Apple silicon or Intel processors, on macOS 14 Sonoma or later.',
    },
    {
      q: 'Is MicMeter open source?',
      a: 'Yes. The source code is on <a href="https://github.com/with-developer/MicMeter">GitHub</a> under the MIT license.',
    },
  ],
  download: {
    title: 'Get MicMeter',
    text: 'Pay once on the Mac App Store. No subscription.',
    spec: [
      ['Price', '$0.49 (US Mac App Store)'],
      ['macOS', 'macOS 14 Sonoma or later'],
      ['Mac', 'Apple silicon or Intel'],
      ['Permission', 'Microphone access only, asked for on first launch'],
      ['Source code', '<a href="https://github.com/with-developer/MicMeter">MIT license</a>'],
    ],
    build: 'Have Xcode? You can also build it from source',
  },
  support: {
    title: 'MicMeter Support — Help and contact',
    description:
      'Help for MicMeter, the microphone level meter for the Mac menu bar: a missing gauge, microphone access, AirPods and the mute shortcut, plus how to get in touch by email or GitHub.',
    heading: 'MicMeter Support',
    intro: 'Need help, found a bug, or have an idea? Get in touch.',
    issues: 'Report a bug or suggest a feature',
    includeTitle: 'Details that help',
    include: [
      'The MicMeter version, shown at the bottom of the Settings window',
      'Your macOS version',
      'The kind of input device (built-in, USB, Bluetooth, audio interface, virtual device)',
      'What you expected and what happened',
    ],
    faq: [
      {
        q: 'There’s no gauge while I use AirPods',
        a: 'Nothing is broken. Opening a Bluetooth mic switches the earbuds to a lower-quality call mode, so MicMeter shows a mic icon instead of the gauge. The mute shortcut still works. To see their level, pick the earbuds in the MicMeter menu, or turn on “Show level for Bluetooth earbuds” in Settings. This switches them to call mode, which can lower music quality.',
      },
      {
        q: 'I can’t find the gauge in the menu bar',
        a: 'Open MicMeter again, and it shows you where the gauge is. If you still don’t see it, the menu bar may be full: quit a few other menu bar apps.',
      },
      {
        q: 'The menu bar shows a mic icon instead of the gauge',
        a: 'MicMeter isn’t measuring a level right now. Hold the pointer over the icon to see why. If microphone access is needed, choose “Allow Microphone Access…” in the MicMeter menu. If no input device was found, check that your mic is connected. You also see this icon while Bluetooth earbuds are the default input.',
      },
      {
        q: 'The menu bar shows a red crossed-out mic',
        a: 'The microphone is muted. Hold the pointer over the icon to see which one. Press the mute shortcut (<kbd>⌃⌥⌘M</kbd> unless you changed it), or choose “Unmute Microphone” in the MicMeter menu. Quitting MicMeter also unmutes the connected mics it muted.',
      },
      {
        q: 'How do I allow microphone access?',
        a: 'Choose “Allow Microphone Access…” in the MicMeter menu, or open System Settings › Privacy &amp; Security › Microphone and turn on MicMeter.',
      },
      {
        q: 'The gauge moves when I’m not speaking',
        a: 'The mic is picking up room noise, such as a fan or a keyboard. In Settings, set “Gauge starts at” to −50 dB or −40 dB, so quiet sounds stay off the gauge.',
      },
      {
        q: 'The mute shortcut doesn’t work',
        a: 'If another app uses the same shortcut, the MicMeter menu says so. Choose a different one under “Mute/unmute shortcut” in Settings. A shortcut needs a function key such as F1, or at least two of ⌃ ⌥ ⇧ ⌘, including ⌃ or ⌘.',
      },
      {
        q: 'It says “This device can’t be muted.”',
        a: 'Some input devices don’t offer macOS a mute control. You can still see their level, or choose another device to mute in Settings.',
      },
      {
        q: '“Open at Login” asks for approval',
        a: 'If Settings says “Allow MicMeter in Login Items in System Settings.”, click “Open Login Items” and allow MicMeter there.',
      },
      {
        q: 'How do I quit or remove MicMeter?',
        a: 'Click the gauge and choose “Quit MicMeter”. To remove it, turn off “Open at Login” in Settings first, quit MicMeter, then move it from Applications to the Trash. Its settings stay on your Mac in <code>~/Library/Containers/com.withdeveloper.MicMeter/</code>: to remove them too, delete that folder (in Finder, choose Go › Go to Folder… and paste the path). If you built MicMeter from source, its settings may be in <code>~/Library/Preferences/</code> instead.',
      },
    ],
    privacy: 'MicMeter collects no data and never connects to the internet.',
  },
  privacy: {
    title: 'MicMeter Privacy Policy',
    description:
      'MicMeter collects no personal data. The Mac menu bar app uses the microphone only to measure its level on your Mac, never records or sends audio, and has no network code.',
    heading: 'MicMeter Privacy Policy',
  },
  os: 'macOS 14.0 or later',
  featureList: [
    'Live input level gauge in the menu bar (-60 to 0 dBFS, peak hold)',
    'Global shortcut to mute and unmute the microphone (default Control-Option-Command-M)',
    'Also mutes a microphone that takes over while muted',
    'Shortcuts app action to mute, unmute or toggle the microphone',
    'Follows the system default input, or a device picked in the menu',
    'Does not open Bluetooth earbuds unless asked, to avoid call mode',
    'Adjustable gauge floor: -60, -50 or -40 dB',
    'No network access, no data collection',
    '16 languages',
  ],
};
