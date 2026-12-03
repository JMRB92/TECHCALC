import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {PROFUNDIZACION_G} from '../js/theory-g-data.js';
import {COTEJO_M} from '../js/trazabilidad-m.js';
import {COTEJO_N,renderEvidenceN} from '../js/trazabilidad-n.js';
const read=name=>readFileSync(new URL('../auditorias/datos/auditoria_N/'+name,import.meta.url),'utf8').replace(/^\ufeff/,'');
const snapshot=JSON.parse(read('SEMILLAS0_192_N.json'));
const summary=JSON.parse(read('RESUMEN_N.json'));
const library=JSON.parse(read('LIBROS_ORIGINALES_N.json'));
const csvRows=name=>read(name).trim().split(/\r?\n/);
const snap=new Map(snapshot.map(e=>[e.id,e]));
for(const type of TYPES){
 test(`N integridad de ejercicio y unidad: ${type.id}`,()=>{
  const ex=newExercise(type.id,0),b=snap.get(type.id);
  assert.ok(b);
  assert.equal(ex.answer,b.answer);
  assert.equal(ex.unit||'',b.unit);
  if(type.id==='libro-suma'){
   // Corrección documentada del formato original: el libro usa seis bits por operando.
   assert.equal(ex.prompt,'Suma 010001 + 011011. Escribe el resultado binario completo.');
  }else if(/^libro-f-b13-(rl|rc)-/.test(type.id)){
   assert.match(ex.prompt,/Hipótesis de redondeo/);
   assert.match(ex.steps.join(' '),/COMPROBACIÓN FÍSICA SIN REDONDEO/);
  }else assert.equal(ex.prompt,b.prompt);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
  assert.equal(Boolean(COTEJO_N[type.id]),Boolean(ex.sourcePage));
  if(ex.sourcePage){
   assert.equal(COTEJO_N[type.id].literal,false);
   assert.equal(Boolean(COTEJO_M[type.id]),true);
   assert.match(renderEvidenceN(type.id,x=>x),/no consta equivalencia literal individual/);
  }
 });
}
for(let f=1;f<=52;f++){
 test(`N relación de familia L-F${String(f).padStart(2,'0')}`,()=>{
  const id=`L-F${String(f).padStart(2,'0')}`;
  const a=Object.values(COTEJO_N).filter(r=>r.familia===id);
  assert.ok(a.length>0);
  assert.ok(a.every(r=>r.hoja>=1&&r.problema));
 });
}
for(let b=1;b<=13;b++){
 test(`N preservación contenidos y teoría B${b}`,()=>{
  assert.ok(BLOCKS.some(r=>r.id===b));
  assert.ok(PROFUNDIZACION_G[b]?.length>0);
 });
}
for(const [mode,expected] of [['rl',2420],['rc',2420]]){
 test(`N circuito ${mode}: se declara origen físico y redondeo sin cambiar respuesta`,()=>{
  const id=`libro-f-b13-${mode}-potencia-activa`;
  const ex=newExercise(id,0);
  assert.equal(ex.answer,expected);
  assert.match(ex.prompt,/Hipótesis de redondeo/);
  assert.match(ex.prompt,mode==='rl'?/L=0,032 H/:/C=318 µF/);
  assert.ok(ex.steps.some(t=>/Los resultados originales|Al redondear/.test(t)));
  assert.equal(COTEJO_N[id].literal,false);
 });
}
test('N reactancias físicas reproducibles, diferentes del modelo simplificado de origen',()=>{
 const XL=2*Math.PI*50*0.032,XC=1/(2*Math.PI*50*318e-6);
 assert.ok(XL>10.05&&XL<10.06);
 assert.ok(XC>10&&XC<10.02);
 assert.ok(220*220*10/(100+XL*XL)<2410);
 assert.ok(220*220*10/(100+XC*XC)>2417);
});
test('N referencia CA: se conserva el signo de Q reactiva',()=>{
 assert.equal(newExercise('libro-f-b13-rl-potencia-reactiva',0).answer,2420);
 assert.equal(newExercise('libro-f-b13-rc-potencia-reactiva',0).answer,-2420);
 assert.equal(newExercise('libro-f-b13-r-potencia-reactiva',0).answer,0);
});
test('N estructura y manifiestos 192/153/52/68/216/492',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(Object.keys(COTEJO_N).length,153);
 assert.ok(csvRows('TIPOS_192_TRAZABILIDAD_N.csv').length>=193);
 assert.ok(csvRows('FAMILIAS_52_N.csv').length>=53);
 assert.ok(csvRows('BIBLIOGRAFIA_68_N.csv').length>=69);
 assert.ok(csvRows('HOJAS_216_INTEGRIDAD_N.csv').length>=217);
 assert.ok(csvRows('HISTORICO_492_N.csv').length>=493);
 assert.ok(csvRows('DISCREPANCIAS_CIENTIFICAS_N.csv').length>=7);
 assert.equal(Object.values(PROFUNDIZACION_G).reduce((a,b)=>a+b.length,0),68);
 assert.equal(summary.tipos_literalmente_certificados,0);
 assert.equal(summary.familias_cotejadas_directamente_n,14);
 assert.equal(library.I.hojas_pdf,92);assert.equal(library.II.hojas_pdf,124);
});
test('N fuentes con libros originales y procedencia honesta',()=>{
 const bib=read('BIBLIOGRAFIA_68_N.csv');
 assert.match(bib,/EJEMPLO PROPIO/);
 const source=read('TIPOS_192_TRAZABILIDAD_N.csv');
 assert.match(source,/REVISIÓN N PENDIENTE/);
 assert.match(source,/DATOS\/MODELO COTEJADOS EN N/);
 const history=read('HISTORICO_492_N.csv');
 assert.ok(!history.includes('DISCREPANCIA'));
});
test('N precarga de trazabilidad y namespace persistente',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 const storage=readFileSync(new URL('../js/storage.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115m-20261129/);
 assert.match(sw,/techcalc-v115n-20261129/);
 assert.match(sw,/\.\/js\/trazabilidad-n\.js/);
 assert.match(storage,/techcalc\.v101\./);
 assert.match(readFileSync(new URL('../js/app.js',import.meta.url),'utf8'),/renderEvidenceN/);
});
