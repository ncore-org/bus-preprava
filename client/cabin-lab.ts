import gsap from 'gsap';
import { resolveSitePath } from './data';
import { isReducedMotion, scrollToTarget } from './motion-engine';
import { getLang, showToast } from './utils';

type SeatState = 'passenger' | 'child_seat' | 'empty';
type PresetKey = 'full' | 'ski' | 'vip' | 'family';

interface SeatSlot {
  readonly id: string;
  readonly row: number;
  readonly col: number;
}

const PASSENGER_SLOTS: readonly SeatSlot[] = [
  { id: 'P1', row: 0, col: 1 },
  { id: 'P2', row: 0, col: 2 },
  { id: 'P3', row: 1, col: 0 },
  { id: 'P4', row: 1, col: 1 },
  { id: 'P5', row: 1, col: 2 },
  { id: 'P6', row: 2, col: 0 },
  { id: 'P7', row: 2, col: 1 },
  { id: 'P8', row: 2, col: 2 },
];

const PRESETS: Readonly<Record<PresetKey, {
  readonly seats: readonly SeatState[];
  readonly bags: number;
  readonly skis: boolean;
  readonly stroller: boolean;
}>> = {
  full: {
    seats: ['passenger', 'passenger', 'passenger', 'passenger', 'passenger', 'passenger', 'passenger', 'passenger'],
    bags: 6,
    skis: false,
    stroller: false,
  },
  ski: {
    seats: ['empty', 'passenger', 'passenger', 'passenger', 'passenger', 'passenger', 'passenger', 'empty'],
    bags: 5,
    skis: true,
    stroller: false,
  },
  vip: {
    seats: ['empty', 'empty', 'passenger', 'empty', 'passenger', 'passenger', 'empty', 'passenger'],
    bags: 3,
    skis: false,
    stroller: false,
  },
  family: {
    seats: ['empty', 'passenger', 'child_seat', 'passenger', 'child_seat', 'passenger', 'passenger', 'empty'],
    bags: 4,
    skis: false,
    stroller: true,
  },
};

export function initCabinLab(): void {
  const root = document.getElementById('cabinLab');
  if (!root) return;

  const seatsGroup = root.querySelector<SVGGElement>('#cabinSeatsGroup');
  const cargoGroup = root.querySelector<SVGGElement>('#cabinCargoGroup');
  const presetBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-cabin-preset]'));
  const bagsMinus = root.querySelector<HTMLButtonElement>('[data-bags-dec]');
  const bagsPlus = root.querySelector<HTMLButtonElement>('[data-bags-inc]');
  const bagsValEl = root.querySelector<HTMLElement>('[data-bags-val]');
  const skisBtn = root.querySelector<HTMLButtonElement>('[data-cargo-skis]');
  const strollerBtn = root.querySelector<HTMLButtonElement>('[data-cargo-stroller]');
  const statPax = root.querySelector<HTMLElement>('[data-stat-pax]');
  const statChild = root.querySelector<HTMLElement>('[data-stat-child]');
  const statCargo = root.querySelector<HTMLElement>('[data-stat-cargo]');
  const adviceEl = root.querySelector<HTMLElement>('[data-cabin-advice]');
  const applyBtn = root.querySelector<HTMLButtonElement>('[data-cabin-apply]');

  let seatStates: SeatState[] = [...PRESETS.full.seats];
  let bags = PRESETS.full.bags;
  let skis = PRESETS.full.skis;
  let stroller = PRESETS.full.stroller;

  const renderCargoSvg = (): void => {
    if (!cargoGroup) return;
    const lang = getLang();
    const icons: string[] = [];
    const maxVisible = Math.min(8, bags);
    for (let i = 0; i < maxVisible; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const bx = 76 + col * 34;
      const by = 374 + row * 24;
      icons.push(`<rect x="${bx}" y="${by}" width="26" height="18" rx="4" class="cargo-bag" />`);
    }
    if (skis) {
      icons.push(
        `<rect x="224" y="376" width="84" height="12" rx="6" class="cargo-ski" />` +
        `<text x="266" y="385" text-anchor="middle" class="cargo-mini-label">${lang === 'sk' ? 'LYŽE' : 'SKIS'}</text>`
      );
    }
    if (stroller) {
      icons.push(
        `<rect x="224" y="396" width="84" height="18" rx="5" class="cargo-stroller" />` +
        `<text x="266" y="408" text-anchor="middle" class="cargo-mini-label">${lang === 'sk' ? 'KOČÍK' : 'STROLLER'}</text>`
      );
    }
    if (icons.length === 0) {
      icons.push(
        `<text x="200" y="400" text-anchor="middle" class="cargo-empty-label">${lang === 'sk' ? 'Voľný batožinový priestor' : 'Open luggage space'}</text>`
      );
    }
    cargoGroup.innerHTML = icons.join('');
  };

  const render = (animate = false): void => {
    if (!seatsGroup) return;
    const lang = getLang();
    const colX = [66, 160, 254];
    const rowY = [132, 210, 288];

    const driverMarkup = `
      <g class="seat-driver">
        <rect x="${colX[0]}" y="${rowY[0]}" width="78" height="60" rx="13" />
        <rect x="${colX[0]! + 16}" y="${rowY[0]! + 7}" width="46" height="9" rx="4" class="seat-headrest" />
        <text x="${colX[0]! + 39}" y="${rowY[0]! + 40}" text-anchor="middle" class="seat-label">${lang === 'sk' ? 'VODIČ' : 'DRIVER'}</text>
      </g>`;

    const seatMarkup = PASSENGER_SLOTS.map((slot, idx) => {
      const state = seatStates[idx] ?? 'passenger';
      const x = colX[slot.col] ?? 66;
      const y = rowY[slot.row] ?? 132;
      const text =
        state === 'child_seat'
          ? (lang === 'sk' ? 'DETSKÁ' : 'CHILD')
          : state === 'empty'
            ? (lang === 'sk' ? 'VOĽNÉ' : 'SPACE')
            : slot.id;
      const subLabel =
        state === 'child_seat'
          ? (lang === 'sk' ? 'na potvrdenie' : 'to confirm')
          : state === 'empty'
            ? (lang === 'sk' ? 'pre batožinu' : 'extra room')
            : (lang === 'sk' ? 'cestujúci' : 'passenger');

      return `
        <g class="seat-slot seat-${state}" data-seat-idx="${idx}" role="button" tabindex="0" aria-label="${slot.id}: ${text}">
          <rect x="${x}" y="${y}" width="78" height="60" rx="13" class="seat-body" />
          <rect x="${x + 16}" y="${y + 7}" width="46" height="9" rx="4" class="seat-headrest" />
          <text x="${x + 39}" y="${y + 34}" text-anchor="middle" class="seat-label">${text}</text>
          <text x="${x + 39}" y="${y + 49}" text-anchor="middle" class="seat-sub">${subLabel}</text>
        </g>`;
    }).join('');

    seatsGroup.innerHTML = driverMarkup + seatMarkup;
    renderCargoSvg();

    seatsGroup.querySelectorAll<SVGGElement>('[data-seat-idx]').forEach((el) => {
      const cycle = (): void => {
        const idx = Number(el.dataset['seatIdx'] ?? '0');
        const cur = seatStates[idx] ?? 'passenger';
        const next: SeatState = cur === 'passenger' ? 'child_seat' : cur === 'child_seat' ? 'empty' : 'passenger';
        seatStates[idx] = next;
        presetBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        render(false);
        const updated = seatsGroup.querySelector<SVGGElement>(`[data-seat-idx="${idx}"]`);
        if (updated && !isReducedMotion()) {
          gsap.fromTo(updated, { scale: 0.88, transformOrigin: 'center center' }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
        }
      };
      el.addEventListener('click', cycle);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cycle();
        }
      });
    });

    if (animate && !isReducedMotion()) {
      gsap.fromTo(
        seatsGroup.querySelectorAll('.seat-slot'),
        { y: 10, opacity: 0.4 },
        { y: 0, opacity: 1, duration: 0.36, stagger: 0.035, ease: 'power2.out' }
      );
    }

    const totalAdults = seatStates.filter((s) => s === 'passenger').length;
    const childSeats = seatStates.filter((s) => s === 'child_seat').length;
    const totalPax = totalAdults + childSeats;

    if (bagsValEl) bagsValEl.textContent = String(bags);
    if (skisBtn) {
      skisBtn.classList.toggle('active', skis);
      skisBtn.setAttribute('aria-pressed', String(skis));
    }
    if (strollerBtn) {
      strollerBtn.classList.toggle('active', stroller);
      strollerBtn.setAttribute('aria-pressed', String(stroller));
    }
    if (statPax) statPax.textContent = `${totalPax} / 8`;
    if (statChild) statChild.textContent = String(childSeats);
    if (statCargo) {
      const extras = [skis ? (lang === 'sk' ? 'lyže' : 'skis') : '', stroller ? (lang === 'sk' ? 'kočík' : 'stroller') : '']
        .filter(Boolean)
        .join(', ');
      statCargo.textContent = extras ? `${bags} + ${extras}` : `${bags} ${lang === 'sk' ? 'ks' : 'pcs'}`;
    }

    if (adviceEl) {
      const tight = (totalPax >= 7 && (bags >= 6 || skis || stroller)) || (totalPax >= 6 && skis && stroller);
      adviceEl.classList.toggle('is-warn', tight);
      if (totalPax === 0) {
        adviceEl.textContent = lang === 'sk'
          ? 'Vyberte aspoň jedno miesto pre cestujúceho kliknutím do pôdorysu.'
          : 'Click any passenger seat on the diagram to assign travellers.';
      } else if (tight) {
        adviceEl.textContent = lang === 'sk'
          ? 'Tesnejšia zostava: uveďte prosím rozmery kufrov, lyží alebo kočíka v dopyte, aby sme overili optimálne uloženie.'
          : 'Tighter setup: please share suitcase, ski, or stroller dimensions in your inquiry so we can confirm the fit.';
      } else {
        adviceEl.textContent = lang === 'sk'
          ? 'Orientačná zostava vyzerá vyvážene. Konečný priestor na batožinu závisí od presných rozmerov kufrov. Strecha je pevná bez panorámy a LED.'
          : 'This preview looks balanced. Final cargo room depends on exact bag dimensions. Classic solid roof without panorama or ambient LEDs.';
      }
    }
  };

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset['cabinPreset'] as PresetKey | undefined;
      if (!key) return;
      const preset = PRESETS[key];
      seatStates = [...preset.seats];
      bags = preset.bags;
      skis = preset.skis;
      stroller = preset.stroller;
      presetBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      render(true);
    });
  });

  bagsMinus?.addEventListener('click', () => {
    bags = Math.max(0, bags - 1);
    render(false);
  });
  bagsPlus?.addEventListener('click', () => {
    bags = Math.min(8, bags + 1);
    render(false);
  });
  skisBtn?.addEventListener('click', () => {
    skis = !skis;
    render(false);
  });
  strollerBtn?.addEventListener('click', () => {
    stroller = !stroller;
    render(false);
  });

  applyBtn?.addEventListener('click', () => {
    const totalPax = Math.max(1, seatStates.filter((s) => s !== 'empty').length);
    const childSeats = seatStates.filter((s) => s === 'child_seat').length;
    const lang = getLang();
    const noteParts: string[] = [];
    if (skis) noteParts.push(lang === 'sk' ? 'lyže / snowboardy' : 'skis / snowboards');
    if (stroller) noteParts.push(lang === 'sk' ? 'detský kočík' : 'stroller');
    if (childSeats > 0) noteParts.push(lang === 'sk' ? `${childSeats}× detská sedačka na potvrdenie` : `${childSeats}x child seat to confirm`);
    const noteText = noteParts.length
      ? `${lang === 'sk' ? 'Zostava z konfigurátora' : 'Cabin setup'}: ${noteParts.join(', ')}`
      : '';

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
      const paxSel = document.getElementById('fPax') as HTMLSelectElement | null;
      const bagSel = document.getElementById('fBags') as HTMLSelectElement | null;
      const childChk = document.getElementById('fChildSeat') as HTMLInputElement | null;
      const noteEl = document.getElementById('fNote') as HTMLTextAreaElement | null;
      if (paxSel) paxSel.value = String(totalPax);
      if (bagSel) bagSel.value = String(bags);
      if (childChk) childChk.checked = childSeats > 0;
      if (noteEl && noteText) noteEl.value = noteText;
      scrollToTarget('#rezervacia');
      showToast(lang === 'sk' ? 'Zostava kabíny 8+1 bola prenesená do dopytu.' : 'Cabin 8+1 setup copied to inquiry form.');
    } else {
      const q = new URLSearchParams({
        pax: String(totalPax),
        bags: String(bags),
      });
      if (childSeats > 0) q.set('childSeat', '1');
      if (skis) q.set('skis', '1');
      if (stroller) q.set('stroller', '1');
      window.location.href = resolveSitePath(`index.html?${q.toString()}#rezervacia`);
    }
  });

  new MutationObserver(() => render(false)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render(false);
}
