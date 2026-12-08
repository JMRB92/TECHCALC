import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES,newExercise} from '../js/exercises.js';
import {CORPUS,corpusMeta,corpusExercise,corpusSolution,renderCorpusDetail,checkCorpusResponse,corpusPrintHTML} from '../js/bank-corpus.js';
import {bankCards,renderBank,bankInput,bankChange,bankAction,getBankState} from '../js/bank-ui.js';
test('importación íntegra sin duplicar 192 modalidades de TECHCALC',()=>{
 assert.equal(TYPES.length,192);
 assert.equal(CORPUS.length,TYPES.length);
 assert.equal(new Set(CORPUS.map(e=>e.id)).size,192);
 assert.deepEqual(new Set(CORPUS.map(e=>e.id)),new Set(TYPES.map(e=>e.id)));
 assert.equal(CORPUS.filter(e=>e.provenance==='REFERENCIA_DOCUMENTAL').length,153);
 assert.equal(CORPUS.filter(e=>e.provenance==='GENERADO_TECHCALC').length,39);
});
test('cada una de las modalidades produce una ficha con enunciado, respuesta y pasos existentes',()=>{
 let doc=0,gen=0;
 for(const meta of CORPUS){
  const ex=corpusExercise(meta.id);
  assert.ok(ex,meta.id);
  assert.ok(ex.prompt?.trim(),meta.id+' sin enunciado');
  assert.ok(ex.answer!==undefined,meta.id+' sin respuesta');
  assert.ok(Array.isArray(ex.steps)&&ex.steps.length>0,meta.id+' sin pasos');
  const rendered=renderCorpusDetail(meta.id,{mode:'aprender',visibleSteps:1,hints:0,answer:'',evaluation:null});
  assert.match(rendered,/Enunciado del ejercicio/,meta.id);
  assert.match(rendered,/Origen del ejercicio/,meta.id);
  assert.match(rendered,/Paso 1/,meta.id);
  assert.match(rendered,/Aprender/,meta.id);
  assert.ok(corpusSolution(ex).sourceType,meta.id);
  if(meta.provenance==='REFERENCIA_DOCUMENTAL')doc++;else gen++;
 }
 assert.equal(doc+gen,192);
});
test('ficha documental muestra origen sin atribuirse una certificación inexistente',()=>{
 const meta=CORPUS.find(x=>x.provenance==='REFERENCIA_DOCUMENTAL');
 const html=renderCorpusDetail(meta.id,{mode:'aprender',visibleSteps:2,hints:0,answer:'',evaluation:null});
 assert.match(html,/no equivale a problema original independiente/i);
 assert.match(html,/referencia/i);
 const source=corpusExercise(meta.id);
 assert.ok(source.sourcePage,'fuente de '+meta.id+' no encontrada');
});
test('autocorrección de modalidades reaprovecha motor original sin inventar respuesta',()=>{
 for(const id of ['ohm3','gas8','resistencias3']){
  const ex=corpusExercise(id);
  const check=checkCorpusResponse(id,String(ex.answer));
  assert.equal(check.valid,true,id);
  assert.equal(check.correct,true,id);
 }
});
test('fichas impresas incluyen solución sólo al revelarla',()=>{
 const ex=CORPUS.find(x=>x.provenance==='REFERENCIA_DOCUMENTAL');
 const hidden=corpusPrintHTML(ex.id,false);
 const revealed=corpusPrintHTML(ex.id,true);
 assert.match(hidden,/Espacio|Procedimiento/);
 assert.match(revealed,/Resolución guiada/);
 assert.ok(revealed.length>hidden.length);
});
test('buscador, filtros y rutas conectan las 195 entradas',()=>{
 const index=renderBank('banco');
 assert.match(index,/471 modalidades\/fichas disponibles/);
 assert.match(index,/Mostrar más/);
 assert.match(index,/bank-block/);
 assert.match(index,/bank-origin/);
 const sample=CORPUS[0];
 const page=renderBank('banco/tipo/'+sample.id);
 assert.match(page,/Enunciado/);
 const state=getBankState();assert.equal(state.currentCorpusType,sample.id);
 assert.ok(bankInput({id:'bank-search',value:'neumática'}));
 assert.ok(bankChange({id:'bank-block',value:'8'},()=>{}));
 assert.equal(getBankState().block,'8');
});
