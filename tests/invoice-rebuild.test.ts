import { test } from "node:test";
import assert from "node:assert/strict";
import { rebuildInvoiceLines, rebuildLaborLine } from "../src/lib/invoice-rebuild";

test("rehacer actualiza cantidades vinculadas, conserva precios y lineas manuales y elimina consumos retirados", () => {
  const old = [
    { description: "Cable revisado", lotId: "l1", quantity: "2", price: "15", unit: "m" },
    { description: "Sin vinculo", quantity: "1", price: "40", unit: "ud" },
    { description: "Retirado", costId: "c1", quantity: "1", price: "3", unit: "ud" },
  ];
  const now = [
    { description: "Cable", lotId: "l1", quantity: "4", price: "99", unit: "m" },
    { description: "Servicio", serviceId: "s1", quantity: "1", price: "100", unit: "ud" },
  ];
  const result = rebuildInvoiceLines(old, now, (i) => i);
  assert.deepEqual(result.map((x) => [x.description, x.quantity, x.price]), [["Cable revisado", "4", "15"], ["Sin vinculo", "1", "40"], ["Servicio", "1", "100"]]);
  assert.deepEqual(rebuildInvoiceLines(result, now, (i) => i), result);
});

test("rehacer sustituye la cantidad de horas conservando la tarifa y respeta servicios a precio cerrado", () => {
  const fixed = { description: "Mano de obra", unit: "ud", quantity: "1", price: "100" };
  const old = { description: "Mano de obra", unit: "h", quantity: "2", price: "30" };
  const updated = { ...old, quantity: "5", price: "40" };
  assert.deepEqual(rebuildLaborLine([fixed, old], updated), [fixed, { ...old, quantity: "5" }]);
  assert.deepEqual(rebuildLaborLine([fixed, old], null), [fixed]);
});
