export type PhoneContact = string & { readonly __brand: "PhoneContact" };
export type PassengerCount = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export function isPhoneContact(value: string): value is PhoneContact {
  const cleaned = value.replace(/[\s()-]/g, "");
  return /^\+?[0-9]{8,15}$/.test(cleaned);
}

export function isPassengerCount(value: number): value is PassengerCount {
  return Number.isInteger(value) && value >= 1 && value <= 8;
}

export interface BaseInquiryFields {
  readonly customerName: string;
  readonly phone: PhoneContact;
  readonly pickupLocation: string;
  readonly destination: string;
  readonly pickupDateTimeIso: string;
  readonly passengers: PassengerCount;
  readonly childSeatIsofix: boolean;
  readonly notes: string;
  readonly pricingAgreement: "Dohodou";
}

export type ServiceDetails =
  | {
      readonly kind: "airport";
      readonly flightNumber: string;
      readonly roundTrip: boolean;
    }
  | {
      readonly kind: "wedding_event";
      readonly standbyHours: number;
    }
  | {
      readonly kind: "corporate_vip";
      readonly companyInvoiceRequired: boolean;
    }
  | {
      readonly kind: "tatras_trip";
      readonly oversizedLuggageOrSkis: boolean;
    };

export type ValidatedInquiry = BaseInquiryFields & {
  readonly service: ServiceDetails;
};

export type ParseResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly errors: readonly string[] };

function isRecord(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}

function readTrimmedString(obj: Record<string, unknown>, key: string, maxLen = 240): string {
  const val = obj[key];
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

export function parseInquiryPayload(raw: unknown): ParseResult<ValidatedInquiry> {
  if (!isRecord(raw)) {
    return { ok: false, errors: ["Neplatný formát požiadavky (očakáva sa JSON objekt)."] };
  }

  const errors: string[] = [];
  const customerName = readTrimmedString(raw, "customerName", 120);
  if (customerName.length < 2) {
    errors.push("Zadajte prosím meno a priezvisko (aspoň 2 znaky).");
  }

  const rawPhone = readTrimmedString(raw, "phone", 32);
  if (!isPhoneContact(rawPhone)) {
    errors.push("Zadajte platné telefónne číslo (napr. +421 9xx xxx xxx).");
  }

  const pickupLocation = readTrimmedString(raw, "pickupLocation", 160);
  if (pickupLocation.length < 2) {
    errors.push("Zadajte miesto vyzdvihnutia.");
  }

  const destination = readTrimmedString(raw, "destination", 160);
  if (destination.length < 2) {
    errors.push("Zadajte cieľovú destináciu.");
  }

  const pickupDateTimeIso = readTrimmedString(raw, "pickupDateTimeIso", 40);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(pickupDateTimeIso)) {
    errors.push("Zadajte platný dátum a čas vyzdvihnutia.");
  }

  const rawPax = typeof raw["passengers"] === "number" ? raw["passengers"] : Number(raw["passengers"]);
  if (!isPassengerCount(rawPax)) {
    errors.push("Počet pasažierov musí byť celé číslo od 1 do 8.");
  }

  const childSeatIsofix = Boolean(raw["childSeatIsofix"]);
  const notes = readTrimmedString(raw, "notes", 800);

  const rawServiceKind = readTrimmedString(raw, "serviceKind", 40) || "airport";
  let service: ServiceDetails | null = null;

  switch (rawServiceKind) {
    case "airport":
      service = {
        kind: "airport",
        flightNumber: readTrimmedString(raw, "flightNumber", 24),
        roundTrip: Boolean(raw["roundTrip"]),
      };
      break;
    case "wedding_event": {
      const hrs = Number(raw["standbyHours"] ?? 4);
      service = {
        kind: "wedding_event",
        standbyHours: Number.isFinite(hrs) && hrs >= 0 && hrs <= 16 ? Math.round(hrs) : 4,
      };
      break;
    }
    case "corporate_vip":
      service = {
        kind: "corporate_vip",
        companyInvoiceRequired: Boolean(raw["companyInvoiceRequired"]),
      };
      break;
    case "tatras_trip":
      service = {
        kind: "tatras_trip",
        oversizedLuggageOrSkis: Boolean(raw["oversizedLuggageOrSkis"]),
      };
      break;
    default:
      errors.push("Neznámy typ služby.");
  }

  if (errors.length > 0 || !isPhoneContact(rawPhone) || !isPassengerCount(rawPax) || service === null) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      customerName,
      phone: rawPhone,
      pickupLocation,
      destination,
      pickupDateTimeIso,
      passengers: rawPax,
      childSeatIsofix,
      notes,
      pricingAgreement: "Dohodou",
      service,
    },
  };
}
