import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {CAPITULOS_H,sourceNoticeH} from '../js/theory-h-source-index.js';
import {theoryGraphicG,DESCRIPCIONES_H} from '../js/theory-g-graphics.js';
import {PROFUNDIZACION_G} from '../js/theory-g-data.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {TYPES} from '../js/exercises.js';
import {theoryView} from '../js/view.js';
for(let id=1;id<=13;id++){
 test(`H bloque ${id}: fuente visualizada, índice y muestra de original sin atribuciones falsas`,()=>{
  const t=CAPITULOS_H[id],notice=sourceNoticeH(id);
  assert.ok(t&&['I','II'].includes(t.vol)&&t.pdf>0&&t.inicio>0);
  assert.match(notice,/revisión de índice, anclas documentales/);
  assert.match(notice,/NO acredita la lectura científica/);
  assert.ok(theoryView(id).includes(notice));
  assert.ok(t.muestra.includes('–')&&!notice.includes('<script>'));
 });
 test(`H bloque ${id}: SVG con texto alternativo explicativo`,()=>{
  const svg=theoryGraphicG(id);
  assert.ok(DESCRIPCIONES_H[id].length>=70);
  assert.match(svg,new RegExp(`aria-describedby="svg-h-desc-${id}"`));
  assert.match(svg,new RegExp(`<desc id="svg-h-desc-${id}">`));
  assert.match(svg,/Descripción del esquema:/);
  assert.doesNotMatch(svg,/<script\b|onload=|onerror=|javascript:/i);
 });
}
test('H integración inmutable: 13 bloques, 60 motores y 192 tipos',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(Object.values(PROFUNDIZACION_G).reduce((s,x)=>s+x.length,0),68);
});
test('H recursos de PWA y precarga accesibles localmente',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115j-20261129/);
 const assets=[...sw.matchAll(/"\.\/([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(assets).size,assets.length);
 for(const a of assets)assert.ok(existsSync(new URL(`../${a}`,import.meta.url)),a);
 assert.ok(assets.includes('js/theory-h-source-index.js'));
});
test('H estilos focos, movimiento reducido, modo oscuro y skip link',()=>{
 const css=readFileSync(new URL('../css/styles.css',import.meta.url),'utf8');
 const view=readFileSync(new URL('../js/view.js',import.meta.url),'utf8');
 const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
 assert.ok(css.includes('.skip-to-content:focus'));
 assert.ok(css.includes('body[data-theme="oscuro"] .btn-primary'));
 assert.ok(view.includes('href="#contenido-principal"'));
 assert.ok(view.includes('tabindex="-1"'));
 assert.ok(app.includes('aria-current="page"'));
 assert.ok(!app.includes('role="tab"'));
});
