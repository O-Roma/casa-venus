import { healthStatus } from "../server/health.js";

export function GET(): Response {
  return Response.json(healthStatus(), {
    headers: { "Cache-Control": "no-store" },
  });
}
