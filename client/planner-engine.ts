import gsap from 'gsap';
import { ROUTES, resolveSitePath } from './data';
import { isReducedMotion, scrollToTarget } from './motion-engine';
import {
  buildIcsEvent,
  calculateDeparture,
  calculateWeddingShuttle,
  downloadTextFile,
  formatDurationMinutes,
  getLang,
  showToast,
} from './utils';

export function initPlannerEngine(): void {
  const plannerRoot = document.getElementById('plannerEngine');
  if (!plannerRoot) return;

  const modeTabs = Array.from(plannerRoot.querySelectorAll<HTMLButtonElement>('[data-planner-tab]'));
  const flightPane = document.getElementById('plannerFlightPane');
  const weddingPane = document.getElementById('plannerWeddingPane');

  // Ensure default dates are initialized to tomorrow
  const pad = (n: number): string => String(n).padStart(2, '0');
  const today = new Date();
  const todayIso = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowIso = `${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(tomorrow.getDate())}`;

  const planRoute = document.getElementById('planRoute') as HTMLSelectElement | null;
  const planKm = document.getElementById('planKm') as HTMLInputElement | null;
  const planTime = document.getElementById('planTargetTime') as HTMLInputElement | null;
  const planDate = document.getElementById('planTargetDate') as HTMLInputElement | null;
  const planBuffer = document.getElementById('planBuffer') as HTMLSelectElement | null;
  const planMode = document.getElementById('planTripMode') as HTMLSelectElement | null;
  const planPax = document.getElementById('planPax') as HTMLInputElement | null;
  const planPaxVal = document.getElementById('planPaxVal');

  const pickupTimeEl = document.getElementById('planPickupTime');
  const pickupDateEl = document.getElementById('planPickupDate');
  const prevDayBadge = document.getElementById('planPrevDayBadge');
  const metaEl = document.getElementById('planMeta');
  const driveSummaryEl = document.getElementById('planDriveSummary');
  const paxSummaryEl = document.getElementById('planPaxSummary');
  const segDrive = document.getElementById('tlSegDrive');
  const segSafety = document.getElementById('tlSegSafety');
  const segCheckin = document.getElementById('tlSegCheckin');
  const tlStart = document.getElementById('tlStart');
  const tlArrive = document.getElementById('tlArrive');
  const tlTarget = document.getElementById('tlTarget');

  if (planDate) {
    planDate.min = todayIso;
    if (!planDate.value) planDate.value = tomorrowIso;
  }

  // Deep-link prefill ?route=krakov&mode=wedding
  const q = new URLSearchParams(window.location.search);
  const qRoute = q.get('route');
  if (qRoute && planRoute && planRoute.querySelector(`option[value="${qRoute}"]`)) {
    planRoute.value = qRoute;
    const match = ROUTES.find((r) => r.key === qRoute);
    if (match && planKm) planKm.value = String(match.km);
  }

  const switchTab = (mode: 'flight' | 'wedding'): void => {
    modeTabs.forEach((btn) => {
      const on = btn.dataset['plannerTab'] === mode;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    if (flightPane && weddingPane) {
      flightPane.hidden = mode !== 'flight';
      weddingPane.hidden = mode !== 'wedding';
      const target = mode === 'flight' ? flightPane : weddingPane;
      if (!isReducedMotion()) {
        gsap.fromTo(target, { y: 12, opacity: 0.35 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
      }
    }
  };

  modeTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset['plannerTab'] === 'wedding' ? 'wedding' : 'flight';
      switchTab(m);
    });
  });
  if (q.get('mode') === 'wedding') switchTab('wedding');

  const updateFlightPlanner = (): void => {
    if (!planRoute || !planTime) return;
    const lang = getLang();
    const res = calculateDeparture({
      routeKey: planRoute.value,
      kmOverride: Number(planKm?.value ?? '175'),
      targetTime: planTime.value,
      targetDate: planDate?.value || tomorrowIso,
      checkInMin: Number(planBuffer?.value ?? '120'),
    });
    const pax = Math.max(1, Math.min(8, Number(planPax?.value ?? '4')));
    if (planPaxVal) planPaxVal.textContent = String(pax);
    if (pickupTimeEl) pickupTimeEl.textContent = res.pickupHHMM;
    if (prevDayBadge) prevDayBadge.hidden = !res.prevDay;

    if (pickupDateEl) {
      pickupDateEl.dataset['date'] = res.pickupDateIso;
      pickupDateEl.textContent = res.pickupDateIso
        ? new Intl.DateTimeFormat(lang === 'sk' ? 'sk-SK' : 'en-GB', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }).format(new Date(`${res.pickupDateIso}T12:00:00`))
        : '';
    }
    if (metaEl) {
      metaEl.textContent = lang === 'sk'
        ? `Cieľový čas ${res.targetHHMM} · ${res.km} km · spolu ${formatDurationMinutes(res.totalLeadMin)} vopred`
        : `Target time ${res.targetHHMM} · ${res.km} km · ${formatDurationMinutes(res.totalLeadMin)} total lead`;
    }
    if (driveSummaryEl) {
      driveSummaryEl.textContent = `${formatDurationMinutes(res.driveMin)} + ${res.safetyMin} min + ${formatDurationMinutes(res.checkInMin)}`;
    }
    if (paxSummaryEl) {
      paxSummaryEl.textContent = lang === 'sk'
        ? `Čierny Hyundai Staria (${pax} / 8 os.)`
        : `Black Hyundai Staria (${pax} / 8 pax)`;
    }

    // Proportional timeline bar segments
    const sum = Math.max(1, res.driveMin + res.safetyMin + res.checkInMin);
    const pDrive = (res.driveMin / sum) * 100;
    const pSafety = (res.safetyMin / sum) * 100;
    const pCheckin = (res.checkInMin / sum) * 100;
    if (segDrive) segDrive.style.width = `${pDrive.toFixed(1)}%`;
    if (segSafety) segSafety.style.width = `${pSafety.toFixed(1)}%`;
    if (segCheckin) segCheckin.style.width = `${pCheckin.toFixed(1)}%`;
    if (tlStart) tlStart.textContent = res.pickupHHMM;
    if (tlArrive) tlArrive.textContent = res.arrivalHHMM;
    if (tlTarget) tlTarget.textContent = res.targetHHMM;
  };

  planRoute?.addEventListener('change', () => {
    const r = ROUTES.find((item) => item.key === planRoute.value);
    if (r && planKm) planKm.value = String(r.km);
    updateFlightPlanner();
  });
  planKm?.addEventListener('input', () => {
    const match = ROUTES.find((r) => r.km === Number(planKm.value));
    if (planRoute) planRoute.value = match ? match.key : 'custom';
    updateFlightPlanner();
  });
  [planTime, planDate, planBuffer, planMode, planPax].forEach((el) => {
    el?.addEventListener('input', updateFlightPlanner);
    el?.addEventListener('change', updateFlightPlanner);
  });

  document.getElementById('planIcsBtn')?.addEventListener('click', () => {
    const lang = getLang();
    const res = calculateDeparture({
      routeKey: planRoute?.value ?? 'krakov',
      kmOverride: Number(planKm?.value ?? '175'),
      targetTime: planTime?.value ?? '14:30',
      targetDate: planDate?.value || tomorrowIso,
      checkInMin: Number(planBuffer?.value ?? '120'),
    });
    const destName = res.route ? (lang === 'sk' ? res.route.sk : res.route.en) : `${res.km} km`;
    const ics = buildIcsEvent({
      summary: `Odchod Staria Kežmarok → ${destName}`,
      description: `Odporúčané vyzdvihnutie v Kežmarku (${res.pickupHHMM}) pre termín ${res.targetHHMM}. Vozidlo: čierny Hyundai Staria 8+1. Cena dohodou.`,
      location: `Kežmarok → ${destName}`,
      dateIso: res.pickupDateIso,
      startHHMM: res.pickupHHMM,
      durationMinutes: res.driveMin + res.safetyMin,
    });
    downloadTextFile('odchod-staria-kezmarok.ics', ics, 'text/calendar;charset=utf-8');
    showToast(lang === 'sk' ? 'Súbor do kalendára (.ics) bol stiahnutý.' : 'Calendar file (.ics) downloaded.');
  });

  document.getElementById('applyPlanBtn')?.addEventListener('click', () => {
    const lang = getLang();
    const res = calculateDeparture({
      routeKey: planRoute?.value ?? 'krakov',
      kmOverride: Number(planKm?.value ?? '175'),
      targetTime: planTime?.value ?? '14:30',
      targetDate: planDate?.value || tomorrowIso,
      checkInMin: Number(planBuffer?.value ?? '120'),
    });
    const dest = res.route ? (lang === 'sk' ? res.route.sk : res.route.en) : `${res.km} km`;
    const pax = planPax?.value ?? '4';
    const modeVal = planMode?.value ?? 'oneway';
    const modeLabel = modeVal === 'roundtrip'
      ? (lang === 'sk' ? 'Spiatočný transfer' : 'Round-trip transfer')
      : modeVal === 'standby'
        ? (lang === 'sk' ? 'S čakaním / pohotovosťou' : 'With standby waiting')
        : (lang === 'sk' ? 'Jednosmerný odvoz' : 'One-way transfer');
    const note = lang === 'sk'
      ? `${modeLabel} · odlet/začiatok ${res.targetHHMM} (odporúčaný odchod ${res.pickupHHMM}) · prosím o cenu dohodou`
      : `${modeLabel} · target ${res.targetHHMM} (recommended pickup ${res.pickupHHMM}) · quote by agreement`;

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
      const fTo = document.getElementById('fTo') as HTMLInputElement | null;
      const fPax = document.getElementById('fPax') as HTMLSelectElement | null;
      const fDate = document.getElementById('fDate') as HTMLInputElement | null;
      const fKind = document.getElementById('fServiceKind') as HTMLSelectElement | null;
      const fNote = document.getElementById('fNote') as HTMLTextAreaElement | null;
      if (fTo) fTo.value = dest;
      if (fPax) fPax.value = pax;
      if (fDate) fDate.value = `${res.pickupDateIso}T${res.pickupHHMM}`;
      if (fKind) fKind.value = res.route?.cat === 'tatry' ? 'tatras_trip' : 'airport';
      if (fNote) fNote.value = note;
      scrollToTarget('#rezervacia');
      showToast(lang === 'sk' ? 'Plán odletu bol prenesený do dopytu.' : 'Departure plan copied to inquiry.');
    } else {
      const qs = new URLSearchParams({
        route: planRoute?.value ?? 'krakov',
        pax,
        pickup: `${res.pickupDateIso}T${res.pickupHHMM}`,
        note,
      });
      window.location.href = resolveSitePath(`index.html?${qs.toString()}#rezervacia`);
    }
  });

  // -------- Mode 2: Wedding & Celebration Shuttle Calculator --------
  const wedGuests = document.getElementById('wedGuests') as HTMLInputElement | null;
  const wedGuestsVal = document.getElementById('wedGuestsVal');
  const wedRadius = document.getElementById('wedRadius') as HTMLInputElement | null;
  const wedRadiusVal = document.getElementById('wedRadiusVal');
  const wedStart = document.getElementById('wedStart') as HTMLInputElement | null;
  const wedDate = document.getElementById('wedDate') as HTMLInputElement | null;
  const wedCeremony = document.getElementById('wedCeremony') as HTMLInputElement | null;
  const wedWavesCount = document.getElementById('wedWavesCount');
  const wedCycleEl = document.getElementById('wedCycleEl');
  const wedStandbyEl = document.getElementById('wedStandbyEl');
  const wedFinishEl = document.getElementById('wedFinishEl');
  const wedTimeline = document.getElementById('wedWaveTimeline');

  if (wedDate) {
    wedDate.min = todayIso;
    if (!wedDate.value) wedDate.value = tomorrowIso;
  }

  const updateWeddingPlanner = (): void => {
    if (!wedGuests || !wedRadius || !wedStart) return;
    const lang = getLang();
    const res = calculateWeddingShuttle({
      guests: Number(wedGuests.value),
      loopKm: Number(wedRadius.value),
      startTime: wedStart.value,
      includeCeremony: Boolean(wedCeremony?.checked),
    });
    if (wedGuestsVal) wedGuestsVal.textContent = String(res.guestCount);
    if (wedRadiusVal) wedRadiusVal.textContent = `${res.loopKm} km`;
    if (wedWavesCount) {
      wedWavesCount.textContent = lang === 'sk'
        ? `${res.totalWaves} ${res.totalWaves === 1 ? 'jazda' : res.totalWaves <= 4 ? 'jazdy' : 'jázd'}`
        : `${res.totalWaves} ${res.totalWaves === 1 ? 'wave' : 'waves'}`;
    }
    if (wedCycleEl) wedCycleEl.textContent = `~${res.cycleMinutes} min`;
    if (wedStandbyEl) wedStandbyEl.textContent = `${res.recommendedStandbyHours} h`;
    if (wedFinishEl) wedFinishEl.textContent = res.finishHHMM;

    if (wedTimeline) {
      wedTimeline.innerHTML = res.waves
        .map((w) => {
          const label = lang === 'sk' ? w.labelSk : w.labelEn;
          const paxTxt = lang === 'sk'
            ? `${w.passengersInWave} ${w.passengersInWave === 1 ? 'hosť' : w.passengersInWave <= 4 ? 'hostia' : 'hostí'}`
            : `${w.passengersInWave} guests`;
          return `
            <li class="wave-item">
              <span class="wave-time mono">${w.departureHHMM}</span>
              <div>
                <strong>${label}</strong>
                <small>${paxTxt} · Hyundai Staria 8+1</small>
              </div>
              <span class="wave-badge mono">0${w.waveNumber}</span>
            </li>`;
        })
        .join('');
    }
  };

  [wedGuests, wedRadius, wedStart, wedDate, wedCeremony].forEach((el) => {
    el?.addEventListener('input', updateWeddingPlanner);
    el?.addEventListener('change', updateWeddingPlanner);
  });

  document.getElementById('applyWeddingBtn')?.addEventListener('click', () => {
    const lang = getLang();
    const res = calculateWeddingShuttle({
      guests: Number(wedGuests?.value ?? '24'),
      loopKm: Number(wedRadius?.value ?? '18'),
      startTime: wedStart?.value ?? '22:30',
      includeCeremony: Boolean(wedCeremony?.checked),
    });
    const dateVal = wedDate?.value || tomorrowIso;
    const waveSummary = res.waves.map((w) => `${w.departureHHMM} (${w.passengersInWave} os.)`).join(', ');
    const note = lang === 'sk'
      ? `Svadobný / oslavový rozvoz: ${res.guestCount} hostí, okruh ${res.loopKm} km, ${res.totalWaves} vlny (${waveSummary}), pohotovosť cca ${res.recommendedStandbyHours} h${wedCeremony?.checked ? ' vrátane obradu' : ''}. Prosím o cenu dohodou.`
      : `Wedding shuttle: ${res.guestCount} guests, ${res.loopKm} km loop, ${res.totalWaves} waves (${waveSummary}), ~${res.recommendedStandbyHours} h standby${wedCeremony?.checked ? ' incl. ceremony' : ''}. Price by agreement.`;

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
      const fKind = document.getElementById('fServiceKind') as HTMLSelectElement | null;
      const fTo = document.getElementById('fTo') as HTMLInputElement | null;
      const fPax = document.getElementById('fPax') as HTMLSelectElement | null;
      const fDate = document.getElementById('fDate') as HTMLInputElement | null;
      const fNote = document.getElementById('fNote') as HTMLTextAreaElement | null;
      if (fKind) fKind.value = 'wedding_event';
      if (fTo) fTo.value = lang === 'sk' ? 'Svadobný rozvoz hostí — Kežmarok a okolie' : 'Wedding guest shuttle — Kežmarok area';
      if (fPax) fPax.value = String(Math.min(8, res.guestCount));
      if (fDate) fDate.value = `${dateVal}T${wedStart?.value || '22:30'}`;
      if (fNote) fNote.value = note;
      fKind?.dispatchEvent(new Event('change'));
      scrollToTarget('#rezervacia');
      showToast(lang === 'sk' ? 'Harmonogram rozvozu bol prenesený do dopytu.' : 'Shuttle schedule copied to inquiry.');
    } else {
      const qs = new URLSearchParams({
        kind: 'wedding_event',
        pax: String(Math.min(8, res.guestCount)),
        pickup: `${dateVal}T${wedStart?.value || '22:30'}`,
        note,
      });
      window.location.href = resolveSitePath(`index.html?${qs.toString()}#rezervacia`);
    }
  });

  new MutationObserver(() => {
    updateFlightPlanner();
    updateWeddingPlanner();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  updateFlightPlanner();
  updateWeddingPlanner();
}
