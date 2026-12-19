const { chromium } = require('@playwright/test');
const fs = require('fs');
(async () => {
  const browser = await chromium.launch({headless:true, executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
  const css = fs.readFileSync('src/app/globals.css','utf8');
  for (const width of [390,768,1440]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    await page.setContent(`<style>${css}</style><main class="inv-page"><div class="inv-card"><div class="inv-table-wrap"><table class="inv-table"><tr><th>Concepto</th><th>Importe</th></tr><tr><td>Mano de obra</td><td>350,00</td></tr></table></div><div class="inv-line-actions"><button>Nueva linea</button></div><div class="invoice-summary-columns"><section class="invoice-hours-summary"><h2>Resumen de horas del trabajo</h2><p class="small-note">Detalle de todos los partes registrados en el trabajo.</p><textarea rows="4">10/12/2026 - 08:00 a 12:00 - 4 h\n11/12/2026 - 09:00 a 12:30 - 3,5 h</textarea><button>Actualizar desde el trabajo</button></section><section class="invoice-hours-summary"><h2>Anotaciones</h2><textarea rows="4"></textarea></section></div><div class="inv-bottom"><div></div><dl class="inv-totals"><div><dt>Total</dt><dd>350 EUR</dd></div></dl></div></div></main>`);
    const result = await page.evaluate(() => {const a = document.querySelectorAll('.invoice-hours-summary'); return {overflow:document.documentElement.scrollWidth>innerWidth, first:a[0].getBoundingClientRect().toJSON(),second:a[1].getBoundingClientRect().toJSON()};});
    if (result.overflow || (width>600 ? result.second.left <= result.first.left : result.second.top <= result.first.top)) throw Error(JSON.stringify(result));
    console.log(width, 'OK');
    if(width===390 || width===1440) await page.screenshot({path:`tmp/pdfs/editor-resumen-${width}.png`,fullPage:true});
    await page.close();
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
