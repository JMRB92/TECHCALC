import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {motorElectrical,motorStart,motorQuadratic} from '../js/motors4.js';
import {advancedForm} from '../js/advanced-ui.js';
import {FAMILIAS_AD,scientificOracleAD,brushMotorResultsAD,brushMotorRowsAD,renderScientificAD,printSourceComparisonAD} from '../js/cotejo-ad.js';
import {newExercise,TYPES} from '../js/exercises.js';
import {TOOLS,BLOCKS} from '../js/catalog.js';
import {buildExercisePrintSheet} from '../js/print.js';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function close(a,b,tol=1e-10){assert.ok(Number.isFinite(a));assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),`${a} vs ${b}`);}
const docs=['./js/cotejo-ad.js','./js/motors4.js'];
test('AE conserva 13 bloques, 60 herramientas, 192 tipos y referencias originales',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(FAMILIAS_AD.length,8);
 assert.ok(docs.every(f=>existsSync(new URL('../'+f.slice(2),import.meta.url))));
});
test('AE lee literalmente la rama B del original: 1 V por escobilla y 2 V total',()=>{
 const o=scientificOracleAD('B4-P3'),r=brushMotorResultsAD();
 close(o['corriente-n-escobillas'],10);close(o['corriente-a-escobillas'],218/.3);
 close(o['res-arranque-escobillas'],10.6);
 close(r.nominal,10);close(r.starting,218/.3);close(r.limit,20);close(r.external,10.6);
 assert.equal(r.brushTotal,2);
 const rows=brushMotorRowsAD().map(r=>r.join(' · ')).join('\n');
 assert.match(rows,/10,6/);assert.match(rows,/726,666/);assert.match(rows,/1 V por escobilla/);
});
test('AE compara las dos ramas A/B y evita aplicar 6,3 Ω de A al límite B de 20 A',()=>{
 const o=scientificOracleAD('B4-P3');
 close(o['corriente-n'],(220-215)/.3);close(o['corriente-a'],220/.3);
 close(o['res-arranque'],6.3);
 const a=motorStart({U:220,R:.3,brush:0,maxI:2*o['corriente-n']});
 const b=motorStart({U:220,R:.3,brush:2,maxI:2*o['corriente-n-escobillas']});
 close(a.raw,6.3);close(b.raw,10.6);
 assert.ok(b.raw>a.raw);
});
test('AE el modelo de escobillas recorre los cálculos de intensidad y FEM sin reinterpretar 2 V como 4 V',()=>{
 close(motorElectrical({kind:'serie',U:220,I:10,Ra:.2,Rs:.1,brush:2}).raw,215);
 close(motorElectrical({kind:'serie',U:220,I:(220-215)/.3,Ra:.2,Rs:.1,brush:0}).raw,215);
});
for(const [id,p] of [
 ['sin escobillas', {brushTotal:0}], ['escobillas originales', {brushTotal:2}],
 ['escobillas 1 V total',{brushTotal:1}], ['tensión 240 V',{U:240,E:220,brushTotal:2}],
 ['resistencias ajustadas',{Ra:.4,Rs:.1,brushTotal:1}]
])test(`AE oráculo con escobillas independiente (${id})`,()=>{
 const x={U:220,E:215,Ra:.2,Rs:.1,brushTotal:2,startFactor:2,...p},r=brushMotorResultsAD(x);
 close(r.nominal,(x.U-x.E-x.brushTotal)/(x.Ra+x.Rs));
 close(r.starting,(x.U-x.brushTotal)/(x.Ra+x.Rs));
 close(r.external,(x.U-x.brushTotal)/(2*r.nominal)-(x.Ra+x.Rs));
});
for(const bad of [{U:0},{U:215},{U:220,E:219,brushTotal:2},{Ra:0},{Rs:-1},{brushTotal:-1},{startFactor:0},{U:Infinity},{E:NaN}])
 test(`AE rechaza caso no físico ${JSON.stringify(bad)}`,()=>assert.throws(()=>brushMotorResultsAD(bad)));
test('AE tabla de ambas ramas solo aparece en la semilla original y después de revelar',()=>{
 const kind='libro-d-corriente-n';
 const original=newExercise(kind,0);
 const hidden=renderScientificAD(kind,esc,false,0);
 assert.doesNotMatch(hidden,/726,666/);assert.doesNotMatch(hidden,/10,6/);
 const revealed=renderScientificAD(kind,esc,true,0);
 assert.match(revealed,/726,666/);assert.match(revealed,/10,6/);assert.match(revealed,/p. 87–89/);
 const adapted=renderScientificAD(kind,esc,true,1);
 assert.doesNotMatch(adapted,/726,666/);
 assert.doesNotMatch(buildExercisePrintSheet(original,{reveal:false}),/726,666/);
 const printed=buildExercisePrintSheet(original,{reveal:true});assert.match(printed,/726,666/);assert.match(printed,/10,6/);
 const adaptedPrinted=buildExercisePrintSheet(newExercise(kind,1),{reveal:true});assert.doesNotMatch(adaptedPrinted,/726,666/);
 assert.match(printSourceComparisonAD(original,esc),/caída/);
});
for(const [label,a,b,c,expected] of [
 ['normal',1,-5,6,[2,3]],['escalado alto',1e200,-5e200,6e200,[2,3]],
 ['escalado bajo',1e-200,-5e-200,6e-200,[2,3]],
 ['coeficientes cerca del límite',1e308,-2e307,-3e307,[(.2-Math.sqrt(1.24))/2,(.2+Math.sqrt(1.24))/2]]
])test(`AE cuadrática estable con ${label}`,()=>{
 const r=motorQuadratic({a,b,c,minI:0,maxI:'1000000'});
 const roots=r.raw.split(' / ').map(Number);
 assert.equal(roots.length,2);roots.forEach((v,i)=>close(v,expected[i],2e-8));
 assert.doesNotMatch(r.steps.join(' '),/Infinity|NaN/);
 assert.match(r.steps.join(' '),/normaliza/);
});
for(const input of [{a:1,b:0,c:1},{a:0,b:2,c:3},{a:1e-308,b:1e308,c:1}])
 test(`AE cuadrática rechaza valores imposibles o mal condicionados ${JSON.stringify(input)}`,()=>assert.throws(()=>motorQuadratic({...input,minI:0,maxI:100})));
for(const s of Array.from({length:16},(_,i)=>i))
 test(`AE no se altera la respuesta del ejercicio original o adaptado, semilla ${s}`,()=>{
  const ex=newExercise('libro-d-corriente-n',s);
  assert.ok(Number.isFinite(ex.answer));
  const src=renderScientificAD(ex.kind,esc,true,s);
  if(s%4===0) assert.match(src,/escobillas/);
  else assert.doesNotMatch(src,/726,666/);
 });

test('AE formularios de motor y arranque advierten caída TOTAL, no por escobilla',()=>{
 for(const id of ['motorcc4','arranque4']){
  const form=advancedForm(id,id==='arranque4'?{U:'220',R:'.3',maxI:'20',brush:'2'}:{kind:'serie',U:'220',I:'10',Ra:'.2',Rs:'.1',brush:'2'});
  assert.match(form,/TOTAL en escobillas/);
 }
 assert.match(advancedForm('arranque4',{U:'220',R:'.3',maxI:'20',brush:'2'}),/dos escobillas de 1 V/);
});
