/**
 * Moves every [data-gauge] as if someone were speaking. No microphone is involved: the level is
 * made up of short syllables, with a pause between sentences, and the peak mark holds as in the app.
 */
interface Gauge {
  el: HTMLElement;
  level: number;
  target: number;
  hold: number;
  heldAt: number;
  nextSyllable: number;
  sentenceEnd: number;
}

const visible = new Set<Gauge>();
const still = matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;
let last = 0;

function step(now: number) {
  const dt = Math.min(now - last, 50);
  last = now;
  for (const g of visible) {
    if (now > g.sentenceEnd + 900) g.sentenceEnd = now + 1800 + Math.random() * 1800;
    if (now > g.nextSyllable) {
      g.nextSyllable = now + 90 + Math.random() * 130;
      const speaking = now < g.sentenceEnd;
      const loud = Math.random() < 0.12;
      g.target = speaking ? (loud ? 86 + Math.random() * 7 : 46 + Math.random() * 34) : 5 + Math.random() * 5;
    }
    // Rises at once and falls slowly, like a level meter.
    const speed = g.target > g.level ? 0.03 : 0.006;
    g.level += (g.target - g.level) * (1 - Math.exp(-speed * dt));
    if (g.level >= g.hold) {
      g.hold = g.level;
      g.heldAt = now;
    } else if (now - g.heldAt > 1000) {
      g.hold = Math.max(g.level, g.hold - dt * 0.05);
    }
    g.el.style.setProperty('--level', `${g.level.toFixed(1)}%`);
    g.el.style.setProperty('--hold', `${g.hold.toFixed(1)}%`);
  }
  frame = visible.size && !still.matches ? requestAnimationFrame(step) : 0;
}

function start() {
  if (frame || !visible.size || still.matches) return;
  last = performance.now();
  frame = requestAnimationFrame(step);
}

const gauges = new Map<Element, Gauge>();
const watch = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const g = gauges.get(target)!;
    if (isIntersecting) visible.add(g);
    else visible.delete(g);
  }
  start();
});

for (const el of document.querySelectorAll<HTMLElement>('[data-gauge]')) {
  gauges.set(el, { el, level: 0, target: 0, hold: 0, heldAt: 0, nextSyllable: 0, sentenceEnd: performance.now() + 2500 });
  watch.observe(el);
}
still.addEventListener('change', start);
