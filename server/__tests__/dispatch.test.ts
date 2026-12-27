import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ROUTES_CATALOG, VEHICLE_SPEC } from "../domain/catalog.ts";
import { parseInquiryPayload } from "../schemas/inquiry.schema.ts";
import { computeDeparturePlan, formatDispatchTicketSk } from "../services/dispatch.service.ts";

describe("STARIA KEŽMAROK — Enterprise Domain & API Tests", () => {
  it("enforces 'Dohodou' pricing across every single catalog route", () => {
    assert.equal(VEHICLE_SPEC.capacityLabel, "8 + 1");
    assert.equal(VEHICLE_SPEC.pricingPolicySk, "Cena dohodou");
    assert.ok(ROUTES_CATALOG.length >= 10);
    for (const route of ROUTES_CATALOG) {
      assert.equal(route.pricingLabelSk, "Dohodou");
      assert.equal(route.pricingLabelEn, "By agreement");
    }
  });

  it("calculates realistic departure time from Kežmarok to Kraków Airport with safety & check-in buffer", () => {
    const plan = computeDeparturePlan({
      routeKey: "krakov",
      targetTimeHHMM: "14:30",
      checkInBufferMinutes: 120,
    });
    assert.equal(plan.recommendedPickupHHMM, "09:10");
    assert.equal(plan.dayOffset, 0);
    assert.equal(plan.pricingLabel, "Dohodou");
  });

  it("handles overnight previous-day departure for early morning Vienna flights", () => {
    const plan = computeDeparturePlan({
      routeKey: "vieden",
      targetTimeHHMM: "06:00",
      checkInBufferMinutes: 120,
    });
    assert.equal(plan.recommendedPickupHHMM, "22:45");
    assert.equal(plan.dayOffset, -1);
  });

  it("validates discriminated union inquiry payloads and formats ticket with Dohodou pricing", () => {
    const parsed = parseInquiryPayload({
      customerName: "Marek Kováč",
      phone: "+421 905 123 456",
      pickupLocation: "Kežmarok, Hlavné námestie",
      destination: "Kaštieľ Strážky — svadobná hostina",
      pickupDateTimeIso: "2027-06-12T15:00",
      passengers: 8,
      childSeatIsofix: true,
      serviceKind: "wedding_event",
      standbyHours: 6,
      notes: "Rozvoz hostí po polnoci",
    });

    assert.equal(parsed.ok, true);
    if (parsed.ok) {
      assert.equal(parsed.data.pricingAgreement, "Dohodou");
      assert.equal(parsed.data.service.kind, "wedding_event");
      const ticket = formatDispatchTicketSk({ inquiryId: "SK-TEST01", inquiry: parsed.data });
      assert.match(ticket, /Cena prepravy: Dohodou/);
      assert.match(ticket, /čierny Hyundai Staria 8\+1/);
      assert.match(ticket, /pohotovosť 6 hod\./);
    }
  });

  it("rejects invalid passenger counts (>8) and malformed phone numbers at boundary", () => {
    const invalid = parseInquiryPayload({
      customerName: "A",
      phone: "abc",
      pickupLocation: "Kežmarok",
      destination: "Poprad",
      pickupDateTimeIso: "invalid-date",
      passengers: 12,
      serviceKind: "airport",
    });
    assert.equal(invalid.ok, false);
    if (!invalid.ok) {
      assert.ok(invalid.errors.length >= 3);
    }
  });
});
