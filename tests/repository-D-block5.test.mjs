import {test} from 'node:test';
import assert from 'node:assert/strict';
import {REPOSITORY_TYPES_D} from '../js/repository-exercises-d.js';
import {newExercise,checkAnswer} from '../js/exercises.js';
const original={};
const coords=[[0,1200,1200],[20,1170,1080],[40,1115,1005],[60,1045,935],[80,945,880],[100,835,835]];
for(const x of [10,30,50,70,90]){
 const i=Math.floor(x/20),d=(x-coords[i][0])/20;
 original['liq-'+x]=coords[i][1]+d*(coords[i+1][1]-coords[i][1]);
 original['sol-'+x]=coords[i][2]+d*(coords[i+1][2]-coords[i][2]);
}
const C=1.2,Ce=.77,Ca=.02,Fe=6.67;
const pro=(C-Ce)/(Fe-Ce),gamma=1-pro,tot=(C-Ca)/(Fe-Ca);
Object.assign(original,{cem20:pro*100,aus20:gamma*100,cemtotal20:tot*100,ferrita20:(1-tot)*100,cemeut20:(tot-pro)*100,perlita20:gamma*100});
const Ci=4.3,cemE=(Ci-2.11)/(6.67-2.11),ausE=1-cemE,cemT=(Ci-.77)/(6.67-.77);
Object.assign(original,{cem21:100*cemE,aus21:100*ausE,'cem2-21':100*cemT,pro21:100*(cemT-cemE),ferrita21:100*(6.67-Ci)/(6.67-.02)});
test('B5: 21 tipos originales contrastados con problemas 4, 20 y 21',()=>{
 const types=REPOSITORY_TYPES_D.filter(t=>t.block===5);assert.equal(types.length,21);
 for(const t of types)assert.match(t.sourcePage,/p\. (127|163|164|165|166|167)/);
 for(const [suffix,ref] of Object.entries(original)){
  const ex=newExercise('libro-d-'+suffix,4);
  assert.ok(Math.abs(ex.answer-ref)<1e-8,`${suffix}: ${ex.answer} vs ${ref}`);
  assert.equal(ex.sourceType,'ORIGINAL_REFORMULADO');
  assert.ok(ex.diagram);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
 }
});
test('B5: 21 preguntas y alternativas reproducibles, sin resultados imposibles',()=>{
 for(const t of REPOSITORY_TYPES_D.filter(t=>t.block===5))for(let seed=0;seed<36;seed++){
  const ex=newExercise(t.id,seed);
  assert.deepEqual(ex,newExercise(t.id,seed));
  assert.ok(Number.isFinite(ex.answer)&&ex.answer>=0);
  assert.equal(ex.sourceType,seed%4===0?'ORIGINAL_REFORMULADO':'ADAPTADO');
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true,`${t.id}-${seed}`);
 }
});
test('B5: eutéctico sólo se calcula para composición 4,30%; las variantes cambian masa no aleación',()=>{
 for(const t of REPOSITORY_TYPES_D.filter(x=>x.block===5&&/21$/.test(x.id)))for(let seed=1;seed<16;seed++){
  const ex=newExercise(t.id,seed);assert.match(ex.prompt,/C₀=4,30/);
  if(seed%4!==0){assert.equal(ex.unit,'g');assert.match(ex.prompt,/base de (200|500|1000) g/);}
 }
});
import {steelEutectoid} from '../js/phases5.js';
test('B5: convención del libro 0,77 y 0,02 separada de la antigua 0,76/0,022',()=>{
 const p=steelEutectoid({C:1.2,model:'libro'});
 assert.ok(Math.abs(p.raw-100*(6.67-1.2)/(6.67-.77))<1e-8);
 assert.match(p.steps[0],/0\.77 %/);
 assert.match(p.extra,/Fe–Fe₃C/);
 const old=steelEutectoid({C:'.76'});assert.equal(Number(old.raw),100);
 assert.throws(()=>steelEutectoid({C:.02,model:'tradicional'}),/entre/);
 const eut=steelEutectoid({C:'.77',model:'libro'});assert.equal(Number(eut.raw),100);
});
