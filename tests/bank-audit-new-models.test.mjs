import test from 'node:test';
import assert from 'node:assert/strict';
import {AUDITED_CASES,AUDITED_CASE_COUNT,AUDITED_FAMILY_COUNT} from '../js/bank-audit-new-models.js';
import {EXTRA_CASES,checkExtraAnswer,renderVerifiedExtra,extraPrintHTML} from '../js/bank-originals.js';
import {CORPUS} from '../js/bank-corpus.js';
import {renderBank,bankCards,bankAction,bankChange} from '../js/bank-ui.js';
test('20 casos documentales nuevos identificados sin duplicar códigos',()=>{
 assert.equal(AUDITED_CASE_COUNT,20);
 assert.equal(AUDITED_FAMILY_COUNT,20);
 assert.equal(new Set(AUDITED_CASES.map(e=>e.id)).size,20);
 for (const e of AUDITED_CASES) {
  assert.equal(e.provenance,'REFERENCIA_DOCUMENTAL');
  assert.match(e.sourcePage,/ZIP \+\+EJERCICIOS.*PDF hoja \d+/);
  assert.ok(e.statement.length>80);
  assert.equal(e.steps.length,5);
  assert.ok(e.steps[1].formula&&e.steps[2].substitution);
  assert.ok(e.steps[3].substitution && e.steps[4].formula);
  assert.ok(Number.isFinite(e.answer));
  assert.equal(checkExtraAnswer(e.id,String(e.answer)).correct,true,e.id);
  assert.equal(checkExtraAnswer(e.id,String(e.answer+Math.max(1,e.tolerance*1000))).correct,false,e.id);
  assert.match(renderVerifiedExtra(e.id,{mode:'aprender',visibleSteps:5,hints:0,answer:'',evaluation:null}),/Enunciado/);
  assert.match(extraPrintHTML(e.id,true),/Resolución paso a paso/);
 }
});
test('467 fichas globales y clasificación documental transparente',()=>{
 assert.equal(CORPUS.length+1+EXTRA_CASES.length,467);
 assert.equal(EXTRA_CASES.filter(e=>e.provenance==='REFERENCIA_DOCUMENTAL').length,36);
 const noop=()=>{};
 bankAction({dataset:{action:'bank-clear'}},noop,noop,noop,noop,noop);
 assert.match(renderBank('banco'),/467 modalidades\/fichas disponibles/);
 bankChange({id:'bank-origin',value:'cotejados'},noop);
 assert.match(bankCards(),/36 modalidades\/fichas disponibles/);
 assert.doesNotMatch(bankCards(),/TC-NUEVO/);
 bankAction({dataset:{action:'bank-clear'}},noop,noop,noop,noop,noop);
});
test('erratas de fuentes se corrigen por cálculo y no se copian',()=>{
 const bjt=AUDITED_CASES.find(x=>x.title.includes('punto Q'));
 assert.ok(Math.abs(bjt.answer-2.056)<1e-10);
 assert.equal(AUDITED_CASES.some(x=>x.title.includes('diámetro mínimo por alargamiento')),false);
 const ripple=AUDITED_CASES.find(x=>x.title.includes('condensador mínimo'));
 assert.ok(Math.abs(ripple.answer-0.001)<1e-12);
});
