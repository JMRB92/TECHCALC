import test from 'node:test';
import assert from 'node:assert/strict';
import {CLOSURE_CASES,CLOSURE_CASE_COUNT,CLOSURE_FAMILY_COUNT} from '../js/bank-closure-phasors.js';
import {CORPUS} from '../js/bank-corpus.js';
import {EXTRA_CASES,extraById,checkExtraAnswer,extraPrintHTML,renderVerifiedExtra} from '../js/bank-originals.js';
import {renderBank,bankCards,bankAction,bankChange} from '../js/bank-ui.js';
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<=tol,actual+' ≠ '+expected);
const caseN=n=>CLOSURE_CASES[n-1];
test('14 fichas nuevas representan cuatro familias, con fuente y resolución completa',()=>{
 assert.equal(CLOSURE_CASE_COUNT,14);
 assert.equal(CLOSURE_FAMILY_COUNT,4);
 assert.equal(new Set(CLOSURE_CASES.map(x=>x.id)).size,14);
 const ids=new Set();
 for(const x of EXTRA_CASES){
  assert.ok(!ids.has(x.id),'Código de ficha duplicado: '+x.id);
  ids.add(x.id);
 }
 for(const x of CLOSURE_CASES){
  assert.equal(x.provenance,'REFERENCIA_DOCUMENTAL');
  assert.match(x.sourcePage,/problemas de sistemas trifasicos\.PDF · PDF hoja [34579] · problema [3456]/);
  assert.equal(x.steps.length,5);
  assert.ok(x.steps.every(s=>s.title&&s.formula));
  assert.ok(x.steps[2].substitution&&x.steps[3].substitution);
  assert.ok(x.steps[4].description.length>20);
  assert.ok(Number.isFinite(x.answer));
  assert.equal(extraById(x.id)?.id,x.id);
  assert.equal(checkExtraAnswer(x.id,String(x.answer)).correct,true,'Se acepta respuesta correcta '+x.id);
  assert.equal(checkExtraAnswer(x.id,String(x.answer+Math.max(1,1000*x.tolerance))).correct,false,'Se rechaza respuesta falsa '+x.id);
  assert.match(renderVerifiedExtra(x.id,{mode:'aprender',visibleSteps:5,hints:0,answer:'',evaluation:null}),/Enunciado/);
  assert.match(extraPrintHTML(x.id,true),/Resolución paso a paso/);
 }
});
test('Kirchhoff: las corrientes complejas en triángulo desequilibrado suman cero',()=>{
 const p=(mag,deg)=>({r:mag*Math.cos(deg*Math.PI/180),i:mag*Math.sin(deg*Math.PI/180)});
 const sub=(a,b)=>({r:a.r-b.r,i:a.i-b.i});
 const a=p(24,120),b=p(24,-30),c=p(16,270);
 const R=sub(a,c),S=sub(b,a),T=sub(c,b);
 close(Math.hypot(R.r,R.i),caseN(1).answer);
 close(Math.atan2(R.i,R.r)*180/Math.PI,caseN(2).answer);
 close(Math.hypot(S.r,S.i),caseN(3).answer);
 close(Math.hypot(R.r+S.r+T.r,R.i+S.i+T.i),caseN(4).answer,1e-10);
});
test('Estrella desequilibrada: neutro se obtiene por suma VECTORIAL y se corrige errata de fase S',()=>{
 const p=(mag,deg)=>({r:mag*Math.cos(deg*Math.PI/180),i:mag*Math.sin(deg*Math.PI/180)});
 const a=[p(20,-90),p(20,0),p(24,105)];
 const X=a.reduce((s,x)=>({r:s.r+x.r,i:s.i+x.i}),{r:0,i:0});
 close(Math.hypot(X.r,X.i),caseN(5).answer);
 close(Math.atan2(X.i,X.r)*180/Math.PI,caseN(6).answer);
 assert.ok(caseN(5).answer>14&&caseN(5).answer<15);
});
test('Aron: medir P/Q, fp y Z no depende de redondeos impresos',()=>{
 const w1=2043,w2=15432,U=220*Math.sqrt(3);
 const P=w1+w2,Q=Math.sqrt(3)*(w2-w1),S=Math.hypot(P,Q);
 const I=S/(Math.sqrt(3)*U);
 close(Q,caseN(7).answer);
 close(P/S,caseN(8).answer);
 close(220/I,caseN(9).answer);
 close(Math.atan2(Q,P)*180/Math.PI,caseN(10).answer);
});
test('Compensación: Q2=0 cuando cosφ2=1; conexión estrella necesita triple C del triángulo',()=>{
 const P=9600/.8+8000+5000,Q=9600/.8*.75+0+5000;
 const S=Math.hypot(P,Q),I=S/(Math.sqrt(3)*380);
 close(I,caseN(11).answer);
 close(P/S,caseN(12).answer);
 const fy=Q/(2*Math.PI*50*380**2)*1e6;
 const fd=Q/(3*2*Math.PI*50*380**2)*1e6;
 close(fy,caseN(13).answer);
 close(fd,caseN(14).answer);
 close(fy,3*fd);
});
test('Total 505 entradas, 74 cotejadas y conservación de referencias previas',()=>{
 assert.equal(CORPUS.length+1+EXTRA_CASES.length,505);
 assert.equal(EXTRA_CASES.filter(x=>x.provenance==='REFERENCIA_DOCUMENTAL').length,74);
 const noop=()=>{};
 bankAction({dataset:{action:'bank-clear'}},noop,noop,noop,noop,noop);
 assert.match(renderBank('banco'),/505 modalidades\/fichas disponibles/);
 bankChange({id:'bank-origin',value:'cotejados'},noop);
 assert.match(bankCards(),/74 modalidades\/fichas disponibles/);
 bankAction({dataset:{action:'bank-clear'}},noop,noop,noop,noop,noop);
});
