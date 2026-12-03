import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {FAMILIAS_S,INDICE_S,renderFamilyS} from '../js/trazabilidad-s.js';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const close=(a,b,tol=1e-9)=>Math.abs(a-b)<=tol*Math.max(1,Math.abs(b));
const source=JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_S/SOLUCIONES_COMPLETAS_4_FAMILIAS_S.json',import.meta.url),'utf8'));
const summary=JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_S/RESUMEN_AUDITORIA_S.json',import.meta.url),'utf8'));
const find=(id)=>source.flatMap(f=>f.subresults).find(r=>r.id===id);
for(const f of source){
 test(`S familia fuente identificada: ${f.id} (${f.source_pdf_sheets.join(',')})`,()=>{
  assert.ok(FAMILIAS_S.some(x=>x.id===f.id));
  assert.equal(f.source_volume,'II');
  assert.ok(f.source_pdf_sheets.length>=1);
  assert.ok(f.types.every(t=>TYPES.some(ex=>ex.id===t)));
  assert.ok(f.limitations.length>50);
  assert.match(f.status,/NO CERTIFICACIÓN LITERAL|ADVERTENCIA|DISCREPANCIA|POTENCIA GLOBAL/);
 });
 for(const row of f.subresults){
  test(`S subapartado de fuente con fórmula, unidades y resultado: ${row.id}`,()=>{
   assert.ok(Number.isFinite(row.value));assert.ok(row.formula.length>3);assert.ok(row.unit);
   const fromjs=FAMILIAS_S.find(x=>x.id===f.id).subresults.find(x=>x.id===row.id);
   assert.ok(fromjs);assert.ok(close(row.value,fromjs.value));
   if(row.printed!==null){assert.ok(row.tolerance>=0);assert.ok(Math.abs(row.value-row.printed)<=row.tolerance,`${row.id} resultado sin tolerancia del libro`)}
  });
 }
}
const pi=Math.PI,D=.03,L=.05,p=8e5,n=8,e=.85,A=pi*D**2/4,Ar=pi*(D**2-.01**2)/4;
test('S mecanismos: balance completo de potencia y las dos sustituciones motriz/conducida',()=>{
 assert.ok(close(find('B7-P3-1i').value,3));
 assert.ok(close(find('B7-P3-1n').value,1000));
 assert.ok(close(find('B7-P3-1M').value,1350));
 assert.ok(close(find('B7-P3-1P2').value,e/.85*.9*find('B7-P3-1P1').value));
 assert.ok(close(find('B7-P3-2').value,15));
 assert.ok(close(find('B7-P3-3').value,15));
});
test('S neumática simple: 9 bar absolutos, dos modelos de potencia inequivalentes',()=>{
 assert.ok(close(find('B8-P1-QN').value,9*A*L*n*1000));
 assert.ok(close(find('B8-P1-P1').value,e*p*A*L*n/60));
 const net=e*(p*A-50)*L*n/60;
 assert.ok(close(find('B8-P1-Pnet').value,net));
 assert.ok(find('B8-P1-P1').value>net);
});
test('S neumática doble: avance, retorno, consumo y potencia de ambas carreras',()=>{
 assert.ok(close(find('B8-P2-Fa0').value,p*A));
 assert.ok(close(find('B8-P2-Fr0').value,p*Ar));
 assert.ok(find('B8-P2-Fr0').value<find('B8-P2-Fa0').value);
 const Q=(A+Ar)*L*n;
 assert.ok(close(find('B8-P2-Q').value,Q*1e6));
 assert.ok(close(find('B8-P2-P1').value,e*p*Q/60));
});
test('S acero: el libro y el modelo alternativo predicen deformaciones permanentes distintas',()=>{
 const s=263000/(pi*45**2/4);const Young=207000;
 assert.ok(close(find('B9-P2-residual-linear').value,300*(.001-s/Young)));
 assert.ok(close(find('B9-P2-residual-book').value,300*(.001-130/Young)));
 assert.ok(find('B9-P2-residual-book').value>find('B9-P2-residual-linear').value);
 assert.ok(close(find('B9-P2-Fseg').value,130*pi*45**2/4/1.8));
 assert.ok(find('B9-P2-Fseg').value<find('B9-P2-Fmax').value);
});
test('S interfaz: 25 tipos asociados, solución cerrada y sin revelar antes del ejercicio',()=>{
 assert.equal(Object.keys(INDICE_S).length,25);
 for(const [kind,family] of Object.entries(INDICE_S)){
  const hidden=renderFamilyS(kind,esc,false),shown=renderFamilyS(kind,esc,true);
  assert.match(hidden,/Soluciones ocultas/);assert.doesNotMatch(hidden,/class="family-s-scroll"/);
  assert.match(shown,/role="region"/);assert.match(shown,/<caption>/);
  assert.match(shown,/scope="row"/);assert.match(shown,/scope="col"/);
  assert.ok(shown.includes(family));
 }
 assert.equal(renderFamilyS('libro-f-b13-rl-desfase',esc,true),'');
 assert.equal(renderFamilyS('no-existe',esc,false),'');
});
test('S integración: no filtra soluciones, preserva catálogo y almacenamiento',()=>{
 const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 const storage=readFileSync(new URL('../js/storage.js',import.meta.url),'utf8');
 const styles=readFileSync(new URL('../css/styles.css',import.meta.url),'utf8');
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.ok(app.includes('renderFamilyS(ex.kind,esc, Boolean(state.guided||state.practiceMode'));
 assert.match(storage,/techcalc\.v101\./);assert.match(styles,/\.evidencia-s summary:focus-visible/);
 assert.match(styles,/@media print\s*\{\.evidencia-s/);
});
test('S PWA R→S: precarga, rutas, caché y almacenamiento sin cambios',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 assert.match(sw,/techcalc-v115q-20261130/);
 const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.ok(assets.includes('./js/trazabilidad-s.js'));
 for(const f of assets){if(f==='./')continue;assert.ok(existsSync(new URL('../'+f.slice(2),import.meta.url)),f)}
});
test('S auditoría y licencias: mantener 216 hojas, 492 ficheros, 68 bibliografías sin adjudicar permisos',()=>{
 assert.equal(summary.base_zip_count,432);
 assert.equal(summary.original_subresults_checked,37);
 assert.equal(summary.families_mathematically_closed,3);
 assert.equal(summary.families_with_unresolved_model_discrepancy,1);
 assert.equal(summary.certifications_literal,0);
 assert.equal(summary.scientific_licences_verified,0);
 const checks=[['auditorias/datos/auditoria_R/MAPA_216_R.csv',217],['auditorias/datos/auditoria_R/INTEGRIDAD_492_R.csv',493],['auditorias/datos/auditoria_R/BIBLIOGRAFIA_68_R.csv',69]];
 for(const [file,count] of checks){assert.equal(readFileSync(new URL('../'+file,import.meta.url),'utf8').trim().split(/\r?\n/).length,count)}
 assert.ok(!existsSync(new URL('../Libro_volumen_1.pdf',import.meta.url)));
});
// Asociar los siete apartados de poleas y los doce del bloque 8 con los resultados de los modelos completos.
const kinds={
 'libro-e-b7-ratio':'B7-P3-1i','libro-e-b7-rpm':'B7-P3-1n','libro-e-b7-torque':'B7-P3-1M',
 'libro-e-b7-power-in':'B7-P3-1P1','libro-e-b7-power-out':'B7-P3-1P2','libro-e-b7-output-1500':'B7-P3-2','libro-e-b7-output-675':'B7-P3-3',
 'libro-e-b8-single-force-ideal':'B8-P1-F0','libro-e-b8-single-force-real':'B8-P1-F1','libro-e-b8-single-volume':'B8-P1-V',
 'libro-e-b8-single-flow':'B8-P1-Q','libro-e-b8-single-normal':'B8-P1-QN','libro-e-b8-single-power':'B8-P1-P1',
 'libro-e-b8-double-advance':'B8-P2-Fa0','libro-e-b8-double-return':'B8-P2-Fr0','libro-e-b8-double-force-real':'B8-P2-Fr1',
 'libro-e-b8-double-volume':'B8-P2-V','libro-e-b8-double-flow':'B8-P2-Q','libro-e-b8-double-normal':'B8-P2-QN',
 'libro-e-b9-area':'B9-P2-A','libro-e-b9-stress':'B9-P2-s1','libro-e-b9-elongation':'B9-P2-ext1','libro-e-b9-length':'B9-P2-L1',
};
for(const [kind,id] of Object.entries(kinds)){
 test(`S ejercicio reformulado cotejado frente a solución global: ${kind}`,()=>{
  const ex=newExercise(kind,0);
  const expected=find(id);
  const unitFactor=kind==='libro-e-b8-single-volume'?1e-3:kind==='libro-e-b8-single-flow'?1e-3:kind==='libro-e-b8-double-volume'?1e-3:kind==='libro-e-b8-double-flow'?1e-3:1;
  assert.ok(close(Number(ex.answer),expected.value*unitFactor),`${kind}: ${ex.answer} vs ${expected.value} ${expected.unit}`);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
 });
}
