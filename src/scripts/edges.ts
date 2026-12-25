export type Edge = 'below' | 'in' | 'above';

/* Content animates when it crosses two lines, in px from the top and bottom of the screen.
   The top one sits lower because the sticky nav covers that edge. global.css mirrors it in scroll-margin-top. */
const topLine = () => Math.round(Math.min(innerHeight * 0.18, 170));
const bottomLine = () => Math.round(Math.min(innerHeight * 0.12, 110));

/** Calls back whenever an element moves between below, in and above. Reads live positions, so late layout changes are safe. */
export function onEdge(elements: Iterable<Element>, callback: (el: Element, now: Edge, before?: Edge) => void) {
  const targets = [...elements];
  const states = new Map<Element, Edge>();
  let observer: IntersectionObserver | undefined;

  const observe = () => {
    observer?.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const now = isIntersecting ? 'in' : boundingClientRect.top < innerHeight / 2 ? 'above' : 'below';
          const before = states.get(target);
          if (now === before) continue;
          states.set(target, now);
          callback(target, now, before);
        }
      },
      { rootMargin: `-${topLine()}px 0px -${bottomLine()}px 0px` },
    );
    targets.forEach((el) => observer!.observe(el));
  };

  observe();
  let width = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === width) return; // a phone's address bar only changes the height
    width = innerWidth;
    observe();
  });
}
