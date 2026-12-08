import test from 'node:test';
import assert from 'node:assert/strict';
import {DIESEL_CASES,DIESEL_CASE_COUNT} from '../js/bank-diesel-cases.js';
import {extraById,checkExtraAnswer,extraPrintHTML} from '../js/bank-originals.js';
test('cuatro apartados Diesel: estados, calor, rendimiento y potencia coherentes',()=>{
 assert.equal(DIESEL_CASE_COUNT,4);
 const [T2,T3,eta,P]=DIESEL_CASES.map(x=>x.answer);
 assert.ok(Math.abs(T2-807.54011558)<1e-7);
 assert.ok(Math.abs(T3-1507.54011558)<1e-7);
 assert.ok(Math.abs(eta-57.25519465)<1e-7);
 assert.ok(Math.abs(P-104.70543722)<1e-7);
 const q=731.5,cp=1.045,g=1.4,t1=300;
 const r=32**(1/g),rho=T3/T2,t4=T3*(rho/r)**(g-1);
 const qout=(cp/g)*(t4-t1);
 assert.ok(Math.abs(q-(qout+P/.25))<1e-8);
 assert.ok(Math.abs(eta/100-(1-qout/q))<1e-10);
 for(const x of DIESEL_CASES){
  assert.match(x.sourcePage,/pp\. 10–12 · problema 10/);
  assert.equal(extraById(x.id)?.id,x.id);
  assert.equal(checkExtraAnswer(x.id,String(x.answer)).correct,true);
  assert.equal(checkExtraAnswer(x.id,String(x.answer+Math.max(1,1000*x.tolerance))).correct,false);
  assert.equal(x.steps.length,5);
  assert.match(extraPrintHTML(x.id,true),/Resolución paso a paso/);
 }
});
