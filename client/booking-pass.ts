import { ROUTES, SITE_CONFIG } from './data';
import {
  buildIcsEvent,
  downloadTextFile,
  getLang,
  isEmailConfigured,
  isPhoneConfigured,
  showToast,
} from './utils';

export function applyContactConfig(): void {
  const phoneOk = isPhoneConfigured();
  const mailOk = isEmailConfigured();
  const lang = getLang();

  const phoneEl = document.getElementById('contactPhone');
  const emailEl = document.getElementById('contactEmail');
  const phoneCard = document.getElementById('cardPhoneLink') as HTMLAnchorElement | null;
  const emailCard = document.getElementById('cardEmailLink') as HTMLAnchorElement | null;
  const unavailable = document.getElementById('contactUnavailable');
  const panel = document.getElementById('contactPanel');

  if (phoneEl) phoneEl.textContent = phoneOk ? SITE_CONFIG.phoneDisplay : (lang === 'sk' ? 'Telefón bude doplnený' : 'Phone will be added');
  if (emailEl) emailEl.textContent = mailOk ? SITE_CONFIG.email : (lang === 'sk' ? 'E-mail bude doplnený' : 'Email will be added');
  if (phoneCard) {
    if (phoneOk) phoneCard.href = `tel:+${SITE_CONFIG.phoneRaw}`;
    else { phoneCard.removeAttribute('href'); phoneCard.hidden = true; }
  }
  if (emailCard) {
    if (mailOk) emailCard.href = `mailto:${SITE_CONFIG.email}`;
    else { emailCard.removeAttribute('href'); emailCard.hidden = true; }
  }
  if (unavailable) unavailable.hidden = phoneOk || mailOk;
  if (panel) panel.hidden = !phoneOk && !mailOk;
}

export function initBookingPass(): void {
  const form = document.getElementById('bookingForm') as HTMLFormElement | null;
  if (!form) return;

  const fName = document.getElementById('fName') as HTMLInputElement;
  const fPhone = document.getElementById('fPhone') as HTMLInputElement;
  const fFrom = document.getElementById('fFrom') as HTMLInputElement;
  const fTo = document.getElementById('fTo') as HTMLInputElement;
  const fDate = document.getElementById('fDate') as HTMLInputElement;
  const fPax = document.getElementById('fPax') as HTMLSelectElement;
  const fBags = document.getElementById('fBags') as HTMLSelectElement;
  const fKind = document.getElementById('fServiceKind') as HTMLSelectElement;
  const fExtra = document.getElementById('fFlight') as HTMLInputElement;
  const extraLabel = document.getElementById('dynamicExtraLabel');
  const fChildSeat = document.getElementById('fChildSeat') as HTMLInputElement;
  const fNote = document.getElementById('fNote') as HTMLTextAreaElement;
  const output = document.getElementById('bookingOutput');

  // Set default date to tomorrow 09:00
  const pad = (n: number): string => String(n).padStart(2, '0');
  const today = new Date();
  const todayIso = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  fDate.min = `${todayIso}T00:00`;
  if (!fDate.value) {
    const tom = new Date(today);
    tom.setDate(tom.getDate() + 1);
    fDate.value = `${tom.getFullYear()}-${pad(tom.getMonth() + 1)}-${pad(tom.getDate())}T09:00`;
  }

  const updateDynamicExtra = (): void => {
    if (!extraLabel || !fExtra) return;
    const lang = getLang();
    const k = fKind.value;
    if (k === 'airport') {
      extraLabel.textContent = lang === 'sk' ? 'Číslo letu (nepovinné)' : 'Flight number (optional)';
      fExtra.placeholder = 'FR 4128 / OS 742';
    } else if (k === 'wedding_event') {
      extraLabel.textContent = lang === 'sk' ? 'Rozsah svadobnej pohotovosti' : 'Wedding standby duration';
      fExtra.placeholder = lang === 'sk' ? 'Napr. obrad + nočný rozvoz 22:00–03:00' : 'e.g. ceremony + shuttle 22:00–03:00';
    } else if (k === 'corporate_vip') {
      extraLabel.textContent = lang === 'sk' ? 'Názov firmy / doklad' : 'Company name / invoice';
      fExtra.placeholder = lang === 'sk' ? 'Napr. požiadavka na doklad pre firmu' : 'e.g. company invoice request';
    } else {
      extraLabel.textContent = lang === 'sk' ? 'Športová / XXL batožina' : 'Ski / oversized luggage';
      fExtra.placeholder = lang === 'sk' ? 'Napr. 4 páry lyží / kočík' : 'e.g. 4 ski sets / stroller';
    }
  };
  fKind.addEventListener('change', updateDynamicExtra);

  // Tactile passenger stepper buttons
  const paxDec = document.getElementById('paxDecBtn');
  const paxInc = document.getElementById('paxIncBtn');
  const paxReadout = document.getElementById('paxStepperVal');
  const syncStepper = (): void => {
    if (paxReadout) paxReadout.textContent = fPax.value;
  };
  paxDec?.addEventListener('click', () => {
    fPax.value = String(Math.max(1, Number(fPax.value) - 1));
    syncStepper();
  });
  paxInc?.addEventListener('click', () => {
    fPax.value = String(Math.min(8, Number(fPax.value) + 1));
    syncStepper();
  });
  fPax.addEventListener('change', syncStepper);
  syncStepper();

  // Quick gear chips toggling text into note
  document.querySelectorAll<HTMLButtonElement>('[data-gear-chip]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const text = chip.dataset['gearChip'] ?? '';
      if (!text) return;
      const active = chip.classList.toggle('is-active');
      chip.setAttribute('aria-pressed', String(active));
      const existing = fNote.value.trim();
      if (active && !existing.includes(text)) {
        fNote.value = existing ? `${existing} · ${text}` : text;
      }
    });
  });

  // Prefill from URL parameters (?route=...&kind=...&pax=...&bags=...&childSeat=1&skis=1&pickup=...&note=...)
  const q = new URLSearchParams(window.location.search);
  const qRoute = q.get('route');
  if (qRoute) {
    const r = ROUTES.find((item) => item.key === qRoute);
    if (r) {
      fTo.value = getLang() === 'sk' ? r.sk : r.en;
      fKind.value = r.cat === 'event' ? 'wedding_event' : r.cat === 'airport' ? 'airport' : 'tatras_trip';
    }
  }
  const qKind = q.get('kind');
  if (qKind && fKind.querySelector(`option[value="${qKind}"]`)) fKind.value = qKind;
  const qPax = q.get('pax');
  if (qPax && Number(qPax) >= 1 && Number(qPax) <= 8) { fPax.value = qPax; syncStepper(); }
  const qBags = q.get('bags');
  if (qBags && fBags.querySelector(`option[value="${qBags}"]`)) fBags.value = qBags;
  if (q.get('childSeat') === '1') fChildSeat.checked = true;
  const qPickup = q.get('pickup');
  if (qPickup && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(qPickup)) fDate.value = qPickup.slice(0, 16);
  const noteParts: string[] = [];
  if (q.get('note')) noteParts.push(q.get('note') ?? '');
  if (q.get('skis') === '1') noteParts.push(getLang() === 'sk' ? 'Lyže / snowboardy' : 'Skis / snowboards');
  if (q.get('stroller') === '1') noteParts.push(getLang() === 'sk' ? 'Detský kočík' : 'Stroller');
  if (noteParts.length) fNote.value = noteParts.join(' · ');

  updateDynamicExtra();
  new MutationObserver(updateDynamicExtra).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  const reqFields = [
    { el: fName, err: 'errName', sk: 'Zadajte prosím vaše meno.', en: 'Please enter your name.' },
    { el: fPhone, err: 'errPhone', sk: 'Zadajte telefónne číslo.', en: 'Please enter a phone number.' },
    { el: fFrom, err: 'errFrom', sk: 'Zadajte miesto nástupu.', en: 'Please enter pickup address.' },
    { el: fTo, err: 'errTo', sk: 'Zadajte cieľ cesty.', en: 'Please enter destination.' },
    { el: fDate, err: 'errDate', sk: 'Vyberte dátum a čas.', en: 'Please select date and time.' },
  ];

  reqFields.forEach((f) => {
    f.el.addEventListener('input', () => {
      if (f.el.value.trim()) {
        f.el.removeAttribute('aria-invalid');
        const errEl = document.getElementById(f.err);
        if (errEl) errEl.textContent = '';
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const lang = getLang();
    let firstInvalid: HTMLInputElement | null = null;
    reqFields.forEach((f) => {
      const errEl = document.getElementById(f.err);
      if (!f.el.value.trim()) {
        f.el.setAttribute('aria-invalid', 'true');
        if (errEl) errEl.textContent = lang === 'sk' ? f.sk : f.en;
        if (!firstInvalid) firstInvalid = f.el;
      } else {
        f.el.removeAttribute('aria-invalid');
        if (errEl) errEl.textContent = '';
      }
    });
    if (firstInvalid) {
      (firstInvalid as HTMLInputElement).focus();
      return;
    }

    const customerName = fName.value.trim();
    const phone = fPhone.value.trim();
    const pickupLocation = fFrom.value.trim();
    const destination = fTo.value.trim();
    const pickupDateTimeIso = fDate.value;
    const passengers = Number(fPax.value) || 4;
    const luggageCount = fBags.value;
    const serviceKind = fKind.value;
    const extraDetail = fExtra.value.trim();
    const childSeatIsofix = fChildSeat.checked;
    const rawNote = fNote.value.trim();
    const luggageLine = luggageCount === 'unknown'
      ? (lang === 'sk' ? 'Batožina (odhad): zatiaľ neviem' : 'Luggage (estimate): not sure yet')
      : (lang === 'sk' ? `Batožina (odhad): ${luggageCount} veľkých kufrov` : `Luggage (estimate): ${luggageCount} large suitcases`);
    const combinedNotes = [extraDetail, rawNote].filter(Boolean).join(' · ');

    // Progressive enhancement: POST to Node backend when running locally/self-hosted
    let serverTicket: string | null = null;
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          pickupLocation,
          destination,
          pickupDateTimeIso,
          passengers,
          childSeatIsofix,
          serviceKind,
          flightNumber: serviceKind === 'airport' ? extraDetail : '',
          notes: [luggageLine, combinedNotes].filter(Boolean).join(' · '),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { ticket?: string };
        if (data.ticket) serverTicket = data.ticket;
      }
    } catch {
      /* static GitHub Pages mode */
    }

    const serviceNames = lang === 'sk'
      ? { airport: 'Letiskový transfer', wedding_event: 'Svadba / oslava', corporate_vip: 'Firemná / VIP preprava', tatras_trip: 'Výlet / Vysoké Tatry' }
      : { airport: 'Airport transfer', wedding_event: 'Wedding / celebration', corporate_vip: 'Corporate / VIP transport', tatras_trip: 'Trip / High Tatras' };
    const serviceTitle = serviceNames[serviceKind as keyof typeof serviceNames] ?? serviceKind;

    const summary = serverTicket ?? [
      lang === 'sk' ? 'DISPEČERSKÁ KARTA DOPYTU — STARIA KEŽMAROK (8+1)' : 'DISPATCH INQUIRY PASS — STARIA KEŽMAROK (8+1)',
      `${lang === 'sk' ? 'Meno' : 'Name'}: ${customerName}`,
      `${lang === 'sk' ? 'Telefón' : 'Phone'}: ${phone}`,
      `${lang === 'sk' ? 'Trasa' : 'Route'}: ${pickupLocation} → ${destination}`,
      `${lang === 'sk' ? 'Vyzdvihnutie' : 'Pickup'}: ${pickupDateTimeIso.replace('T', ' ')}`,
      `${lang === 'sk' ? 'Pasažieri' : 'Passengers'}: ${passengers} / 8 (Hyundai Staria 8+1, čierna metalíza)`,
      luggageLine,
      `${lang === 'sk' ? 'Služba' : 'Service'}: ${serviceTitle}`,
      `${lang === 'sk' ? 'Detská sedačka (na potvrdenie)' : 'Child seat (to confirm)'}: ${childSeatIsofix ? (lang === 'sk' ? 'Áno' : 'Yes') : (lang === 'sk' ? 'Nie' : 'No')}`,
      lang === 'sk' ? 'Cena prepravy: Dohodou (žiadosť o individuálnu ponuku)' : 'Transport price: By agreement (custom quote request)',
      combinedNotes ? `${lang === 'sk' ? 'Poznámka' : 'Notes'}: ${combinedNotes}` : '',
    ].filter(Boolean).join('\n');

    if (!output) return;
    const phoneOk = isPhoneConfigured();
    const mailOk = isEmailConfigured();
    const waUrl = phoneOk ? `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(summary)}` : '';
    const mailUrl = mailOk ? `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`Dopyt prepravy (Cena dohodou): ${pickupLocation} → ${destination}`)}&body=${encodeURIComponent(summary)}` : '';

    output.hidden = false;
    output.innerHTML = `
      <div class="pass-head">
        <div>
          <span class="pass-kicker mono">${lang === 'sk' ? 'KARTA DOPYTU PRIPRAVENÁ' : 'DISPATCH PASS READY'}</span>
          <strong>${pickupLocation} → ${destination}</strong>
        </div>
        <span class="pill-agreement">${lang === 'sk' ? 'Cena dohodou' : 'By agreement'}</span>
      </div>
      ${!phoneOk && !mailOk ? `<p class="pass-notice">${lang === 'sk' ? 'Priamy telefón ani e-mail zatiaľ nie sú nastavené. Súhrn si môžete skopírovať, stiahnuť alebo vytlačiť; web ho zatiaľ neodošle.' : 'Direct phone and email are not configured yet. You can copy, download, or print this pass; the site cannot send it yet.'}</p>` : ''}
      <pre class="ticket-pre"></pre>
      <div class="actions-row">
        ${phoneOk ? `<a class="btn btn-sm btn-gold" href="${waUrl}" target="_blank" rel="noopener">WhatsApp</a>` : ''}
        ${mailOk ? `<a class="btn btn-sm btn-ghost" href="${mailUrl}">E-mail</a>` : ''}
        <button type="button" class="btn btn-sm btn-gold" id="copyTicketBtn">${lang === 'sk' ? 'Skopírovať text' : 'Copy text'}</button>
        <button type="button" class="btn btn-sm btn-ghost" id="downloadTicketBtn">${lang === 'sk' ? 'Stiahnuť .txt' : 'Download .txt'}</button>
        <button type="button" class="btn btn-sm btn-ghost" id="downloadPassIcsBtn">${lang === 'sk' ? 'Kalendár .ics' : 'Calendar .ics'}</button>
        <button type="button" class="btn btn-sm btn-ghost" id="printTicketBtn">${lang === 'sk' ? 'Tlačiť / PDF' : 'Print / PDF'}</button>
      </div>`;

    const pre = output.querySelector('.ticket-pre');
    if (pre) pre.textContent = summary;

    document.getElementById('copyTicketBtn')?.addEventListener('click', async () => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(summary);
        const btn = document.getElementById('copyTicketBtn');
        if (btn) btn.textContent = lang === 'sk' ? 'Skopírované ✓' : 'Copied ✓';
        showToast(lang === 'sk' ? 'Karta dopytu bola skopírovaná.' : 'Dispatch pass copied.');
      } catch {
        if (pre) {
          const range = document.createRange();
          range.selectNodeContents(pre);
          const sel = window.getSelection();
          sel?.removeAllRanges();
          sel?.addRange(range);
        }
        showToast(lang === 'sk' ? 'Text je označený, skopírujte ho cez Ctrl+C.' : 'Text selected — copy with Ctrl+C.');
      }
    });

    document.getElementById('downloadTicketBtn')?.addEventListener('click', () => {
      downloadTextFile('dopyt-preprava-staria-kezmarok.txt', summary);
    });

    document.getElementById('downloadPassIcsBtn')?.addEventListener('click', () => {
      const [datePart, timePart] = pickupDateTimeIso.split('T');
      const ics = buildIcsEvent({
        summary: `Preprava Staria: ${pickupLocation} → ${destination}`,
        description: summary,
        location: pickupLocation,
        dateIso: datePart ?? todayIso,
        startHHMM: (timePart ?? '09:00').slice(0, 5),
        durationMinutes: 90,
      });
      downloadTextFile('dopyt-staria-kezmarok.ics', ics, 'text/calendar;charset=utf-8');
    });

    document.getElementById('printTicketBtn')?.addEventListener('click', () => {
      window.print();
    });

    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
