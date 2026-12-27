import { ROUTES, resolveSitePath } from './data';
import { getFlipPlugin, isReducedMotion, scrollToTarget } from './motion-engine';
import { getLang, routeHref, showToast } from './utils';

export function initRoutesExplorer(): void {
  const container = document.getElementById('routesExplorerContent');
  if (!container) return;

  const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-route-filter]'));
  const viewBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-route-view]'));
  const searchInput = document.getElementById('routeSearchInput') as HTMLInputElement | null;

  let activeCat = 'all';
  let activeView: 'cards' | 'table' = 'cards';

  const sparkline = (values: readonly number[]): string => {
    const pts = values
      .map((v, i) => {
        const x = (i / Math.max(1, values.length - 1)) * 96;
        const y = 26 - (v / 100) * 22;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
    return `<svg viewBox="0 0 96 28" class="route-spark" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>`;
  };

  const render = (animateFlip = false): void => {
    const Flip = getFlipPlugin();
    const state = animateFlip && !isReducedMotion()
      ? Flip.getState(container.querySelectorAll('.route-card, .routes-table tbody tr'))
      : null;

    const lang = getLang();
    const term = (searchInput?.value ?? '').trim().toLowerCase();
    const filtered = ROUTES.filter((r) => {
      const catOk = activeCat === 'all' || r.cat === activeCat;
      if (!catOk) return false;
      if (!term) return true;
      const hay = `${r.sk} ${r.en} ${r.code} ${r.highways.join(' ')} ${r.skSub}`.toLowerCase();
      return hay.includes(term);
    });

    const agreeLabel = lang === 'sk' ? 'Cena dohodou' : 'By agreement';
    const inquireLabel = lang === 'sk' ? 'Dopytovať' : 'Inquire';
    const detailLabel = lang === 'sk' ? 'Detail trasy →' : 'Details →';
    const capLabel = lang === 'sk' ? '1–8 osôb' : '1–8 pax';

    if (filtered.length === 0) {
      container.innerHTML = `<p class="routes-empty">${lang === 'sk' ? 'Žiadna trasa nezodpovedá hľadaniu.' : 'No routes match your search.'}</p>`;
      return;
    }

    if (activeView === 'cards') {
      container.innerHTML = `
        <div class="routes-card-grid">
          ${filtered
            .map((r) => {
              const title = lang === 'sk' ? r.sk : r.en;
              const sub = lang === 'sk' ? r.skSub : r.enSub;
              const time = lang === 'sk' ? r.timeLabel : r.timeLabelEn;
              return `
                <article class="route-card" data-flip-id="r-${r.key}">
                  <div class="rc-top">
                    <span class="rc-code mono">${r.code} · ${r.countryLabel}</span>
                    <span class="pill-agreement">${agreeLabel}</span>
                  </div>
                  <h3><a href="${resolveSitePath(routeHref(r))}">${title}</a></h3>
                  <p>${sub}</p>
                  <div class="rc-metrics">
                    <div><span class="rc-m-val mono">${r.km} km</span><small>${lang === 'sk' ? '1 smer' : 'one way'}</small></div>
                    <div><span class="rc-m-val mono">${time}</span><small>+${r.safetyMin} min</small></div>
                    <div class="rc-spark-wrap">${sparkline(r.profile)}</div>
                  </div>
                  <div class="rc-actions">
                    <a class="card-more" href="${resolveSitePath(routeHref(r))}">${detailLabel}</a>
                    <button type="button" class="btn btn-sm btn-ghost" data-select-route="${r.key}">${inquireLabel}</button>
                  </div>
                </article>`;
            })
            .join('')}
        </div>`;
    } else {
      container.innerHTML = `
        <div class="table-wrap">
          <table class="routes-table">
            <thead>
              <tr>
                <th>${lang === 'sk' ? 'Destinácia / Služba' : 'Destination / Service'}</th>
                <th>${lang === 'sk' ? 'Kód' : 'Code'}</th>
                <th>${lang === 'sk' ? 'Vzdialenosť' : 'Distance'}</th>
                <th>${lang === 'sk' ? 'Čas jazdy' : 'Drive time'}</th>
                <th>${lang === 'sk' ? 'Kapacita' : 'Capacity'}</th>
                <th>${lang === 'sk' ? 'Cena' : 'Pricing'}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${filtered
                .map((r) => {
                  const title = lang === 'sk' ? r.sk : r.en;
                  const sub = lang === 'sk' ? r.skSub : r.enSub;
                  const time = lang === 'sk' ? r.timeLabel : r.timeLabelEn;
                  return `
                    <tr data-flip-id="r-${r.key}">
                      <td>
                        <a class="route-link" href="${resolveSitePath(routeHref(r))}"><strong>${title}</strong></a>
                        <span class="route-sub">${sub}</span>
                      </td>
                      <td class="mono">${r.code}</td>
                      <td class="mono">${r.km} km</td>
                      <td class="mono">${time}</td>
                      <td class="mono">${capLabel}</td>
                      <td><span class="pill-agreement">${agreeLabel}</span></td>
                      <td style="text-align:right">
                        <button type="button" class="btn btn-sm btn-ghost" data-select-route="${r.key}">${inquireLabel}</button>
                      </td>
                    </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>`;
    }

    container.querySelectorAll<HTMLButtonElement>('[data-select-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const r = ROUTES.find((item) => item.key === btn.dataset['selectRoute']);
        if (!r) return;
        const fTo = document.getElementById('fTo') as HTMLInputElement | null;
        const fKind = document.getElementById('fServiceKind') as HTMLSelectElement | null;
        if (fTo) fTo.value = lang === 'sk' ? r.sk : r.en;
        if (fKind) {
          fKind.value = r.cat === 'event' ? 'wedding_event' : r.cat === 'airport' ? 'airport' : 'tatras_trip';
          fKind.dispatchEvent(new Event('change'));
        }
        scrollToTarget('#rezervacia');
        showToast(lang === 'sk' ? `Vybratá trasa: ${r.sk}` : `Selected route: ${r.en}`);
      });
    });

    if (state) {
      Flip.from(state, {
        duration: 0.42,
        ease: 'power2.out',
        absolute: false,
        fade: true,
      });
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset['routeFilter'] ?? 'all';
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render(true);
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeView = btn.dataset['routeView'] === 'table' ? 'table' : 'cards';
      viewBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render(true);
    });
  });

  searchInput?.addEventListener('input', () => render(false));
  new MutationObserver(() => render(false)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render(false);
}
