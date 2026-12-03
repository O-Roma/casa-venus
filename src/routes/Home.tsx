import { useEffect, useState } from "react";
import { getJson } from "../lib/api";
import type { HealthStatus } from "../types";

export function Home() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    getJson<HealthStatus>("/api/health", ctrl.signal)
      .then(setHealth)
      .catch((err: unknown) => {
        if (!ctrl.signal.aborted) {
          console.error(err);
          setError(true);
        }
      });
    return () => ctrl.abort();
  }, []);

  return (
    <main>
      <h1>Casa Venus</h1>
      <p>Administración de la casa: eventos, rodajes y producciones.</p>
      <p className="muted">
        API: {error ? "sin conexión" : health ? `ok (${health.time})` : "…"}
      </p>
    </main>
  );
}
