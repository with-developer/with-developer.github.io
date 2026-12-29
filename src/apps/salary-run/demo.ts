import type { Lang } from '../../site';

/**
 * The working day in the pictures, the same as in the App Store ones: the 22nd of a month, 4:25 PM,
 * with work from 9 to 6 on weekdays and payday on the 1st, as the app is set at first. The figures
 * follow from that the way the app works them out.
 */
const hoursToday = 7 + 25 / 60;
const hoursBefore = 15 * 9;
const hoursInPeriod = 23 * 9;

const days = {
  en: { locale: 'en-US', currency: 'USD', pay: 5000, clock: '4:25 PM' },
  ko: { locale: 'ko-KR', currency: 'KRW', pay: 3000000, clock: '오후 4:25' },
} satisfies Record<Lang, object>;

/** Money as the app writes it: the earnings are rounded down to what the currency shows. */
export function money(amount: number, locale: string, currency: string, down = true) {
  const format = new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'narrowSymbol' });
  const unit = 10 ** (format.resolvedOptions().maximumFractionDigits ?? 2);
  return format.format(down ? Math.floor(amount * unit + 1e-6) / unit : amount);
}

export function demo(lang: Lang) {
  const { locale, currency, pay, clock } = days[lang];
  const hourly = pay / hoursInPeriod;
  const today = hourly * hoursToday;
  const period = hourly * (hoursBefore + hoursToday);
  return {
    clock,
    locale,
    currency,
    hourly,
    today,
    period,
    progress: hoursToday / 9,
    share: period / pay,
    text: {
      today: money(today, locale, currency),
      period: money(period, locale, currency),
      perMinute: money(hourly / 60, locale, currency, false),
      pay: money(pay, locale, currency),
      progress: `${Math.floor((hoursToday / 9) * 100 + 1e-6)}%`,
      share: `${Math.floor((period / pay) * 100)}%`,
    },
  };
}
