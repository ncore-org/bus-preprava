import gsap from 'gsap';
import { MAP_ORIGIN, ROUTES, resolveSitePath, type RouteDefinition } from './data';
import { isReducedMotion, scrollToTarget } from './motion-engine';
import { getLang, routeHref } from './utils';

const AUTO_KEYS = ['krakov', 'vieden', 'budapest', 'bratislava', 'kosice', 'zakopane', 'poprad', 'strbske'] as const;

function buildBaseSvgMarkup(routes: readonly RouteDefinition[], singleKey: string | null): string {
  const ghostPaths = routes
    .filter((r) => r.key !== 'svadba')
    .map(
      (r) =>
        `<path class="radar-track${singleKey && singleKey !== r.key ? ' is-dim' : ''}" d="${r.pathD}" data-track="${r.key}" />`
    )
    .join('');

  const nodes = routes
    .filter((r) => r.key !== 'svadba')
    .map((r) => {
      const labelDx =
        r.key === 'vieden' || r.key === 'bratislava' || r.key === 'strbske' || r.key === 'tatry' || r.key === 'poprad'
          ? -14
          : 14;
      const anchor = labelDx < 0 ? 'end' : 'start';
      const labelDy = r.key === 'krakov' ? 4 : r.key === 'poprad' ? 14 : r.key === 'tatry' ? -10 : 4;
      const disabled = singleKey !== null && singleKey !== r.key;
      return `
        <g class="radar-node${disabled ? ' is-dim' : ''}" data-map-node="${r.key}" role="button" tabindex="${disabled ? -1 : 0}" aria-label="${r.sk}">
          <circle class="node-pulse" cx="${r.mapX}" cy="${r.mapY}" r="14" />
          <circle class="node-hit" cx="${r.mapX}" cy="${r.mapY}" r="20" fill="transparent" />
          <circle class="node-dot" cx="${r.mapX}" cy="${r.mapY}" r="5.5" />
          <text class="node-label" x="${r.mapX + labelDx}" y="${r.mapY + labelDy}" text-anchor="${anchor}">${r.shortSk} <tspan class="node-code">${r.code}</tspan></text>
        </g>`;
    })
    .join('');

  return `
    <svg viewBox="0 0 880 460" class="radar-svg" role="img" aria-label="Interaktívna mapa trás z Kežmarku do strednej Európy">
      <defs>
        <linearGradient id="radarGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--accent-strong)" />
          <stop offset="100%" stop-color="var(--accent)" />
        </linearGradient>
        <radialGradient id="originGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.34" />
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
        </radialGradient>
        <filter id="shuttleGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <!-- Cartographic grid & country silhouettes -->
      <g class="radar-grid" aria-hidden="true">
        <path d="M0 92H880M0 184H880M0 276H880M0 368H880" />
        <path d="M176 0V460M352 0V460M528 0V460M704 0V460" />
      </g>

      <!-- Stylized Central European Country Regions -->
      <g class="radar-regions" aria-hidden="true">
        <path class="region-poly" d="M220 270 L320 220 L480 180 L610 175 L760 220 L785 280 L670 315 L520 325 L360 320 L235 340 Z" />
        <path class="region-border" d="M60 155 C230 165 370 150 470 135 C565 120 695 160 850 180" />
        <path class="region-border" d="M70 310 C180 340 280 360 400 345 C520 330 650 325 840 315" />
        <path class="region-border" d="M185 255 C195 305 180 365 130 435" />
        <circle class="topo-ring" cx="${MAP_ORIGIN.x - 42}" cy="${MAP_ORIGIN.y - 16}" r="54" />
        <circle class="topo-ring" cx="${MAP_ORIGIN.x - 42}" cy="${MAP_ORIGIN.y - 16}" r="96" />
        <circle class="topo-ring" cx="${MAP_ORIGIN.x}" cy="${MAP_ORIGIN.y}" r="185" />
        <circle class="topo-ring" cx="${MAP_ORIGIN.x}" cy="${MAP_ORIGIN.y}" r="295" />
        <circle cx="${MAP_ORIGIN.x}" cy="${MAP_ORIGIN.y}" r="74" fill="url(#originGlow)" />
      </g>

      <g class="radar-countries" aria-hidden="true">
        <text x="640" y="64">POĽSKO · PL</text>
        <text x="670" y="218">SLOVENSKO · SK</text>
        <text x="72" y="255">RAKÚSKO · AT</text>
        <text x="615" y="422">MAĎARSKO · HU</text>
      </g>

      ${ghostPaths}
      <path class="radar-active-path" d="" />
      ${nodes}

      <!-- Kežmarok Home Base -->
      <g class="radar-origin" aria-hidden="true">
        <circle class="origin-pulse" cx="${MAP_ORIGIN.x}" cy="${MAP_ORIGIN.y}" r="16" />
        <circle cx="${MAP_ORIGIN.x}" cy="${MAP_ORIGIN.y}" r="7.5" fill="var(--bg)" stroke="var(--accent-strong)" stroke-width="2.5" />
        <circle cx="${MAP_ORIGIN.x}" cy="${MAP_ORIGIN.y}" r="3" fill="var(--accent-strong)" />
        <text x="${MAP_ORIGIN.x + 14}" y="${MAP_ORIGIN.y + 4}" class="origin-label">KEŽMAROK · HQ</text>
      </g>

      <!-- Animated Staria Shuttle Marker -->
      <g class="radar-shuttle" transform="translate(${MAP_ORIGIN.x} ${MAP_ORIGIN.y})">
        <circle r="11" fill="var(--accent)" opacity="0.4" filter="url(#shuttleGlow)" />
        <rect x="-9" y="-5" width="18" height="10" rx="4" fill="var(--bg)" stroke="var(--accent-strong)" stroke-width="1.8" />
        <rect x="-3" y="-3" width="8" height="6" rx="1.5" fill="var(--accent)" />
      </g>
    </svg>`;
}

export function initMapRadar(rootEl: HTMLElement | null, singleRouteKey: string | null = null): void {
  if (!rootEl) return;
  const stage = rootEl.querySelector<HTMLElement>('.radar-stage');
  if (!stage) return;

  stage.innerHTML = buildBaseSvgMarkup(ROUTES, singleRouteKey);

  const activePath = stage.querySelector<SVGPathElement>('.radar-active-path');
  const shuttle = stage.querySelector<SVGGElement>('.radar-shuttle');
  const chipsWrap = rootEl.querySelector<HTMLElement>('.radar-chips');
  const titleEl = rootEl.querySelector<HTMLElement>('[data-radar-title]');
  const subEl = rootEl.querySelector<HTMLElement>('[data-radar-sub]');
  const codeEl = rootEl.querySelector<HTMLElement>('[data-radar-code]');
  const kmEl = rootEl.querySelector<HTMLElement>('[data-radar-km]');
  const driveEl = rootEl.querySelector<HTMLElement>('[data-radar-drive]');
  const bufEl = rootEl.querySelector<HTMLElement>('[data-radar-buffer]');
  const hwWrap = rootEl.querySelector<HTMLElement>('[data-radar-highways]');
  const borderEl = rootEl.querySelector<HTMLElement>('[data-radar-border]');
  const detailLink = rootEl.querySelector<HTMLAnchorElement>('[data-radar-detail]');
  const planBtn = rootEl.querySelector<HTMLButtonElement>('[data-radar-plan]');
  const autoBtn = rootEl.querySelector<HTMLButtonElement>('[data-radar-auto]');

  let currentKey = singleRouteKey ?? 'krakov';
  let autoTimer: number | undefined;
  let autoPlaying = singleRouteKey === null && !isReducedMotion();
  let driveTween: gsap.core.Tween | null = null;

  const animateKm = (targetKm: number): void => {
    if (!kmEl) return;
    if (isReducedMotion()) {
      kmEl.textContent = String(targetKm);
      return;
    }
    const obj = { val: Number(kmEl.textContent?.replace(/\D/g, '')) || 0 };
    gsap.to(obj, {
      val: targetKm,
      duration: 0.65,
      ease: 'power2.out',
      onUpdate: () => {
        if (kmEl) kmEl.textContent = String(Math.round(obj.val));
      },
    });
  };

  const placeShuttle = (path: SVGPathElement, t: number): void => {
    if (!shuttle) return;
    const len = path.getTotalLength();
    if (!len) return;
    const p1 = path.getPointAtLength(len * t);
    const p2 = path.getPointAtLength(Math.min(len, len * t + 1.5));
    const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;
    shuttle.setAttribute('transform', `translate(${p1.x.toFixed(1)} ${p1.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
  };

  const updateChips = (): void => {
    if (!chipsWrap || singleRouteKey !== null) return;
    const lang = getLang();
    chipsWrap.innerHTML = AUTO_KEYS.map((key) => {
      const r = ROUTES.find((item) => item.key === key);
      if (!r) return '';
      const active = key === currentKey;
      const name = lang === 'sk' ? r.shortSk : r.shortEn;
      return `<button type="button" class="radar-chip${active ? ' is-active' : ''}" data-radar-chip="${key}" aria-pressed="${active}"><span>${name}</span><small>${r.code}</small></button>`;
    }).join('');
    chipsWrap.querySelectorAll<HTMLButtonElement>('[data-radar-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAuto();
        const k = btn.dataset['radarChip'];
        if (k) selectRoute(k, true);
      });
    });
  };

  const selectRoute = (key: string, fromUser: boolean): void => {
    const r = ROUTES.find((item) => item.key === key);
    if (!r) return;
    currentKey = key;
    const lang = getLang();

    stage.querySelectorAll<SVGGElement>('[data-map-node]').forEach((node) => {
      const isActive = node.dataset['mapNode'] === key;
      node.classList.toggle('is-active', isActive);
    });
    updateChips();

    if (titleEl) titleEl.textContent = lang === 'sk' ? r.sk : r.en;
    if (subEl) subEl.textContent = lang === 'sk' ? r.skSub : r.enSub;
    if (codeEl) codeEl.textContent = `${r.code} · ${r.countryLabel}`;
    if (driveEl) driveEl.textContent = lang === 'sk' ? r.timeLabel : r.timeLabelEn;
    if (bufEl) bufEl.textContent = `+${r.safetyMin} min`;
    if (borderEl) borderEl.textContent = lang === 'sk' ? r.borderNoteSk : r.borderNoteEn;
    if (hwWrap) {
      hwWrap.innerHTML = r.highways.map((h) => `<span class="hw-badge">${h}</span>`).join('');
    }
    if (detailLink) {
      detailLink.href = resolveSitePath(routeHref(r));
    }
    animateKm(r.km);

    if (activePath) {
      activePath.setAttribute('d', r.pathD);
      const len = activePath.getTotalLength();
      activePath.style.strokeDasharray = String(len);

      if (driveTween) driveTween.kill();
      if (isReducedMotion()) {
        activePath.style.strokeDashoffset = '0';
        placeShuttle(activePath, 1);
      } else {
        activePath.style.strokeDashoffset = String(len);
        gsap.to(activePath, { strokeDashoffset: 0, duration: 1.05, ease: 'power3.out', overwrite: 'auto' });
        const progress = { t: 0 };
        placeShuttle(activePath, 0);
        driveTween = gsap.to(progress, {
          t: 1,
          duration: 1.25,
          ease: 'power2.inOut',
          onUpdate: () => placeShuttle(activePath, progress.t),
        });
      }
    }

    if (fromUser) {
      const planRoute = document.getElementById('planRoute') as HTMLSelectElement | null;
      const planKm = document.getElementById('planKm') as HTMLInputElement | null;
      if (planRoute && planRoute.querySelector(`option[value="${key}"]`)) {
        planRoute.value = key;
        if (planKm) planKm.value = String(r.km);
        planRoute.dispatchEvent(new Event('change'));
      }
    }
  };

  const syncAutoBtn = (): void => {
    if (!autoBtn) return;
    const lang = getLang();
    autoBtn.setAttribute('aria-pressed', String(autoPlaying));
    autoBtn.textContent = autoPlaying
      ? (lang === 'sk' ? 'Auto-prehliadka: Zap' : 'Auto-tour: On')
      : (lang === 'sk' ? 'Auto-prehliadka: Vyp' : 'Auto-tour: Off');
  };

  const startAuto = (): void => {
    if (singleRouteKey !== null || isReducedMotion()) return;
    stopAuto();
    autoPlaying = true;
    syncAutoBtn();
    autoTimer = window.setInterval(() => {
      const idx = AUTO_KEYS.indexOf(currentKey as (typeof AUTO_KEYS)[number]);
      const next = AUTO_KEYS[(idx + 1) % AUTO_KEYS.length] ?? 'krakov';
      selectRoute(next, false);
    }, 5200);
  };

  const stopAuto = (): void => {
    autoPlaying = false;
    if (autoTimer !== undefined) {
      window.clearInterval(autoTimer);
      autoTimer = undefined;
    }
    syncAutoBtn();
  };

  // Click / keyboard on SVG destination nodes
  stage.querySelectorAll<SVGGElement>('[data-map-node]').forEach((node) => {
    if (singleRouteKey !== null && node.dataset['mapNode'] !== singleRouteKey) return;
    const pick = (): void => {
      stopAuto();
      const k = node.dataset['mapNode'];
      if (k) selectRoute(k, true);
    };
    node.addEventListener('click', pick);
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pick();
      }
    });
  });

  autoBtn?.addEventListener('click', () => {
    if (autoPlaying) stopAuto();
    else startAuto();
  });

  planBtn?.addEventListener('click', () => {
    const r = ROUTES.find((item) => item.key === currentKey);
    const planEl = document.getElementById('planovac');
    if (planEl && r) {
      const pr = document.getElementById('planRoute') as HTMLSelectElement | null;
      const pk = document.getElementById('planKm') as HTMLInputElement | null;
      if (pr && pr.querySelector(`option[value="${r.key}"]`)) {
        pr.value = r.key;
        if (pk) pk.value = String(r.km);
        pr.dispatchEvent(new Event('change'));
      }
      scrollToTarget(planEl);
    } else if (r) {
      window.location.href = resolveSitePath(`planovac/?route=${r.key}`);
    }
  });

  new MutationObserver(() => {
    selectRoute(currentKey, false);
    syncAutoBtn();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  selectRoute(currentKey, false);
  if (autoPlaying) startAuto();
  else syncAutoBtn();
}
