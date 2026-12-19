import { test } from "node:test";
import assert from "node:assert/strict";
import { renderDocumentPdf } from "../src/lib/pdf-document";

test("la factura extensa genera un PDF de varias paginas con resumen y anotaciones", async () => {
  const pdf = await renderDocumentPdf({
    title: "FACTURA", number: "F-1", date: new Date("2026-01-01"),
    company: { name: "Empresa" }, customer: { name: "Cliente" }, job: { number: "T-1", name: "Trabajo" },
    lines: Array.from({ length: 100 }, (_, i) => ({ description: `Concepto ${i + 1}`, unit: "ud", quantity: "1", price: "10", net: "10" })),
    hoursSummary: Array.from({ length: 100 }, (_, i) => `Dia ${i + 1}: 08:00 a 12:00`).join("\n"),
    totals: [{ key: "base", value: "1000 EUR" }, { key: "total", value: "1000 EUR" }], notes: "Observaciones",
  }, null);
  assert.ok(pdf.subarray(0, 5).equals(Buffer.from("%PDF-")));
  assert.ok((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) ?? []).length >= 3);
});
