import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { onEdge } from './edges';

/* Device poses per layout: rx/ry are camera angles, x/y offsets in --u units. Tune these first. */
const poses = {
  desktop: {
    closed: { rx: -34, ry: 26, x: -3, y: -8 },
    open: { rx: -12, ry: -16, x: 0, y: 0 },
    second: { rx: -10, ry: 10, x: 0, y: 0 },
    aside: { rx: -10, ry: 14, x: 0, y: 1 },
    phone: { rx: -6, ry: -16, x: -25, y: 12 },
  },
  mobile: {
    closed: { rx: -38, ry: 16, x: -1, y: -18 },
    open: { rx: -12, ry: -8, x: 0, y: 0 },
    second: { rx: -10, ry: 6, x: 0, y: 0 },
    aside: { rx: -10, ry: 7, x: 2, y: 0 },
    phone: { rx: -5, ry: -14, x: -20, y: 8 },
  },
};

function smoothScroll() {
  const lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000)); // GSAP counts seconds, Lenis wants ms
  gsap.ticker.lagSmoothing(0);
}

function headings() {
  const splits = new Map<Element, Element[]>();
  document.querySelectorAll<HTMLElement>('[data-words]').forEach((el) => {
    const { words } = SplitText.create(el, { type: 'words', mask: 'words', wordsClass: 'word' });
    // Hide the words up front, so the heading never flashes before its turn.
    gsap.set(words, { yPercent: 110, autoAlpha: 0, willChange: 'transform, opacity' });
    splits.set(el, words);
  });

  // Scrolling up mirrors scrolling down: words always travel with the page, first word first going down, last word first going up.
  onEdge(splits.keys(), (el, now, before) => {
    const words = splits.get(el)!;
    if (now === 'in') {
      const from = before === 'above' ? 'end' : 'start';
      gsap.to(words, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out', stagger: { amount: 0.25, from }, overwrite: true });
    } else {
      const up = now === 'above';
      gsap.to(words, {
        yPercent: up ? -110 : 110,
        autoAlpha: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        stagger: { amount: 0.15, from: up ? 'start' : 'end' },
        overwrite: true,
      });
    }
  });
}

function story(pose: typeof poses.desktop) {
  const root = document.querySelector<HTMLElement>('[data-story]');
  if (!root) return;
  const q = gsap.utils.selector(root);
  const [laptop] = q('[data-laptop]');
  const [lid] = q('[data-lid]');
  const [phone] = q('[data-phone]');
  const [first, second] = q('[data-screen]');
  const captions = q('[data-caption]');

  // Offsets are functions so they follow --u after a resize.
  const u = () => lid.offsetWidth / 64;
  const at = (p: typeof pose.open) => ({
    rotationX: p.rx,
    rotationY: p.ry,
    x: () => p.x * u(),
    y: () => p.y * u(),
  });

  gsap.set(laptop, at(pose.closed));
  gsap.set(lid, { rotationX: -90 });
  gsap.set(second, { x: 0, xPercent: 100 });
  gsap.set(phone, { ...at(pose.phone), z: () => 44 * u(), y: () => 90 * u(), rotationY: 40 });
  gsap.set(captions, { autoAlpha: 0, y: 32 });

  const show = { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' };
  const hide = { autoAlpha: 0, y: -32, duration: 0.35, ease: 'power2.in' };

  gsap
    .timeline({
      defaults: { ease: 'power1.inOut', duration: 1.1 },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true },
    })
    // 1: the closed laptop opens on SkillMatch
    .to(laptop, at(pose.open), 0.15)
    .to(lid, { rotationX: 8 }, 0.15)
    .to(q('[data-intro]'), hide, 0.45)
    .to(captions[0], show, 0.85)
    // 2: the screen slides to the ground station
    .to(captions[0], hide, 2)
    .to(laptop, { ...at(pose.second), duration: 0.9 }, 2.1)
    .to(first, { xPercent: -25, duration: 0.8 }, 2.1)
    .to(second, { xPercent: 0, duration: 0.8 }, 2.1)
    .to(captions[1], show, 2.5)
    // 3: the phone joins with GemVoice
    .to(captions[1], hide, 3.6)
    .to(laptop, at(pose.aside), 3.7)
    .set(phone, { autoAlpha: 1 }, 3.7)
    .to(phone, { y: () => pose.phone.y * u(), rotationY: pose.phone.ry, ease: 'power2.out' }, 3.7)
    .to(captions[2], show, 4.2)
    // pause before the page moves on
    .to({}, { duration: 0.6 });
}

export async function start() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  smoothScroll();
  // Same query as the side-by-side layout in Story.astro: desktops, and phones held sideways.
  const desktop = '(min-width: 1024px), (min-width: 640px) and (max-height: 500px) and (orientation: landscape)';
  gsap.matchMedia().add({ desktop, mobile: `not all and ${desktop.replace(', ', ', not all and ')}` }, (context) => {
    story(context.conditions?.desktop ? poses.desktop : poses.mobile);
  });

  // Word masks need the final font metrics, but a slow font must not block the page.
  await Promise.race([document.fonts.ready, new Promise((done) => setTimeout(done, 1500))]);
  headings();
  ScrollTrigger.refresh();
}
