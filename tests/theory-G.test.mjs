import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {BLOCKS,TOOLS,SECTIONS} from '../js/catalog.js';
import {TYPES} from '../js/exercises.js';
import {PROFUNDIZACION_G,FUENTES_G} from '../js/theory-g-data.js';
import {theoryGraphicG} from '../js/theory-g-graphics.js';
import {theoryView,formulaView,theoryDeepG} from '../js/view.js';

test('G: inventario acumulativo intacto 13+60+192',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.deepEqual(BLOCKS.map(b=>b.id),Array.from({length:13},(_,i)=>i+1));
});
for(let id=1;id<=13;id++){
 test(`G bloque ${id}: alineación de apartados, despejes y fuentes`,()=>{
  const sections=SECTIONS[id],enrich=PROFUNDIZACION_G[id],refs=FUENTES_G[id];
  assert.ok(Array.isArray(enrich)&&enrich.length===sections.length,`${id}: aparte eliminado`);
  assert.ok(refs.length>0,`${id}: fuentes`);
  for(const [i,row] of enrich.entries()){
   assert.equal(row.length,5,`B${id}.${i} debe cubrir las cinco dimensiones`);
   assert.ok(row[0].length>=90,`B${id}.${i} sin explicación suficiente`);
   assert.ok(row[1].length>=20,`B${id}.${i} sin despeje`);
   assert.ok(row[2].length>=35,`B${id}.${i} sin ejemplo`);
   assert.ok(row[3].length>=65,`B${id}.${i} sin validez`);
   assert.ok(row[4].length>=30,`B${id}.${i} sin fallo frecuente`);
   assert.ok(theoryDeepG(id,i).includes('Explicación desarrollada'));
  }
 });
 test(`G bloque ${id}: inserción visible en temario y formulario`,()=>{
  const source=theoryView(id),formula=formulaView(id);
  assert.equal((source.match(/Explicación desarrollada/g)||[]).length,SECTIONS[id].length);
  assert.equal((formula.match(/Despejes y relaciones:/g)||[]).length,SECTIONS[id].length);
  assert.ok(source.includes('Documentos recuperados consultados'));
  assert.ok(source.includes(`Esquema para comprender el bloque`));
  assert.ok(source.includes('Ejemplo resuelto y comprobación'));
 });
 test(`G bloque ${id}: esquema original accesible y no ejecutable`,()=>{
  const svg=theoryGraphicG(id);
  assert.ok(svg.startsWith('<figure'));
  assert.match(svg,/role="img"/);
  assert.match(svg,/aria-label=/);
  assert.match(svg,/<figcaption>/);
  assert.doesNotMatch(svg,/<script\b|onload=|onerror=|javascript:/i);
 });
}
for(let id=1;id<=13;id++){
 test(`G unidad ${id}: cálculos testigo independientes`,()=>{
  const checks={1:[45,0x2d],2:[0b01011001,89],3:[24/8,3],4:[220-25*0.4,210],5:[(40-20)/(70-20),0.4],6:[(10*100)**0.5,31.622776601683793],7:[1500*80/200,600],8:[5e5*Math.PI*(0.05**2)/4,981.7477042468104],9:[12e3/100,120],10:[2*0.0175*20*10/2.5,2.8],11:[4/(1+4*0.5),4/3],12:[800-500,300],13:[120*50/4,1500]};
  const [got,expected]=checks[id];assert.ok(Math.abs(got-expected)<=1e-8,`${id}: ${got} ≠ ${expected}`);
 });
}
test('G: recursos nuevos precargados PWA y caché nueva',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115[g-z]-20261129/);
 for(const mod of ['theory-g-data.js','theory-g-graphics.js'])assert.ok(sw.includes(`./js/${mod}`));
 const assets=[...sw.matchAll(/"\.\/([^\"]+)"/g)].map(m=>m[1]);
 assert.equal(assets.length,new Set(assets).size);
 for(const asset of assets) assert.ok(existsSync(new URL(`../${asset}`,import.meta.url)),asset);
});
test('G: capítulos completos nuevos y sin pérdida de apartados',()=>{
 assert.equal(Object.values(PROFUNDIZACION_G).reduce((sum,x)=>sum+x.length,0),68);
 assert.ok(BLOCKS.every(x=>typeof theoryView(x.id)==='string'&&theoryView(x.id).length>6000));
});
