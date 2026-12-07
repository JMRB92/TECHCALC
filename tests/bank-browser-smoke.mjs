import {chromium,devices} from 'playwright';
import assert from 'node:assert/strict';
const url='http://127.0.0.1:8765/';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
async function check(context,label) {
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url+'#banco',{waitUntil:'networkidle',timeout:30000});
 await page.locator('#bank-origin').waitFor({timeout:15000});
 const original=await page.locator('.bank-result-count').innerText();
 assert.match(original,/447 modalidades\/fichas disponibles/,label+' total incorrecto: '+original);
 await page.locator('#bank-origin').selectOption('cotejados');
 const filtered=await page.locator('.bank-result-count').innerText();
 assert.match(filtered,/16 modalidades\/fichas disponibles/,label+' originales no filtrados: '+filtered);
 const link=page.locator('a[href="#banco/caso/TC-LIB-II-103-09"]');
 await link.waitFor({timeout:10000});
 await link.click();
 await page.locator('.bank-workspace').waitFor({timeout:15000});
 const detail=await page.locator('.bank-problem').innerText();
 assert.match(detail,/Circuito RC: intensidad eficaz/);
 const button=page.locator('[data-action="bank-all"]');
 await button.click();
 const result=await page.locator('.bank-workspace').innerText();
 assert.match(result,/15,5487713/,'No aparece resolución numérica');
 await page.screenshot({path:'browser-'+label+'.png',fullPage:true});
 assert.deepEqual(errors,[],'Errores JavaScript en '+label+': '+errors.join('; '));
 console.log(label+' OK: '+original+' | '+filtered+' | cálculo visible');
 await page.close();
}
try{
 await check(await browser.newContext({viewport:{width:1366,height:900}}),'desktop');
 await check(await browser.newContext({...devices['Pixel 7']}),'mobile');
}finally{await browser.close();}
