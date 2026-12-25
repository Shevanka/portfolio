import { bottomLine, topLine } from './edges';

const reveals = document.querySelectorAll<HTMLElement>('[data-reveal], [data-hero]');

if ('IntersectionObserver' in window) {
  // Shows blocks as they enter and hides them as they leave, in both scroll directions.
  const io = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        target.classList.toggle('is-visible', isIntersecting);
        target.classList.toggle('is-above', !isIntersecting && boundingClientRect.top < innerHeight / 2);
      }
    },
    { rootMargin: `-${topLine()}px 0px -${bottomLine()}px 0px` },
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

const nav = document.querySelector<HTMLElement>('[data-nav]');
const onScroll = () => nav?.toggleAttribute('data-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const spyLinks = new Map<string, HTMLAnchorElement>();
document.querySelectorAll<HTMLAnchorElement>('[data-spy]').forEach((a) => spyLinks.set(a.dataset.spy!, a));

const spy = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.getAttribute('aria-labelledby');
      spyLinks.forEach((link, key) => link.setAttribute('aria-current', String(key === id)));
    }
  },
  { rootMargin: '-40% 0px -55% 0px' },
);
spyLinks.forEach((_, id) => {
  const section = document.querySelector(`section[aria-labelledby="${id}"]`);
  if (section) spy.observe(section);
});

document.querySelectorAll<HTMLButtonElement>('[data-demo-play]').forEach((button) => {
  button.addEventListener('click', () => {
    const wrap = button.parentElement;
    const video = wrap?.querySelector<HTMLVideoElement>('[data-demo-video]');
    const media = wrap?.querySelector<HTMLElement>('[data-media]');
    if (!video || !media) return;
    media.hidden = true;
    button.hidden = true;
    video.hidden = false;
    video.focus();
    void video.play();
  });
});

const page = document.documentElement;
page.dataset.ready = '';
if (page.classList.contains('motion')) {
  import('./scroll')
    .then((scroll) => scroll.start())
    .catch(() => page.classList.remove('motion'));
}
