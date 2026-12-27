import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTES_CATALOG, VEHICLE_SPEC } from "../domain/catalog.ts";
import { parseInquiryPayload } from "../schemas/inquiry.schema.ts";
import {
  computeDeparturePlan,
  computeWeddingShuttlePlan,
  formatDispatchTicketSk,
} from "../services/dispatch.service.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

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

  it("calculates wedding shuttle waves evenly for 24 guests", () => {
    const plan = computeWeddingShuttlePlan({
      guestCount: 24,
      loopRadiusKm: 18,
      includeCeremonyTransfer: true,
      shuttleStartHHMM: "22:30",
    });
    assert.equal(plan.totalWaves, 3);
    assert.equal(plan.vehicleCapacity, 8);
    assert.equal(plan.pricingLabel, "Dohodou");
    assert.deepEqual(
      plan.waves.map((w) => w.passengersInWave),
      [8, 8, 8]
    );
    assert.equal(plan.waves[0]?.departureHHMM, "22:30");
    assert.ok(plan.recommendedStandbyHours >= 4);
  });

  it("calculates remainder guest wave correctly for 19 guests", () => {
    const plan = computeWeddingShuttlePlan({
      guestCount: 19,
      loopRadiusKm: 12,
      includeCeremonyTransfer: false,
      shuttleStartHHMM: "23:00",
    });
    assert.equal(plan.totalWaves, 3);
    assert.deepEqual(
      plan.waves.map((w) => w.passengersInWave),
      [8, 8, 3]
    );
    assert.equal(plan.pricingLabel, "Dohodou");
  });

  it("preserves domain invariants in content data and generated output", async () => {
    const dataSource = await readFile(path.join(ROOT, "content/data.mjs"), "utf8");
    assert.equal(dataSource.includes("€"), false, "content/data.mjs must not contain numeric euro prices");
    assert.equal(dataSource.includes("900 000"), false, "content/data.mjs must not contain placeholder phone numbers");

    const outDir = existsSync(path.join(ROOT, "_site/index.html"))
      ? path.join(ROOT, "_site")
      : existsSync(path.join(ROOT, "dist/index.html"))
        ? path.join(ROOT, "dist")
        : null;

    if (outDir) {
      const homeHtml = await readFile(path.join(outDir, "index.html"), "utf8");
      const vehicleHtml = await readFile(path.join(outDir, "vozidlo/index.html"), "utf8");
      assert.equal(homeHtml.includes("theme.css"), false, "Generated index.html must not reference theme.css");
      assert.equal(homeHtml.includes("€"), false, "Generated index.html must not contain euro prices");
      assert.equal(homeHtml.includes("bez panoramatického presklenia"), true, "Homepage must clarify non-panoramic roof");
      assert.equal(vehicleHtml.includes("bez panoramatického presklenia"), true, "Vehicle page must clarify non-panoramic roof");
      assert.equal(existsSync(path.join(outDir, "planovac/index.html")), true, "planovac/index.html must exist");
      assert.equal(existsSync(path.join(outDir, "vozidlo/index.html")), true, "vozidlo/index.html must exist");
      const sitemap = await readFile(path.join(outDir, "sitemap.xml"), "utf8");
      const locs = sitemap.match(/<loc>/g) ?? [];
      assert.equal(locs.length, 25, `Expected 25 sitemap URLs, got ${locs.length}`);
    }
  });
});
