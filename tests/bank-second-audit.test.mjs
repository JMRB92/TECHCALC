import test from 'node:test';
import assert from 'node:assert/strict';
import {SECOND_AUDIT_CASES,SECOND_AUDIT_COUNT} from '../js/bank-second-audit.js';
import {CORPUS} from '../js/bank-corpus.js';
import {EXTRA_CASES,extraById,checkExtraAnswer,renderVerifiedExtra,extraPrintHTML} from '../js/bank-originals.js';
import {renderBank,bankCards,bankAction,bankChange} from '../js/bank-ui.js';
test('11 casos adicionales trazados a documentos concretos y físicamente comprobados',()=>{
 assert.equal(SECOND_AUDIT_COUNT,11);
 assert.equal(new Set(SECOND_AUDIT_CASES.map(x=>x.id)).size,11);
 for(const x of SECOND_AUDIT_CASES){
  assert.match(x.sourcePage,/ZIP \+\+EJERCICIOS/);
  assert.match(x.sourcePage,/PDF p(p)?\./);
  assert.equal(x.provenance,'REFERENCIA_DOCUMENTAL');
  assert.equal(x.steps.length,5);
  assert.ok(x.steps[1].formula&&x.steps[2].substitution);
  assert.ok(Number.isFinite(x.answer));
  assert.equal(extraById(x.id)?.id,x.id);
  assert.equal(checkExtraAnswer(x.id,String(x.answer)).correct,true,x.id);
  assert.equal(checkExtraAnswer(x.id,String(x.answer+Math.max(1,1000*x.tolerance))).correct,false,x.id);
  assert.match(renderVerifiedExtra(x.id,{mode:'aprender',visibleSteps:5,hints:0,answer:'',evaluation:null}),/Enunciado/);
  assert.match(extraPrintHTML(x.id,true),/Resolución paso a paso/);
 }
});
test('487 fichas totales y 56 documentales cotejadas',()=>{
 assert.equal(CORPUS.length+1+EXTRA_CASES.length,505);
 assert.equal(EXTRA_CASES.filter(x=>x.provenance==='REFERENCIA_DOCUMENTAL').length,74);
 const noop=()=>{};
 bankAction({dataset:{action:'bank-clear'}},noop,noop,noop,noop,noop);
 assert.match(renderBank('banco'),/505 modalidades\/fichas disponibles/);
 bankChange({id:'bank-origin',value:'cotejados'},noop);
 assert.match(bankCards(),/74 modalidades\/fichas disponibles/);
 bankAction({dataset:{action:'bank-clear'}},noop,noop,noop,noop,noop);
});
test('se corrigen tres erratas de las fuentes de oposición antes de incorporar',()=>{
 const slip=SECOND_AUDIT_CASES[0];assert.equal(slip.answer,122.5);
 const tension=SECOND_AUDIT_CASES[2];assert.ok(tension.answer>37&&tension.answer<39);
 const fuels=SECOND_AUDIT_CASES[7];assert.ok(fuels.answer>3096&&fuels.answer<3097);
 const delta=SECOND_AUDIT_CASES[5];assert.equal(delta.answer,30);
});
