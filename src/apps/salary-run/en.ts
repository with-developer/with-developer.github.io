import type { AppText } from '../types';

export const en: AppText = {
  title: 'Salary Run — Watch today’s pay add up in the Mac menu bar',
  description:
    'Salary Run is a free Mac app that works out what you’ve earned today from your salary, daily or hourly pay, and counts it up live in the menu bar while a cat works along. Your pay never leaves your Mac.',
  kind: 'Mac app',
  summary:
    'See what you’ve earned today count up live in the Mac menu bar, with a cat that works the same hours you do. The pay you enter never leaves your Mac.',
  more: 'More about Salary Run',
  headline: 'Watch today’s pay add up in your menu bar',
  lede: 'Salary Run is a Mac app that shows what you’ve earned so far today, counting up live in the menu bar. Enter your pay and work hours, and a cat gets to work beside the number.',
  requirements: 'macOS 13 Ventura or later · Apple silicon and Intel',
  price: { amount: '0', currency: 'USD', label: 'Free' },
  features: [
    {
      title: 'Fits your pay and your hours',
      items: [
        {
          name: 'Monthly, daily or hourly pay',
          text: 'Monthly pay is spread evenly over the work hours of the pay period, and daily pay over that day’s work hours. Hourly pay counts just as you enter it.',
        },
        {
          name: 'Your hours and workdays',
          text: 'Set when work starts, when it ends and which days you work. If work ends earlier than it starts, Salary Run counts past midnight, so night shifts work too.',
        },
        {
          name: 'Your payday and currency',
          text: 'Pick any payday from the 1st to the 31st. Months without that day use their last day. Amounts can be shown in dollars, euros, pounds, yen, won and other currencies.',
        },
      ],
    },
    {
      title: 'Keeps to itself',
      items: [
        {
          name: 'Your pay stays on your Mac',
          text: 'Salary Run has no code that connects to the internet. Your pay and hours are saved only on your Mac, and not even the developer can see them. No accounts, no ads, no tracking.',
        },
        {
          name: 'Lives in the menu bar',
          text: 'There’s no Dock icon. Salary Run can start when you log in to your Mac if you like. That’s off until you turn it on.',
        },
        {
          name: 'Asks for no permissions',
          text: 'It never asks for the microphone, camera, location, Accessibility or anything else.',
        },
      ],
    },
  ],
  uses: {
    title: 'When it helps',
    items: [
      { name: 'When work drags', text: 'See what each minute brings in, and how much has added up so far.' },
      { name: 'When you’re watching the clock', text: 'The cat moves along a bar as your day goes by, with the time left until work ends right below.' },
      { name: 'When payday feels far away', text: 'See how much you’ve earned since the last one, and how many days are left until the next.' },
      { name: 'When you share your screen', text: 'One button hides the amounts in the menu bar and in the window that opens from it.' },
    ],
  },
  faq: [
    {
      q: 'Is the pay I enter sent anywhere?',
      a: 'No. Salary Run has no code that connects to the internet, so your pay and work hours are saved only on your Mac. The developer can’t see them either. The <a href="/salary-run/privacy/">privacy policy</a> has the details.',
    },
    {
      q: 'How does Salary Run work out the amount?',
      a: 'It spreads the pay you enter evenly over your work hours. Monthly pay is spread over the hours from one payday to the day before the next, so an hour is worth a little less in a period with more workdays. Daily pay is spread over that day’s work hours, and hourly pay is used as it is.',
    },
    {
      q: 'Will it match my paycheck?',
      a: 'It may differ. Salary Run simply spreads the pay you enter over your work hours. It doesn’t account for tax, public holidays, time off, overtime or lunch breaks. Enter your pay before tax, and you see earnings before tax. Your pay stub has the real figure.',
    },
    {
      q: 'Can I hide the amounts when someone can see my screen?',
      a: 'Yes. Click the cat in the menu bar, and the window has a button that hides the amounts. Any amount in the menu bar disappears, and the amounts in the window turn into dots. Work progress stays, since it shows no money. The amounts stay hidden until you show them again. The Settings window still shows the pay you entered, so keep it closed while you share your screen.',
    },
    {
      q: 'What happens on days off?',
      a: 'The amount stays still, and the cat sleeps. A night shift that began the day before still counts until it ends. The window tells you when you’re back at work.',
    },
    {
      q: 'How much does Salary Run cost?',
      a: 'It’s free, and there’s nothing to sign up for.',
    },
    {
      q: 'Does it run on Intel Macs?',
      a: 'Yes. Salary Run runs on Macs with Apple silicon or Intel processors, on macOS 13 Ventura or later.',
    },
  ],
  download: {
    title: 'Get Salary Run',
    text: 'Free, with nothing to sign up for.',
    spec: [
      ['Price', 'Free'],
      ['macOS', 'macOS 13 Ventura or later'],
      ['Mac', 'Apple silicon or Intel'],
      ['Permissions', 'None needed'],
      ['Data collected', '<a href="/salary-run/privacy/">None</a>'],
    ],
  },
  support: {
    title: 'Salary Run Support — Help and contact',
    description:
      'Help for Salary Run, the pay counter for the Mac menu bar: amounts that differ from your pay stub or don’t go up, a cat with no number, night shifts, and removing the app with its settings. Contact is by email.',
    heading: 'Salary Run Support',
    intro: 'Need help, found a bug, or have an idea? Send an email.',
    includeTitle: 'Details that help',
    include: [
      'Your macOS version',
      'Your pay type (monthly, daily or hourly), work hours, workdays and payday',
      'What you expected and what happened',
      'There’s no need to tell us what you earn. If you send a screenshot, hide the amounts first. The Settings window still shows your pay, so cover it there.',
    ],
    faq: [
      {
        q: 'The amount doesn’t match my pay stub',
        a: 'Salary Run spreads the pay you enter evenly over your work hours. If that’s your pay before tax, the amount is before tax too. Tax and deductions, public holidays, time off, overtime and lunch breaks are not counted, so your pay stub can differ. To see something closer to your take-home pay, enter the amount after tax.',
      },
      {
        q: 'Does lunch count as work time?',
        a: 'Yes. Everything from the start of work to the end counts, and lunch isn’t taken out. With monthly or daily pay, the total for the day comes out the same. With hourly pay, lunch adds to the total: if yours is unpaid, set work to end that much earlier.',
      },
      {
        q: 'The amount isn’t going up',
        a: 'In Settings, check that your pay is entered, that today is one of your workdays, and that it’s between the start and end of work. If work starts and ends at the same time, the amount doesn’t go up.',
      },
      {
        q: 'The menu bar shows only the cat',
        a: 'The amounts are hidden, the menu bar is set to show just the cat, or no pay has been entered yet. On a day off you may see only the cat too. Click the cat to show the amounts again or to open Settings.',
      },
      {
        q: 'I can’t find the cat in the menu bar',
        a: 'Salary Run has no Dock icon and lives only in the menu bar. If it’s running and you still don’t see it, the menu bar may be full: quit a few other menu bar apps. On macOS 26 or later, also check that Salary Run is allowed in System Settings › Menu Bar.',
      },
      {
        q: 'I don’t see the pay period or payday',
        a: 'Daily pay has no pay period, so only today’s earnings are shown. With monthly or hourly pay you also see what you’ve earned this pay period and the days until payday.',
      },
      {
        q: 'My pay was cleared when I changed the pay type',
        a: 'The same number means something else as monthly, daily or hourly pay, so changing the type empties the amount. Enter the amount for the new type.',
      },
      {
        q: 'How do I enter a night shift, such as 10 PM to 7 AM?',
        a: 'Set work to start at 10 PM and end at 7 AM. When work ends earlier than it starts, Salary Run counts it as ending the next day. For workdays, pick the days your shifts start. Today’s earnings keep going up past midnight, and after work they still show what that shift earned. They start again from zero when your next shift begins or, if you don’t work that night, at the end of the day.',
      },
      {
        q: 'How do I start Salary Run when I log in?',
        a: 'Turn on launching at login in Settings. If macOS needs your approval, allow Salary Run in System Settings › General › Login Items.',
      },
      {
        q: 'How do I quit or remove Salary Run?',
        a: 'Click the cat in the menu bar, then the power button at the bottom right of the window. To remove the app, turn off launching at login first, quit Salary Run, then move it from Applications to the Trash. Your pay and settings may stay on your Mac in <code>~/Library/Containers/com.withdeveloper.SalaryRun/</code>: to remove them too, delete that folder (in Finder, choose Go › Go to Folder… and paste the path).',
      },
    ],
    privacy: 'The pay you enter never leaves your Mac. Salary Run collects no data and does not connect to the internet.',
  },
  privacy: {
    title: 'Salary Run Privacy Policy',
    description:
      'The pay you enter never leaves your Mac. Salary Run, a Mac menu bar app, collects and sends no personal data and has no network code. Your pay and work hours are saved only on your Mac.',
    heading: 'Salary Run Privacy Policy',
  },
  os: 'macOS 13.0 or later',
  featureList: [
    'Today’s earnings in the menu bar, updated every second',
    'Menu bar shows today’s earnings, this pay period, work progress or just the cat',
    'Monthly, daily or hourly pay, with currency, payday, work hours and workdays',
    'Night shifts that pass midnight',
    'Days until payday',
    'One button hides the amounts in the menu bar and the window',
    'A cat that works the hours you work',
    'No network access, no data collection',
  ],
};
