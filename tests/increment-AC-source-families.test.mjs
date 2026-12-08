import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {newExercise,TYPES,checkAnswer} from '../js/exercises.js';
import {FAMILIAS_AC,familyForAC,sourceOracleAC,sourceRowsAC,renderScientificAC,printSourceComparisonAC} from '../js/contraste-ac.js';
import {buildExercisePrintSheet} from '../js/print.js';
import {TOOLS,BLOCKS} from '../js/catalog.js';
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const near=(a,b)=>{assert.equal(typeof a,'number');assert.ok(Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b)),`${a} differs from ${b}`)};
const g=9.81,pi=Math.PI;
const dataProny=()=>{
 const force=.87*g,torque=force*.955,omega=2*pi*4000/60,output=torque*omega,indicated=output/.85,pressure=12*g*10000;
 return {force,torque,omega,output,indicated,loss:indicated-output,pressure,displacement:indicated/(pressure*4000/60)*1e6};
};
const formulas=[
 ['B11-P10',{ 'k-min':-34,'k-max':5,'coef-const':5,'coef-s2':3,'fila-s1':34/3,'estable':'SI'}],
 ['B11-P12',{'bloques-serie':6,'bloques-paralelo':10,'bloques-lazo':10/3.5,'bloques-error':1/3.5,'bloques-retro':2.5}],
 ['B12-P19',{'prony-peso':dataProny().force,'prony-par':dataProny().torque,'prony-omega':dataProny().omega,'prony-potencia':dataProny().output,'prony-indicada':dataProny().indicated,'prony-perdidas':dataProny().loss,'prony-presion':dataProny().pressure,'prony-cilindrada':dataProny().displacement}],
 ['B12-P4',{'bomba-foco-caliente':1220,'bomba-cop-frigorifico':1000/300,'bomba-cop-bomba':1220/300,'bomba-trabajo':300,'bomba-perdida':80}],
 ['B13-P2',{'r-resistencia':10,'r-intensidad':22,'r-potencia-activa':4840,'r-potencia-reactiva':0}],
 ['B13-P3',{'rl-impedancia':Math.hypot(10,10),'rl-intensidad':220/Math.hypot(10,10),'rl-potencia-activa':2420,'rl-potencia-reactiva':2420,'rl-desfase':45}],
 ['B13-P4',{'rc-impedancia':Math.hypot(10,10),'rc-intensidad':220/Math.hypot(10,10),'rc-potencia-activa':2420,'rc-potencia-reactiva':-2420,'rc-desfase':-45}]
];
for(const [fid,samples] of formulas){
 const fam=FAMILIAS_AC.find(x=>x.id===fid);assert.ok(fam);
 for(const [suffix,answer] of Object.entries(samples)){
  const id= (TYPES.find(t=>t.id===fam.prefix+suffix)||TYPES.find(t=>t.id===fam.prefix.replace(/(bloques-|prony-|bomba-|rl-|rc-|r-)$/,'')+suffix))?.id;
  test(`AC contraste independiente ${fid} · ${suffix}`,()=>{
   const type=TYPES.find(t=>t.id===id);assert.ok(type);
   const ex=newExercise(id,0);assert.equal(familyForAC(ex.kind)?.id,fid);
   if(typeof answer==='number')near(ex.answer,answer);else assert.equal(ex.answer,answer);
   assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
   const html=renderScientificAC(ex.kind,esc,false);
   assert.match(html,/Condiciones de validez/);
   assert.doesNotMatch(html,/<table>/); // no answers before guided reveal
   assert.match(renderScientificAC(ex.kind,esc,true),/<table>/);
   assert.match(buildExercisePrintSheet(ex,{reveal:false}),/Procedimiento y cálculos/);
   assert.doesNotMatch(buildExercisePrintSheet(ex,{reveal:false}),/Contraste con el problema de referencia/);
   assert.match(buildExercisePrintSheet(ex,{reveal:true}),/Contraste con el problema de referencia/);
  });
 }
}
for(const f of FAMILIAS_AC){
 test(`AC fuente separada de variante didáctica ${f.id}`,()=>{
  const id=TYPES.find(t=>familyForAC(t.id)?.id===f.id).id;
  const ex=newExercise(id,1);
  assert.ok(ex.sourceType==='ADAPTADO');
  const text=printSourceComparisonAC(ex,esc);
  assert.match(text,/Esta semilla es una adaptación/);
  assert.doesNotMatch(text,/<table>/);
  const html=renderScientificAC(ex.kind,esc,true,ex.seed);assert.doesNotMatch(html,/<table>/);
  assert.match(html,/Esta variante es una adaptación/);
  assert.ok(f.pages&&f.leaf&&f.problem>0);
  const rows=sourceRowsAC(f);assert.ok(rows.length>=1);
 });
}
test('AC Prony: el redondeo del libro se distingue del cálculo físico completo',()=>{
 const o=sourceOracleAC('B12-P19');for(const [k,v] of Object.entries(dataProny()))near(o[k],v);
 assert.ok(o.output>3413.86&&o.output<3414.3);
 assert.ok(o.displacement>51&&o.displacement<51.3);
});
test('AC Routh: el intervalo se obtiene de las condiciones de la primera columna',()=>{
 const o=sourceOracleAC('B11-P10');assert.equal(o.kMin,-34);assert.equal(o.kMax,5);near(o.firstRowAtZero,(3*13-(5-0))/3);
 for(const k of [-40,-34,-10,0,4.99,5,10]){
  const s1=(34+k)/3;const last=5-k;
  const stable=3>0&&13>0&&s1>0&&last>0;
  assert.equal(stable,k>-34&&k<5);
 }
});
for(const id of ['B13-P3','B13-P4'])test(`AC reactancias físicas y potencias con signos correctos ${id}`,()=>{
 const o=sourceOracleAC(id);const X=id==='B13-P3'?2*pi*50*.032:1/(2*pi*50*318e-6);
 near(o.X,X);near(o.I,220/Math.hypot(10,X));near(o.P,o.I*o.I*10);
 assert.equal(Math.sign(o.Q),id==='B13-P3'?1:-1);
 assert.ok(Math.abs(o.P-o.rounded.P)<15);
});
test('AC cartera 13/60/192 y precarga completa, claves locales intactas',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.ok(assets.includes('./js/contraste-ac.js'));assert.equal(new Set(assets).size,assets.length);
 for(const a of assets)if(a!=='./')assert.ok(existsSync(new URL('../'+a.slice(2),import.meta.url)),a);
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115bb-20261208'/);
 assert.match(sw,/const VERSION='techcalc-v115bc-20261208'/);
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/techcalc\.v101\./);
 assert.equal(formulas.reduce((acc,[,f])=>acc+Object.keys(f).length,0),38);
});
