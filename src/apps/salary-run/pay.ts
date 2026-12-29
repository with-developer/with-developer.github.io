/**
 * Makes the pictures tick once a second, as the app does: the amounts grow at the example's own
 * rate, and at the top of the product page the cat goes through its work. Nothing moves for people
 * who asked for less motion, or while the picture is out of sight.
 */
import { money } from './demo';

const still = matchMedia('(prefers-reduced-motion: reduce)');
/** The cat's work in the demo, in seconds. In the app the typing goes on for minutes. */
const routine = [...Array(8).fill('working'), ...Array(3).fill('rush'), ...Array(5).fill('coffee'), ...Array(3).fill('payday')];

for (const root of document.querySelectorAll<HTMLElement>('[data-pay]')) {
  const { hourly, today, period, locale, currency } = JSON.parse(root.dataset.pay!);
  const start: Record<string, number> = { today, period };
  let seconds = 0;
  let timer = 0;

  const tick = () => {
    seconds += 1;
    for (const el of root.querySelectorAll<HTMLElement>('[data-amount]')) {
      el.textContent = money(start[el.dataset.amount!] + (hourly / 3600) * seconds, locale, currency);
    }
    if ('routine' in root.dataset) {
      for (const cat of root.querySelectorAll<HTMLElement>('[data-act]')) cat.dataset.act = routine[seconds % routine.length];
    }
  };

  let inSight = false;
  const update = () => {
    clearInterval(timer);
    if (inSight && !still.matches) timer = window.setInterval(tick, 1000);
  };
  new IntersectionObserver((entries) => {
    inSight = entries.at(-1)!.isIntersecting;
    update();
  }).observe(root);
  still.addEventListener('change', update);

  root.querySelector('[data-hide]')?.addEventListener('click', () => root.toggleAttribute('data-hides'));
}
