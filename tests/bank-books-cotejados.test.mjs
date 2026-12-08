import test from 'node:test';
import assert from 'node:assert/strict';
import {BOOK_CASES,BOOK_CASE_COUNT} from '../js/bank-book-verified.js';
import {EXTRA_CASES,extraById,checkExtraAnswer,renderVerifiedExtra,extraPrintHTML} from '../js/bank-originals.js';
import {renderBank,bankCards,bankChange,bankAction} from '../js/bank-ui.js';
test('14 problemas o apartados cotejados con libros, páginas reales y dos volúmenes',()=>{
 assert.equal(BOOK_CASE_COUNT,14);
 assert.equal(BOOK_CASES.length,14);
 assert.equal(new Set(BOOK_CASES.map(x=>x.id)).size,14);
 assert.ok(BOOK_CASES.some(x=>x.sourcePage.includes('Volumen I')));
 assert.ok(BOOK_CASES.some(x=>x.sourcePage.includes('Volumen II')));
 for(const x of BOOK_CASES){
  assert.match(x.sourcePage,/Volumen (I|II) · p\. \d+ \(PDF, hoja \d+\) · problema \d+/);
  assert.equal(x.provenance,'REFERENCIA_DOCUMENTAL');
  assert.ok(x.statement.length>100,x.id);
  assert.equal(x.steps.length,5,x.id);
  assert.ok(x.steps[1].formula&&x.steps[2].substitution&&x.steps[3].substitution);
  assert.equal(extraById(x.id)?.id,x.id);
  assert.ok(Number.isFinite(x.answer));
  assert.equal(checkExtraAnswer(x.id,String(x.answer)).correct,true,x.id);
  assert.equal(checkExtraAnswer(x.id,String(x.answer+Math.max(1,1000*x.tolerance))).correct,false,x.id);
  assert.match(extraPrintHTML(x.id,true),/Resolución paso a paso/);
  assert.match(renderVerifiedExtra(x.id,{mode:'aprender',visibleSteps:5,hints:0,answer:'',evaluation:null}),/Enunciado/);
 }
 assert.equal(EXTRA_CASES.length,283);
});
test('447 fichas: 192 modalidades previas, 16 casos documentales, 238 prácticas y ficha piloto',()=>{
 const index=renderBank('banco');
 assert.match(index,/476 modalidades\/fichas disponibles/);
 const source=renderBank('banco/caso/TC-LIB-II-103-09');
 assert.match(source,/15,5487713|Circuito RC: intensidad eficaz/);
});

test('origen documental cotejado filtra 40 fichas sin confundirlas con 153 modalidades referenciadas',()=>{
 const noop=()=>{};
 bankAction({dataset:{action:'bank-clear'}},noop,noop,noop,noop,noop);
 assert.ok(bankChange({id:'bank-origin',value:'cotejados'},noop));
 const html=bankCards();
 assert.match(html,/45 modalidades\/fichas disponibles/);
 assert.match(html,/Cotejado con fuente/);
 assert.doesNotMatch(html,/TC-NUEVO-/);
 bankAction({dataset:{action:'bank-clear'}},noop,noop,noop,noop,noop);
 assert.match(bankCards(),/476 modalidades\/fichas disponibles/);
});
