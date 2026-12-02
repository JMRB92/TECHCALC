import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';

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
test('Problema original no duplicado B5 p.126: fase líquida 33,33 % y fuente trazable',()=>{
 const original=newExercise('palanca5',0);
 assert.equal(original.sourcePage,'Volumen I · p. 126 (PDF, hoja 64) · problema 3');
 assert.equal(original.sourceType,'ORIGINAL_REFORMULADO');
 assert.ok(Math.abs(original.answer-100/3)<1e-10);
 assert.ok(original.prompt.includes('53 % A')&&original.prompt.includes('63,5 % A'));
 const adapted=newExercise('palanca5',1);
 assert.equal(adapted.sourcePage,undefined,'Una adaptación no debe reclamar la fuente literal');
 assert.equal(TYPES.filter(t=>t.id==='palanca5').length,1,'No crear otro tipo idéntico');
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


test('Volumen II original p136: problemas de Routh singulares integrados sin crear otro tipo',()=>{
 const ninth=newExercise('routh11',0),eighth=newExercise('routh11',4);
 assert.equal(ninth.sourcePage,'Volumen II · p. 136 (PDF, hoja 69) · problema 9');
 assert.equal(eighth.sourcePage,'Volumen II · p. 136 (PDF, hoja 69) · problema 8');
 for(const ex of [ninth,eighth]){
  assert.equal(ex.answer,'NO ESTABLE');
  assert.equal(ex.sourceType,'ORIGINAL_REFORMULADO');
  assert.equal(checkAnswer(ex,'NO ESTABLE').correct,true);
  assert.equal(checkAnswer(ex,'ESTABLE').correct,false);
 }
 // Problema 9: (s+2)(s-1)(s+1) implica raíces -2,-1,+1.
 const p9=s=>s**3+2*s**2-s-2;
 for(const root of [-2,-1,1])assert.equal(p9(root),0);
 // Problema 8: s³-5s+1 cambia de signo entre (0,1) y (2,3),
 // por tanto tiene al menos dos raíces reales positivas independientes.
 const p8=s=>s**3-5*s+1;
 assert.ok(p8(0)>0&&p8(1)<0&&p8(2)<0&&p8(3)>0);
 assert.equal(TYPES.filter(t=>t.id==='routh11').length,1);
});
