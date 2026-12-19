import { test } from "node:test";
import assert from "node:assert/strict";
import { hoursSummary, laborLast } from "../src/lib/invoice-hours";
import type { Hours } from "../src/lib/workspace-types";

test("el resumen ordena los partes e indica fecha y horario sin inventar datos", () => {
  const hours: Hours[] = [
    { id: "2", hours: "2.25", activity: "Instalacion", date: "2026-01-02", notes: "", startTime: "10:00", endTime: "12:15" },
    { id: "1", hours: "1.50", activity: "Reparacion", date: "2026-01-01", notes: "" },
  ];
  assert.equal(hoursSummary({ hours }), "01/01/2026 · horario no registrado · 1,5 h\n02/01/2026 · 10:00 a 12:15 · 2,25 h");
  assert.equal(hoursSummary({ hours: [] }), "");
});

test("la mano de obra se coloca al final respetando el orden de los demas conceptos", () => {
  const lines = [{ description: "Mano de obra" }, { description: "Cable" }, { description: "Mano de obra especial", lotId: "lote" }, { description: "Cuadro" }];
  assert.deepEqual(laborLast(lines).map((l) => l.description), ["Cable", "Mano de obra especial", "Cuadro", "Mano de obra"]);
});
