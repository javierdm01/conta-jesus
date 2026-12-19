import { writeFile } from "node:fs/promises";
import { renderDocumentPdf, eur } from "../../src/lib/pdf-document";
async function main() {
  for (const count of [3, 60]) {
    const hoursSummary = Array.from({length: count}, (_, i) => `${String(i + 1).padStart(2, "0")}/12/2026 \u00b7 08:00 a 12:00 \u00b7 4 h`).join("\n");
    const pdf = await renderDocumentPdf({title:"FACTURA",number:"EJ-001",date:new Date("2026-12-19"),company:{name:"Empresa de ejemplo"},customer:{name:"Cliente ficticio"},job:{number:"T-1",name:"Trabajo"},lines:[{description:"Cable",unit:"m",quantity:"20",price:"2",net:"40"},{description:"Mano de obra",unit:"h",quantity:"12",price:"35",net:"420"}],hoursSummary,totals:[{key:"base",value:eur("460")},{key:"tax",value:eur("96.60")},{key:"total",value:eur("556.60")}],notes:"Documento de prueba"},null);
    await writeFile(`tmp/pdfs/revision-resumen-${count}.pdf`,pdf);
  }
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
