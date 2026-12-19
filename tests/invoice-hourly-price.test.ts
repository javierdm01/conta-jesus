import { test } from "node:test";
import assert from "node:assert/strict";
import { isHourlyLabor } from "../src/lib/invoice-hours";

test("la ocultacion afecta a lineas manuales por hora y no a material o servicios", () => {
  assert.equal(isHourlyLabor({ unit: " horas " }), true);
  assert.equal(isHourlyLabor({ unit: "h", lotId: "lote" }), false);
  assert.equal(isHourlyLabor({ unit: "h", costId: "coste" }), false);
  assert.equal(isHourlyLabor({ unit: "h", serviceId: "servicio" }), false);
  assert.equal(isHourlyLabor({ unit: "ud" }), false);
});
