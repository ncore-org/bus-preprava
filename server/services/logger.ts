export type LogLevel = "info" | "warn" | "error";

export interface LogEntry {
  readonly timestamp: string;
  readonly level: LogLevel;
  readonly event: string;
  readonly requestId?: string;
  readonly details?: Readonly<Record<string, unknown>>;
}

export function logStructured(params: {
  readonly level: LogLevel;
  readonly event: string;
  readonly requestId?: string;
  readonly details?: Readonly<Record<string, unknown>>;
}): void {
  const entry: LogEntry = {
    timestamp: new Date().toISOString(),
    level: params.level,
    event: params.event,
    ...(params.requestId !== undefined ? { requestId: params.requestId } : {}),
    ...(params.details !== undefined ? { details: params.details } : {}),
  };
  const serialized = `${JSON.stringify(entry)}\n`;
  if (params.level === "error") {
    process.stderr.write(serialized);
    return;
  }
  process.stdout.write(serialized);
}
