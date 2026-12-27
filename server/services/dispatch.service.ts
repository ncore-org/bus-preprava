import { ROUTES_CATALOG } from "../domain/catalog.ts";
import type { ServiceDetails, ValidatedInquiry } from "../schemas/inquiry.schema.ts";

export interface DeparturePlan {
  readonly routeKey: string;
  readonly routeTitleSk: string;
  readonly distanceKm: number;
  readonly driveMinutes: number;
  readonly safetyBufferMinutes: number;
  readonly checkInBufferMinutes: number;
  readonly totalLeadMinutes: number;
  readonly targetTimeHHMM: string;
  readonly recommendedPickupHHMM: string;
  readonly dayOffset: -1 | 0;
  readonly pricingLabel: "Dohodou";
}

function formatHHMM(totalMinutesInDay: number): { readonly hhmm: string; readonly dayOffset: -1 | 0 } {
  let mins = totalMinutesInDay;
  let dayOffset: -1 | 0 = 0;
  while (mins < 0) {
    mins += 1440;
    dayOffset = -1;
  }
  mins = mins % 1440;
  const hh = String(Math.floor(mins / 60)).padStart(2, "0");
  const mm = String(mins % 60).padStart(2, "0");
  return { hhmm: `${hh}:${mm}`, dayOffset };
}

export function computeDeparturePlan(params: {
  readonly routeKey: string;
  readonly targetTimeHHMM: string;
  readonly checkInBufferMinutes: number;
  readonly customDistanceKm?: number;
}): DeparturePlan {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(params.targetTimeHHMM.trim());
  const targetH = match ? Number(match[1]) : 14;
  const targetM = match ? Number(match[2]) : 30;
  const normalizedTarget = `${String(targetH).padStart(2, "0")}:${String(targetM).padStart(2, "0")}`;

  const found = ROUTES_CATALOG.find((r) => r.key === params.routeKey);
  const distanceKm = found
    ? found.distanceKm
    : Math.max(5, Math.min(2000, Math.round(params.customDistanceKm ?? 100)));
  const driveMinutes = found ? found.driveMinutes : Math.max(15, Math.round((distanceKm / 78) * 60));
  const safetyBufferMinutes = found ? found.safetyBufferMinutes : Math.max(15, Math.round(driveMinutes * 0.18));
  const checkInBufferMinutes = Math.max(0, Math.min(300, Math.round(params.checkInBufferMinutes)));

  const totalLeadMinutes = driveMinutes + safetyBufferMinutes + checkInBufferMinutes;
  const rawPickup = targetH * 60 + targetM - totalLeadMinutes;
  const roundedPickup = Math.floor(rawPickup / 5) * 5;
  const formatted = formatHHMM(roundedPickup);

  return {
    routeKey: found ? found.key : "custom",
    routeTitleSk: found ? found.titleSk : `Vlastná trasa (${distanceKm} km)`,
    distanceKm,
    driveMinutes,
    safetyBufferMinutes,
    checkInBufferMinutes,
    totalLeadMinutes,
    targetTimeHHMM: normalizedTarget,
    recommendedPickupHHMM: formatted.hhmm,
    dayOffset: formatted.dayOffset,
    pricingLabel: "Dohodou",
  };
}

export interface WeddingWaveItem {
  readonly waveNumber: number;
  readonly departureHHMM: string;
  readonly passengersInWave: number;
  readonly phaseLabelSk: string;
  readonly phaseLabelEn: string;
}

export interface WeddingShuttlePlan {
  readonly guestCount: number;
  readonly loopRadiusKm: number;
  readonly includeCeremonyTransfer: boolean;
  readonly shuttleStartHHMM: string;
  readonly vehicleCapacity: 8;
  readonly totalWaves: number;
  readonly cycleMinutesPerWave: number;
  readonly estimatedFinishHHMM: string;
  readonly recommendedStandbyHours: number;
  readonly waves: readonly WeddingWaveItem[];
  readonly pricingLabel: "Dohodou";
}

export function computeWeddingShuttlePlan(params: {
  readonly guestCount: number;
  readonly loopRadiusKm: number;
  readonly includeCeremonyTransfer: boolean;
  readonly shuttleStartHHMM: string;
}): WeddingShuttlePlan {
  const guestCount = Math.max(1, Math.min(80, Math.round(params.guestCount)));
  const loopRadiusKm = Math.max(5, Math.min(80, Math.round(params.loopRadiusKm)));
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(params.shuttleStartHHMM.trim());
  const startH = match ? Number(match[1]) : 22;
  const startM = match ? Number(match[2]) : 30;
  const normalizedStart = `${String(startH).padStart(2, "0")}:${String(startM).padStart(2, "0")}`;
  const startTotalMinutes = startH * 60 + startM;

  const totalWaves = Math.ceil(guestCount / 8);
  const rawCycle = Math.max(25, Math.round(((loopRadiusKm * 2) / 52) * 60) + 12);
  const cycleMinutesPerWave = Math.ceil(rawCycle / 5) * 5;

  const waves: WeddingWaveItem[] = [];
  let remaining = guestCount;
  for (let i = 0; i < totalWaves; i++) {
    const passengersInWave = Math.min(8, remaining);
    remaining -= passengersInWave;
    const departure = formatHHMM(startTotalMinutes + i * cycleMinutesPerWave);
    let phaseLabelSk = "Nočný rozvoz hostí";
    let phaseLabelEn = "Night guest shuttle";
    if (i === 0) {
      phaseLabelSk = "1. vlna — rodiny s deťmi a starší hostia";
      phaseLabelEn = "Wave 1 — families & senior guests";
    } else if (i === totalWaves - 1 && totalWaves > 1) {
      phaseLabelSk = "Záverečný rozvoz z oslavy";
      phaseLabelEn = "Final celebration shuttle";
    }
    waves.push({
      waveNumber: i + 1,
      departureHHMM: departure.hhmm,
      passengersInWave,
      phaseLabelSk,
      phaseLabelEn,
    });
  }

  const totalMinutes = totalWaves * cycleMinutesPerWave;
  const finish = formatHHMM(startTotalMinutes + totalMinutes);
  const recommendedStandbyHours = Math.max(
    2,
    Math.ceil(totalMinutes / 60) + (params.includeCeremonyTransfer ? 2 : 0)
  );

  return {
    guestCount,
    loopRadiusKm,
    includeCeremonyTransfer: params.includeCeremonyTransfer,
    shuttleStartHHMM: normalizedStart,
    vehicleCapacity: 8,
    totalWaves,
    cycleMinutesPerWave,
    estimatedFinishHHMM: finish.hhmm,
    recommendedStandbyHours,
    waves,
    pricingLabel: "Dohodou",
  };
}

export function describeServiceSk(service: ServiceDetails): string {
  switch (service.kind) {
    case "airport": {
      const flight = service.flightNumber ? ` (let ${service.flightNumber})` : "";
      const dir = service.roundTrip ? "spiatočný transfer" : "jednosmerný transfer";
      return `Letiskový transfer — ${dir}${flight}`;
    }
    case "wedding_event":
      return `Svadba / oslava (pohotovosť ${service.standbyHours} hod.)`;
    case "corporate_vip":
      return service.companyInvoiceRequired
        ? "Firemná / VIP preprava (fakturácia na firmu)"
        : "Firemná / VIP preprava";
    case "tatras_trip":
      return service.oversizedLuggageOrSkis
        ? "Výlet / Vysoké Tatry (požiadavka na lyže / XXL batožinu)"
        : "Výlet / Vysoké Tatry";
    default: {
      const _exhaustive: never = service;
      return String(_exhaustive);
    }
  }
}

export function formatDispatchTicketSk(params: {
  readonly inquiryId: string;
  readonly inquiry: ValidatedInquiry;
}): string {
  const { inquiryId, inquiry } = params;
  const lines = [
    `DOPYT PREPRAVY #${inquiryId} — STARIA KEŽMAROK (8+1)`,
    `Meno: ${inquiry.customerName}`,
    `Telefón: ${inquiry.phone}`,
    `Trasa: ${inquiry.pickupLocation} → ${inquiry.destination}`,
    `Termín vyzdvihnutia: ${inquiry.pickupDateTimeIso.replace("T", " ")}`,
    `Počet pasažierov: ${inquiry.passengers} / 8 (čierny Hyundai Staria 8+1)`,
    `Služba: ${describeServiceSk(inquiry.service)}`,
    `Požiadavka na detskú sedačku: ${inquiry.childSeatIsofix ? "Áno" : "Nie"}`,
    `Cena prepravy: ${inquiry.pricingAgreement} (vyžiadaná cenová ponuka)`,
    inquiry.notes ? `Poznámka: ${inquiry.notes}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}
