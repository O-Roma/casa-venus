/** Mirrors `server/health.ts`; the client tsconfig does not reach into `server/`. */
export interface HealthStatus {
  ok: true;
  service: "casa-venus";
  time: string;
}
