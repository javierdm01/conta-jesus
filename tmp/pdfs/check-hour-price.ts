import { writeFile } from "node:fs/promises";
import { renderDocumentPdf } from "../../src/lib/pdf-document";
async function main() {
  for (const hidden of [true, false]) {
    const pdf = await renderDocumentPdf({ title:"FACTURA", number:"F-1", date:new Date("2026-01-01"), company:{name:"Empresa"}, customer:{name:"Cliente"}, job:{number:"T-1",name:"Trabajo"}, lines:[
      { description:"Material",unit:"ud",quantity:"2",price:"19.13",net:"38.26" },
      { description:"Mano de obra",unit:"h",quantity:"3",price:"37.47",net:"112.41", hideUnitPrice:hidden }
    ], totals:[{key:"total",value:"150.67 EUR"}] }, null);
    await writeFile(`tmp/pdfs/precio-horas-${hidden}.pdf`,pdf);
  }
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
