import { applyContactConfig, initBookingPass } from './booking-pass';
import { initCabinLab } from './cabin-lab';
import { initCommandPalette } from './command-palette';
import { initHeroShowcase } from './hero-showcase';
import { applyI18nDictionary } from './i18n';
import { initMapRadar } from './map-radar';
import { initMotionEngine } from './motion-engine';
import { initPlannerEngine } from './planner-engine';
import { initRoutesExplorer } from './routes-explorer';
import { initTheme } from './theme';
import { getLang, showToast } from './utils';

function setupNavigationAndDropdowns(): void {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    const closeMenu = (restoreFocus = false): void => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', getLang() === 'sk' ? 'Otvoriť menu' : 'Open menu');
      if (restoreFocus) menuToggle.focus();
    };
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', getLang() === 'sk'
        ? (open ? 'Zavrieť menu' : 'Otvoriť menu')
        : (open ? 'Close menu' : 'Open menu'));
    });
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => closeMenu()));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu(true);
    });
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !navLinks.contains(e.target as Node) && !menuToggle.contains(e.target as Node)) {
        closeMenu();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1060) closeMenu();
    }, { passive: true });
  }

  document.querySelectorAll<HTMLButtonElement>('.nav-dd-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const parent = btn.parentElement;
      if (!parent) return;
      const open = !parent.classList.contains('open');
      document.querySelectorAll('.nav-dd.open').forEach((d) => {
        if (d !== parent) {
          d.classList.remove('open');
          d.querySelector('.nav-dd-btn')?.setAttribute('aria-expanded', 'false');
        }
      });
      parent.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-dd.open').forEach((d) => {
      d.classList.remove('open');
      d.querySelector('.nav-dd-btn')?.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupBlogFilterAndShare(): void {
  const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-blog-filter]'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-blog-card]'));
  if (chips.length && cards.length) {
    const input = document.getElementById('blogSearch') as HTMLInputElement | null;
    const empty = document.querySelector<HTMLElement>('.blog-empty');
    const countEl = document.getElementById('blogResultCount');
    let active = 'all';

    const apply = (): void => {
      const term = (input?.value ?? '').trim().toLowerCase();
      let shown = 0;
      cards.forEach((c) => {
        const ok = (active === 'all' || c.dataset['category'] === active) && (!term || (c.textContent ?? '').toLowerCase().includes(term));
        c.classList.toggle('is-hidden', !ok);
        if (ok) shown += 1;
      });
      if (empty) empty.style.display = shown ? 'none' : 'block';
      if (countEl) {
        if (getLang() === 'sk') {
          const d = shown % 10;
          const d2 = shown % 100;
          const noun = shown === 1 ? 'článok' : d >= 2 && d <= 4 && (d2 < 12 || d2 > 14) ? 'články' : 'článkov';
          countEl.textContent = `${shown} ${noun}`;
        } else {
          countEl.textContent = `${shown} ${shown === 1 ? 'article' : 'articles'}`;
        }
      }
    };

    chips.forEach((btn) => {
      btn.addEventListener('click', () => {
        chips.forEach((c) => {
          c.classList.remove('active');
          c.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        active = btn.dataset['blogFilter'] ?? 'all';
        apply();
      });
    });
    input?.addEventListener('input', apply);
    apply();
  }

  document.querySelectorAll<HTMLButtonElement>('[data-share]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = { title: document.title, url: window.location.href };
      if (btn.dataset['share'] === 'native' && typeof navigator.share === 'function') {
        navigator.share(data).catch(() => {});
        return;
      }
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(data.url).then(() => {
          showToast(getLang() === 'sk' ? 'Odkaz skopírovaný do schránky.' : 'Link copied to clipboard.');
        }).catch(() => {});
      }
    });
  });
}

function setupLanguageSwitcher(): void {
  let initial: 'sk' | 'en' = 'sk';
  try {
    initial = localStorage.getItem('staria_lang') === 'en' ? 'en' : 'sk';
  } catch {
    initial = 'sk';
  }

  const toggleBtn = document.getElementById('langToggle');
  const apply = (lang: 'sk' | 'en'): void => {
    try {
      localStorage.setItem('staria_lang', lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang;
    applyI18nDictionary(lang);
    applyContactConfig();
    if (toggleBtn) toggleBtn.textContent = lang === 'sk' ? 'EN' : 'SK';
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      apply(getLang() === 'sk' ? 'en' : 'sk');
    });
  }
  apply(initial);
}

function setupServicePrefillLinks(): void {
  document.querySelectorAll<HTMLButtonElement>('.js-prefill-service').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset['kind'] ?? 'wedding_event';
      const to = btn.dataset['to'] ?? '';
      const fKind = document.getElementById('fServiceKind') as HTMLSelectElement | null;
      const fTo = document.getElementById('fTo') as HTMLInputElement | null;
      if (kind === 'wedding_event' && document.getElementById('plannerEngine')) {
        const wedTab = document.querySelector<HTMLButtonElement>('[data-planner-tab="wedding"]');
        wedTab?.click();
        document.getElementById('planovac')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (fKind) {
        fKind.value = kind;
        fKind.dispatchEvent(new Event('change'));
      }
      if (fTo && to) fTo.value = to;
      document.getElementById('rezervacia')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function setupYearAndMarquee(): void {
  const yearEl = document.getElementById('yearSpan');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Duplicate marquee track once for seamless infinite loop
  const track = document.getElementById('corridorTickerTrack');
  if (track && !track.dataset['cloned']) {
    track.dataset['cloned'] = '1';
    const clone = track.innerHTML;
    track.innerHTML += clone;
  }
}

function boot(): void {
  initTheme();
  setupNavigationAndDropdowns();
  setupLanguageSwitcher();
  setupYearAndMarquee();
  initMotionEngine();
  initHeroShowcase();
  initMapRadar(document.getElementById('mainRadarDeck'), null);

  const singleRadar = document.getElementById('routePageRadar');
  if (singleRadar) {
    initMapRadar(singleRadar, singleRadar.dataset['route'] ?? null);
  }

  initCabinLab();
  initRoutesExplorer();
  initPlannerEngine();
  initBookingPass();
  initCommandPalette();
  setupServicePrefillLinks();
  setupBlogFilterAndShare();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
