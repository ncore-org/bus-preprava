import { SEARCH_INDEX, resolveSitePath, type SearchEntry } from './data';
import { pauseSmoothScroll, scrollToTarget } from './motion-engine';
import { toggleTheme } from './theme';
import { getLang } from './utils';

const KIND_LABELS = {
  sk: { tool: 'Nástroj', service: 'Služba', route: 'Trasa', blog: 'Blog' },
  en: { tool: 'Tool', service: 'Service', route: 'Route', blog: 'Blog' },
} as const;

export function initCommandPalette(): void {
  const dialog = document.getElementById('cmdPaletteDialog') as HTMLDialogElement | null;
  const input = document.getElementById('cmdInput') as HTMLInputElement | null;
  const list = document.getElementById('cmdResults');
  if (!dialog || !input || !list) return;

  let activeIndex = 0;
  let currentMatches: readonly SearchEntry[] = SEARCH_INDEX;

  const closePalette = (): void => {
    dialog.close();
    pauseSmoothScroll(false);
  };

  const execute = (item: SearchEntry): void => {
    closePalette();
    if (item.action === 'theme') {
      toggleTheme();
      return;
    }
    if (item.href.startsWith('index.html#')) {
      const hash = item.href.slice('index.html'.length);
      const localTarget = document.querySelector<HTMLElement>(hash);
      if (localTarget) {
        scrollToTarget(localTarget);
        return;
      }
    }
    window.location.href = resolveSitePath(item.href);
  };

  const render = (): void => {
    const lang = getLang();
    const term = input.value.trim().toLowerCase();
    currentMatches = SEARCH_INDEX.filter((item) => {
      if (!term) return true;
      const hay = `${item.titleSk} ${item.titleEn} ${item.metaSk} ${item.keywords}`.toLowerCase();
      return hay.includes(term);
    }).slice(0, 12);

    activeIndex = Math.min(activeIndex, Math.max(0, currentMatches.length - 1));

    if (currentMatches.length === 0) {
      list.innerHTML = `<li class="cmd-empty">${lang === 'sk' ? 'Žiadny výsledok.' : 'No matching items.'}</li>`;
      return;
    }

    list.innerHTML = currentMatches
      .map((item, idx) => {
        const title = lang === 'sk' ? item.titleSk : item.titleEn;
        const meta = lang === 'sk' ? item.metaSk : item.metaEn;
        const badge = KIND_LABELS[lang][item.kind];
        return `
          <li class="cmd-item${idx === activeIndex ? ' is-selected' : ''}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === activeIndex}">
            <span class="cmd-badge">${badge}</span>
            <span class="cmd-text">
              <strong>${title}</strong>
              <small>${meta}</small>
            </span>
            <span class="cmd-arrow mono" aria-hidden="true">↵</span>
          </li>`;
      })
      .join('');

    list.querySelectorAll<HTMLLIElement>('[data-cmd-idx]').forEach((li) => {
      li.addEventListener('click', () => {
        const item = currentMatches[Number(li.dataset['cmdIdx'] ?? '0')];
        if (item) execute(item);
      });
    });
  };

  const openPalette = (): void => {
    input.value = '';
    activeIndex = 0;
    render();
    pauseSmoothScroll(true);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    window.setTimeout(() => input.focus(), 20);
  };

  document.querySelectorAll<HTMLButtonElement>('[data-open-cmd]').forEach((btn) => {
    btn.addEventListener('click', openPalette);
  });
  document.getElementById('cmdCloseBtn')?.addEventListener('click', closePalette);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closePalette();
  });
  dialog.addEventListener('close', () => pauseSmoothScroll(false));

  input.addEventListener('input', () => {
    activeIndex = 0;
    render();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = Math.min(currentMatches.length - 1, activeIndex + 1);
      render();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = Math.max(0, activeIndex - 1);
      render();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = currentMatches[activeIndex];
      if (item) execute(item);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) closePalette();
      else openPalette();
    }
  });
}
