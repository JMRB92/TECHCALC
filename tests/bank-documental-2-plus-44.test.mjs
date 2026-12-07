import test from 'node:test';
import assert from 'node:assert/strict';
import {CORPUS} from '../js/bank-corpus.js';
import {DOCUMENT_GROUPS,DOCUMENT_EXTRA_CASES,EXTRA_CASES,extraById,checkExtraAnswer,renderVerifiedExtra,renderDocumentGroup,extraPrintHTML} from '../js/bank-originals.js';
import {renderBank} from '../js/bank-ui.js';
test('los 153 subapartados documentales se agrupan en 44 problemas',()=>{
 assert.equal(CORPUS.filter(x=>x.provenance==='REFERENCIA_DOCUMENTAL').length,153);
 assert.equal(DOCUMENT_GROUPS.length,44);
 assert.equal(DOCUMENT_GROUPS.reduce((a,g)=>a+g.types.length,0),153);
 assert.equal(new Set(DOCUMENT_GROUPS.flatMap(g=>g.types.map(t=>t.id))).size,153);
 assert.ok(DOCUMENT_GROUPS.every(g=>g.pages.length>=1&&g.types.length>=1));
});
test('dos problemas documentales omitidos tienen enunciado, referencia y solución explícita',()=>{
 assert.equal(DOCUMENT_EXTRA_CASES.length,2);
 for(const x of DOCUMENT_EXTRA_CASES){
  assert.match(x.sourcePage,/Volumen II.*problema/);
  assert.ok(x.statement.length>150);
  assert.ok(x.hints.length>=3);
  assert.ok(x.steps.length>=5);
  assert.equal(extraById(x.id)?.id,x.id);
  const html=renderVerifiedExtra(x.id,{mode:'aprender',visibleSteps:x.steps.length,hints:0,answer:'',evaluation:null});
  assert.match(html,/Enunciado/);
  assert.match(html,/Comprobación/);
  assert.match(html,/Fórmula|Momento|Potencia|COP/);
  assert.ok(checkExtraAnswer(x.id,String(x.answer).replace('.',',')).correct);
  assert.equal(checkExtraAnswer(x.id,'no-numérico').valid,false);
  assert.match(extraPrintHTML(x.id,false),/Fórmula:/);
  assert.match(extraPrintHTML(x.id,true),/Resolución paso a paso/);
 }
});
test('poleas: los radios 0,30 y 0,05 son umbrales de equilibrio, desigualdades estrictas',()=>{
 const wheels=extraById('TC-DOC-II-07-02');
 assert.equal(400*.1,40);
 assert.equal(300*.2,60);
 assert.equal(900*.1/300,.3);
 assert.ok(Math.abs(300*.2/1200-.05)<1e-12);
 assert.ok(wheels.steps.some(s=>s.substitution.includes('= 0,30')&&s.formula.includes('>')));
 assert.ok(wheels.steps.some(s=>s.substitution.includes('< 60/1200')));
 assert.match(wheels.answerNote,/estrictamente mayor/);
});
test('bomba de calor: 8 °C 22 °C, 6000 MJ al día, COP y potencia sin redondeo prematuro',()=>{
 const cold=281.15,hot=295.15,cop=hot/(hot-cold),real=cop*.25;
 const heatingPower=6000e6/86400,electricPower=heatingPower/real;
 assert.ok(Math.abs(cop-21.08214285714)<1e-9);
 assert.ok(Math.abs(real-5.270535714285714)<1e-9);
 assert.ok(Math.abs(electricPower/1000-extraById('TC-DOC-II-12-03').answer)<1e-12);
 assert.ok(Math.abs(heatingPower-electricPower-(56268.469892898145))<1e-6);
});
test('índice ofrece 195 registros diferenciados, con grupos documentales separados',()=>{
 const index=renderBank('banco');
 assert.match(index,/447 modalidades\/fichas disponibles/);
 assert.match(index,/44 grupos/);
 assert.match(index,/#banco\/grupo\/3-I-1/);
 const group=renderBank('banco/grupo/3-I-1');
 assert.match(group,/Apartados disponibles/);
 assert.match(group,/#banco\/tipo\/libro-serie-r/);
 const extra=renderBank('banco/caso/TC-DOC-II-12-03');
 assert.match(extra,/6 000|6000/);
 assert.match(extra,/Pedir pista|Mostrar siguiente paso/);
});
