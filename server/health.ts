/**
 * Shared between the Vercel function in `api/` and the dev middleware in
 * `vite.config.ts`, so both answer with exactly the same payload.
 */
export interface HealthStatus {
  ok: true;
  service: "casa-venus";
  time: string;
}

export function healthStatus(now: Date = new Date()): HealthStatus {
  return { ok: true, service: "casa-venus", time: now.toISOString() };
}
