import { ROUTES, SITE_CONFIG, type Lang, type RouteDefinition } from './data';

export function getLang(): Lang {
  return document.documentElement.lang === 'en' ? 'en' : 'sk';
}

export function isPhoneConfigured(): boolean {
  return /^\d{7,15}$/.test(SITE_CONFIG.phoneRaw) && !/0{6,}/.test(SITE_CONFIG.phoneRaw);
}

export function isEmailConfigured(): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE_CONFIG.email) &&
    SITE_CONFIG.email.toLowerCase() !== 'info@prepravakezmarok.sk';
}

export function routeHref(r: RouteDefinition): string {
  return r.key === 'svadba' ? 'sluzby/svadby-oslavy/' : `trasy/${r.key}/`;
}

export function formatDurationMinutes(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

let toastTimer: number | undefined;
export function showToast(msg: string): void {
  const box = document.getElementById('toastBox');
  if (!box) return;
  box.textContent = msg;
  box.classList.add('visible');
  if (toastTimer !== undefined) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => box.classList.remove('visible'), 3400);
}

export function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
}

function escapeIcs(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function toIcsDateTime(dateIso: string, hhmm: string): string {
  const datePart = dateIso.replace(/-/g, '');
  const timePart = hhmm.replace(/:/g, '');
  return `${datePart}T${timePart}00`;
}

export function buildIcsEvent(params: {
  readonly summary: string;
  readonly description: string;
  readonly location: string;
  readonly dateIso: string;
  readonly startHHMM: string;
  readonly durationMinutes: number;
}): string {
  const startParts = params.startHHMM.split(':').map(Number);
  const sh = Number.isFinite(startParts[0]) ? (startParts[0] ?? 9) : 9;
  const sm = Number.isFinite(startParts[1]) ? (startParts[1] ?? 0) : 0;
  const dateParts = params.dateIso.split('-').map(Number);
  const y = dateParts[0] ?? 2027;
  const mo = (dateParts[1] ?? 1) - 1;
  const d = dateParts[2] ?? 1;
  const start = new Date(y, mo, d, sh, sm, 0);
  const end = new Date(start.getTime() + Math.max(30, params.durationMinutes) * 60_000);
  const pad = (n: number): string => String(n).padStart(2, '0');
  const fmt = (dt: Date): string =>
    `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;
  const now = new Date();
  const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//STARIA KEZMAROK//Dispatch Planner//SK',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:staria-${toIcsDateTime(params.dateIso, params.startHHMM)}@kezmarok.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${escapeIcs(params.summary)}`,
    `LOCATION:${escapeIcs(params.location)}`,
    `DESCRIPTION:${escapeIcs(params.description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export interface ClientDepartureCalc {
  readonly route: RouteDefinition | undefined;
  readonly km: number;
  readonly driveMin: number;
  readonly safetyMin: number;
  readonly checkInMin: number;
  readonly totalLeadMin: number;
  readonly targetHHMM: string;
  readonly pickupHHMM: string;
  readonly arrivalHHMM: string;
  readonly prevDay: boolean;
  readonly pickupDateIso: string;
}

function fmtDayMinutes(totalMinutes: number): { readonly hhmm: string; readonly dayOffset: number } {
  let mins = totalMinutes;
  let dayOffset = 0;
  while (mins < 0) {
    mins += 1440;
    dayOffset -= 1;
  }
  mins %= 1440;
  const hh = String(Math.floor(mins / 60)).padStart(2, '0');
  const mm = String(mins % 60).padStart(2, '0');
  return { hhmm: `${hh}:${mm}`, dayOffset };
}

export function calculateDeparture(params: {
  readonly routeKey: string;
  readonly kmOverride: number;
  readonly targetTime: string;
  readonly targetDate: string;
  readonly checkInMin: number;
}): ClientDepartureCalc {
  const route = ROUTES.find((r) => r.key === params.routeKey);
  const km = Math.max(5, Math.min(2000, params.kmOverride || route?.km || 100));
  const driveMin = route && km === route.km ? route.driveMin : Math.max(15, Math.round((km / 78) * 60));
  const safetyMin = route && km === route.km ? route.safetyMin : Math.max(15, Math.round(driveMin * 0.18));
  const checkInMin = Math.max(0, Math.min(300, params.checkInMin || 120));

  const parts = (params.targetTime || '14:30').split(':').map(Number);
  const th = Number.isFinite(parts[0]) ? (parts[0] ?? 14) : 14;
  const tm = Number.isFinite(parts[1]) ? (parts[1] ?? 30) : 30;
  const targetMins = th * 60 + tm;
  const totalLeadMin = driveMin + safetyMin + checkInMin;

  const roundedPickup = Math.floor((targetMins - totalLeadMin) / 5) * 5;
  const pick = fmtDayMinutes(roundedPickup);
  const arr = fmtDayMinutes(roundedPickup + driveMin + safetyMin);

  let pickupDateIso = params.targetDate;
  if (params.targetDate && pick.dayOffset < 0) {
    const dp = params.targetDate.split('-').map(Number);
    const dt = new Date(dp[0] ?? 2027, (dp[1] ?? 1) - 1, dp[2] ?? 1, 12);
    dt.setDate(dt.getDate() + pick.dayOffset);
    const pad = (n: number): string => String(n).padStart(2, '0');
    pickupDateIso = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  }

  return {
    route,
    km,
    driveMin,
    safetyMin,
    checkInMin,
    totalLeadMin,
    targetHHMM: `${String(th).padStart(2, '0')}:${String(tm).padStart(2, '0')}`,
    pickupHHMM: pick.hhmm,
    arrivalHHMM: arr.hhmm,
    prevDay: pick.dayOffset < 0,
    pickupDateIso,
  };
}

export interface ClientWeddingWave {
  readonly waveNumber: number;
  readonly departureHHMM: string;
  readonly passengersInWave: number;
  readonly labelSk: string;
  readonly labelEn: string;
}

export interface ClientWeddingCalc {
  readonly guestCount: number;
  readonly loopKm: number;
  readonly totalWaves: number;
  readonly cycleMinutes: number;
  readonly finishHHMM: string;
  readonly recommendedStandbyHours: number;
  readonly waves: readonly ClientWeddingWave[];
}

export function calculateWeddingShuttle(params: {
  readonly guests: number;
  readonly loopKm: number;
  readonly startTime: string;
  readonly includeCeremony: boolean;
}): ClientWeddingCalc {
  const guestCount = Math.max(1, Math.min(80, Math.round(params.guests)));
  const loopKm = Math.max(5, Math.min(80, Math.round(params.loopKm)));
  const parts = (params.startTime || '22:30').split(':').map(Number);
  const sh = Number.isFinite(parts[0]) ? (parts[0] ?? 22) : 22;
  const sm = Number.isFinite(parts[1]) ? (parts[1] ?? 30) : 30;
  const startMins = sh * 60 + sm;

  const totalWaves = Math.ceil(guestCount / 8);
  const rawCycle = Math.max(25, Math.round(((loopKm * 2) / 52) * 60) + 12);
  const cycleMinutes = Math.ceil(rawCycle / 5) * 5;

  const waves: ClientWeddingWave[] = [];
  let rem = guestCount;
  for (let i = 0; i < totalWaves; i++) {
    const pax = Math.min(8, rem);
    rem -= pax;
    const dep = fmtDayMinutes(startMins + i * cycleMinutes);
    let labelSk = 'Nočný rozvoz hostí';
    let labelEn = 'Night guest shuttle';
    if (i === 0) {
      labelSk = '1. vlna — rodiny s deťmi a starší hostia';
      labelEn = 'Wave 1 — families & senior guests';
    } else if (i === totalWaves - 1 && totalWaves > 1) {
      labelSk = 'Záverečný rozvoz z oslavy';
      labelEn = 'Final celebration shuttle';
    }
    waves.push({
      waveNumber: i + 1,
      departureHHMM: dep.hhmm,
      passengersInWave: pax,
      labelSk,
      labelEn,
    });
  }

  const totalMinutes = totalWaves * cycleMinutes;
  const finish = fmtDayMinutes(startMins + totalMinutes);
  const recommendedStandbyHours = Math.max(2, Math.ceil(totalMinutes / 60) + (params.includeCeremony ? 2 : 0));

  return {
    guestCount,
    loopKm,
    totalWaves,
    cycleMinutes,
    finishHHMM: finish.hhmm,
    recommendedStandbyHours,
    waves,
  };
}
