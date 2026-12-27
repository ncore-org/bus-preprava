import { getLang } from './utils';

export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'staria_theme';

function readStoredTheme(): ThemeMode {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function getTheme(): ThemeMode {
  return document.documentElement.dataset['theme'] === 'light' ? 'light' : 'dark';
}

function syncThemeUi(mode: ThemeMode): void {
  document.documentElement.dataset['theme'] = mode;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) {
    meta.content = mode === 'dark' ? '#07090e' : '#f4f1ea';
  }
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  const lang = getLang();
  buttons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(mode === 'light'));
    btn.setAttribute(
      'aria-label',
      mode === 'dark'
        ? (lang === 'sk' ? 'Prepnúť na svetlý režim' : 'Switch to light theme')
        : (lang === 'sk' ? 'Prepnúť na tmavý režim' : 'Switch to dark theme')
    );
    const label = btn.querySelector('.theme-label');
    if (label) {
      label.textContent = mode === 'dark'
        ? (lang === 'sk' ? 'Svetlý' : 'Light')
        : (lang === 'sk' ? 'Tmavý' : 'Dark');
    }
  });
}

export function applyTheme(mode: ThemeMode, withTransition = false): void {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* storage may be unavailable */
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const docWithVt = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };
  if (withTransition && !reduce && typeof docWithVt.startViewTransition === 'function') {
    docWithVt.startViewTransition(() => syncThemeUi(mode));
    return;
  }
  syncThemeUi(mode);
}

export function toggleTheme(): ThemeMode {
  const next: ThemeMode = getTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next, true);
  return next;
}

export function initTheme(): void {
  syncThemeUi(readStoredTheme());
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleTheme();
    });
  });
}
