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
