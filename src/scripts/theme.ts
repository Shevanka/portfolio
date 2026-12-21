const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const label = button?.querySelector<HTMLElement>('[data-theme-label]');

type Theme = 'light' | 'dark';

const sync = (theme: Theme) => {
  if (!button || !label) return;
  const dark = theme === 'dark';
  button.setAttribute('aria-pressed', String(dark));
  label.textContent = dark ? 'Light mode' : 'Dark mode';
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
  if (document.startViewTransition) {
    document.startViewTransition(() => apply(next));
  } else {
    apply(next);
  }
});
