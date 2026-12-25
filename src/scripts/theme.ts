const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');

type Theme = 'light' | 'dark';

const sync = (theme: Theme) => {
  button?.setAttribute('aria-pressed', String(theme === 'dark'));
};

const apply = (theme: Theme) => {
  root.dataset.theme = theme;
  sync(theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // storage blocked: the choice lasts for this visit only
  }
};

sync(root.dataset.theme === 'dark' ? 'dark' : 'light');

button?.addEventListener('click', () => {
  const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply(next);
    return;
  }

  // The new theme spreads from the icon as a circle that reaches the farthest corner.
  // The easing below is exactly t², so the radius grows with the square of time.
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document
    .startViewTransition(() => apply(next))
    .ready.then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 500, easing: 'cubic-bezier(0.3333, 0, 0.6667, 0.3333)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {}); // skipped (fast double click): the theme is already applied
});
