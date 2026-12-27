import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import type { ValidatedInquiry } from "../schemas/inquiry.schema.ts";

export interface StoredInquiryRecord {
  readonly id: string;
  readonly createdAtIso: string;
  readonly inquiry: ValidatedInquiry;
}

export async function appendInquiryRecord(params: {
  readonly dataDir: string;
  readonly record: StoredInquiryRecord;
}): Promise<void> {
  await mkdir(params.dataDir, { recursive: true });
  const filePath = path.join(params.dataDir, "inquiries.jsonl");
  await appendFile(filePath, `${JSON.stringify(params.record)}\n`, { encoding: "utf-8" });
}
