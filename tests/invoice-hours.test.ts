import { test } from "node:test";
import assert from "node:assert/strict";
import { hoursSummary } from "../src/lib/invoice-hours";
import type { Hours } from "../src/lib/workspace-types";

test("el resumen conserva el total y agrupa las actividades del trabajo", () => {
  const hours = [
    { id: "1", hours: "1.50", activity: "Reparaci\u00f3n", date: "2026-01-01", notes: "", billable: false },
    { id: "2", hours: "2.25", activity: "Reparaci\u00f3n", date: "2026-01-02", notes: "", billable: true },
  ] as Hours[];
  assert.equal(hoursSummary({ hours }), "Resumen de horas registradas del trabajo: 3,75 h\nReparaci\u00f3n: 3,75 h");
  assert.equal(hoursSummary({ hours: [] }), "");
});
