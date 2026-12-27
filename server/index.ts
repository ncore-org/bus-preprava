import http from "node:http";
import { randomUUID } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BLOG_CATALOG, ROUTES_CATALOG, VEHICLE_SPEC } from "./domain/catalog.ts";
import { parseInquiryPayload } from "./schemas/inquiry.schema.ts";
import {
  computeDeparturePlan,
  computeWeddingShuttlePlan,
  formatDispatchTicketSk,
} from "./services/dispatch.service.ts";
import { logStructured } from "./services/logger.ts";
import { appendInquiryRecord } from "./store/inquiry.store.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_ROOT = path.resolve(__dirname, "..");
const DATA_DIR = process.env["DATA_DIR"] ?? path.join(PUBLIC_ROOT, "data");
const PORT = Number(process.env["PORT"] ?? 3000);

const MIME_TYPES: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function setSecurityHeaders(res: http.ServerResponse, requestId: string): void {
  res.setHeader("X-Request-Id", requestId);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
}

function sendJson(res: http.ServerResponse, statusCode: number, body: unknown): void {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

async function readJsonBody(req: http.IncomingMessage, maxBytes = 32_768): Promise<unknown> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
    total += buf.length;
    if (total > maxBytes) {
      throw new Error("PAYLOAD_TOO_LARGE");
    }
    chunks.push(buf);
  }
  const text = Buffer.concat(chunks).toString("utf-8");
  return JSON.parse(text) as unknown;
}

async function serveStaticAsset(pathname: string, res: http.ServerResponse): Promise<void> {
  const decoded = decodeURIComponent(pathname);
  const normalized = decoded.endsWith("/") ? `${decoded}index.html` : decoded;
  const candidate = path.resolve(PUBLIC_ROOT, `.${normalized}`);

  if (!candidate.startsWith(PUBLIC_ROOT) || path.basename(candidate).startsWith(".")) {
    sendJson(res, 404, { error: "Not found" });
    return;
  }

  let targetPath = candidate;
  try {
    const st = await stat(targetPath);
    if (st.isDirectory()) {
      targetPath = path.join(targetPath, "index.html");
    }
    const content = await readFile(targetPath);
    const ext = path.extname(targetPath).toLowerCase();
    res.statusCode = 200;
    res.setHeader("Content-Type", MIME_TYPES[ext] ?? "application/octet-stream");
    res.setHeader("Cache-Control", ext === ".html" ? "no-cache" : "public, max-age=3600");
    res.end(content);
  } catch {
    sendJson(res, 404, { error: "Not found" });
  }
}

export function createEnterpriseServer(): http.Server {
  return http.createServer(async (req, res) => {
    const requestId = randomUUID().slice(0, 8).toUpperCase();
    setSecurityHeaders(res, requestId);

    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
    const method = req.method ?? "GET";

    try {
      if (method === "GET" && url.pathname === "/api/health") {
        sendJson(res, 200, {
          status: "ok",
          service: "staria-kezmarok-enterprise",
          vehicle: VEHICLE_SPEC,
          timestamp: new Date().toISOString(),
        });
        return;
      }

      if (method === "GET" && url.pathname === "/api/routes") {
        sendJson(res, 200, {
          vehicle: VEHICLE_SPEC,
          pricingModel: "Dohodou",
          routes: ROUTES_CATALOG,
        });
        return;
      }

      if (method === "GET" && url.pathname === "/api/blog") {
        sendJson(res, 200, { articles: BLOG_CATALOG });
        return;
      }

      if (method === "GET" && url.pathname === "/api/departure-plan") {
        const routeKey = url.searchParams.get("route") ?? "krakov";
        const targetTimeHHMM = url.searchParams.get("time") ?? "14:30";
        const checkInBufferMinutes = Number(url.searchParams.get("buffer") ?? "120");
        const customKm = Number(url.searchParams.get("km") ?? "175");
        const plan = computeDeparturePlan({
          routeKey,
          targetTimeHHMM,
          checkInBufferMinutes: Number.isFinite(checkInBufferMinutes) ? checkInBufferMinutes : 120,
          customDistanceKm: Number.isFinite(customKm) ? customKm : 175,
        });
        sendJson(res, 200, plan);
        return;
      }

      if (method === "GET" && url.pathname === "/api/wedding-plan") {
        const guests = Number(url.searchParams.get("guests") ?? "24");
        const km = Number(url.searchParams.get("km") ?? "18");
        const start = url.searchParams.get("start") ?? "22:30";
        const ceremonyParam = url.searchParams.get("ceremony");
        const includeCeremonyTransfer = ceremonyParam !== "0" && ceremonyParam !== "false";
        const plan = computeWeddingShuttlePlan({
          guestCount: Number.isFinite(guests) ? guests : 24,
          loopRadiusKm: Number.isFinite(km) ? km : 18,
          includeCeremonyTransfer,
          shuttleStartHHMM: start,
        });
        sendJson(res, 200, plan);
        return;
      }

      if (method === "POST" && url.pathname === "/api/inquiries") {
        const raw = await readJsonBody(req);
        const parsed = parseInquiryPayload(raw);
        if (!parsed.ok) {
          sendJson(res, 400, { ok: false, errors: parsed.errors });
          return;
        }
        const inquiryId = `SK-${requestId}`;
        await appendInquiryRecord({
          dataDir: DATA_DIR,
          record: {
            id: inquiryId,
            createdAtIso: new Date().toISOString(),
            inquiry: parsed.data,
          },
        });
        const ticket = formatDispatchTicketSk({ inquiryId, inquiry: parsed.data });
        logStructured({
          level: "info",
          event: "inquiry.created",
          requestId,
          details: {
            inquiryId,
            serviceKind: parsed.data.service.kind,
            passengers: parsed.data.passengers,
            pricing: parsed.data.pricingAgreement,
          },
        });
        sendJson(res, 201, {
          ok: true,
          inquiryId,
          pricingAgreement: "Dohodou",
          ticket,
        });
        return;
      }

      if (method === "GET" || method === "HEAD") {
        await serveStaticAsset(url.pathname, res);
        return;
      }

      sendJson(res, 405, { error: "Method not allowed" });
    } catch (err) {
      logStructured({
        level: "error",
        event: "http.request_failed",
        requestId,
        details: { message: err instanceof Error ? err.message : "unknown_error" },
      });
      sendJson(res, 500, { ok: false, error: "Interná chyba servera." });
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createEnterpriseServer();
  server.listen(PORT, () => {
    logStructured({
      level: "info",
      event: "server.listening",
      details: { port: PORT, publicRoot: PUBLIC_ROOT },
    });
  });
}
