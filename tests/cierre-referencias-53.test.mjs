import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {EJEMPLOS_COTEJADOS_H,sourceNoticeH} from '../js/theory-h-source-index.js';

const documentary=TYPES.filter(t=>t.sourcePage);
const fullReference=/^Volumen (I|II) · p\. (\d+) \(PDF, hoja (\d+)\) · problema ([^\s].*)$/;

test('Las 53 referencias de origen cubren exactamente 153 modalidades y folios físicos',()=>{
 assert.equal(documentary.length,153);
 assert.equal(new Set(documentary.map(t=>t.sourcePage)).size,53);
 assert.equal(TYPES.length,192);
 assert.equal(new Set(TYPES.map(t=>t.id)).size,192);
 for(const t of documentary){
  const m=fullReference.exec(t.sourcePage);
  assert.ok(m,'Referencia no estructurada: '+t.id);
  const page=Number(m[2]),sheet=Number(m[3]),max=m[1]==='I'?92:124;
  assert.ok(sheet>=1&&sheet<=max,t.id+': hoja PDF fuera del libro');
  // Los PDF son escaneos a doble página: las páginas impresas están emparejadas.
  assert.ok(page===2*sheet-2||page===2*sheet-1,
    t.id+': página impresa '+page+' no coincide con la hoja '+sheet);
 }
});
test('Las 153 modalidades sobreviven a 32 semillas sin errores, NaN ni pérdida de procedencia',()=>{
 let checked=0;
 for(const t of documentary)for(let seed=0;seed<32;seed++){
  const ex=newExercise(t.id,seed);
  assert.equal(ex.sourcePage,t.sourcePage,t.id+' @ '+seed);
  assert.equal(ex.kind,t.id);
  assert.ok(['ORIGINAL_REFORMULADO','ADAPTADO'].includes(ex.sourceType),t.id+' @ '+seed);
  assert.ok(ex.prompt?.trim()&&ex.steps?.length>0,t.id+' @ '+seed);
  assert.ok(Number.isFinite(ex.tolerance)&&ex.tolerance>=0,t.id+' @ '+seed);
  if(typeof ex.answer==='number')assert.ok(Number.isFinite(ex.answer),t.id+' @ '+seed);
  else assert.ok(typeof ex.answer==='string'&&ex.answer.length>0,t.id+' @ '+seed);
  checked++;
 }
 assert.equal(checked,4896);
});
test('B5: ejemplo del original p.126 está en teoría y no cambia la semilla histórica',()=>{
 const old=newExercise('palanca5',0);
 assert.equal(old.answer,60,'Conservar respuesta histórica de palanca5 semilla 0');
 assert.equal(old.sourcePage,undefined);
 const cases=EJEMPLOS_COTEJADOS_H[5];
 assert.ok(cases.some(c=>c.fuente.includes('p. 126')));
 assert.ok(cases.some(c=>c.fuente.includes('p. 148–149')));
 assert.ok(sourceNoticeH(5).includes('33,33 % líquido'));
 assert.ok(Math.abs((63.5-60)/(63.5-53)-1/3)<1e-12);
 assert.equal(TYPES.filter(t=>t.id==='palanca5').length,1);
});

test('Evitar contabilizar dos veces problemas continuados en páginas distintas',()=>{
 const groups=new Map();
 for(const t of documentary){
  const [,volume,, ,problem]=fullReference.exec(t.sourcePage);
  const key=t.block+'|'+volume+'|'+problem;
  const set=groups.get(key)||new Set();set.add(t.sourcePage);groups.set(key,set);
 }
 assert.equal(groups.size,44,'53 referencias de páginas no son 53 problemas independientes');
 assert.equal([...groups.values()].filter(s=>s.size>1).length,8,
  'Ocho problemas continúan en varias páginas y no deben duplicarse');
});
test('No generar enunciados idénticos entre modalidades diferentes',()=>{
 const samples=new Map();
 for(const t of TYPES)for(let seed=0;seed<8;seed++){
  const ex=newExercise(t.id,seed),key=ex.prompt.trim().replace(/\s+/g,' ');
  const previous=samples.get(key);
  assert.ok(!previous||previous===t.id,
   'Enunciado duplicado entre '+previous+' y '+t.id);
  samples.set(key,t.id);
 }
});


test('B11: dos problemas de Routh p136 documentados sin alterar el generador',()=>{
 const legacy=newExercise('routh11',0);
 assert.equal(legacy.answer,'ESTABLE','No cambiar respuesta histórica de routh11 semilla 0');
 assert.equal(checkAnswer(legacy,'ESTABLE').correct,true);
 const cases=EJEMPLOS_COTEJADOS_H[11];
 assert.equal(cases.length,2);
 assert.ok(cases.every(c=>c.fuente.includes('p. 136')));
 assert.ok(sourceNoticeH(11).includes('s³−5s+1'));
 const p9=s=>s**3+2*s**2-s-2;
 for(const root of [-2,-1,1])assert.equal(p9(root),0);
 const p8=s=>s**3-5*s+1;
 assert.ok(p8(0)>0&&p8(1)<0&&p8(2)<0&&p8(3)>0);
 assert.equal(TYPES.filter(t=>t.id==='routh11').length,1);
});
