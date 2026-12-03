import test from 'node:test';
import assert from 'node:assert/strict';
import {EJEMPLOS_COTEJADOS_H,sourceNoticeH} from '../js/theory-h-source-index.js';
import {leverRule} from '../js/phases5.js';

const close=(got,expected,tol=1e-10)=>assert.ok(Math.abs(got-expected)<tol,`${got} ≠ ${expected}`);
test('Volumen I, p148-149, problema 13: eutéctico desde cinco puntos de liquídus',()=>{
 const nodes=[[100,625],[70,430],[40,300],[20,380],[0,500]];
 assert.deepEqual(nodes.map(p=>p[0]),[100,70,40,20,0]);
 assert.deepEqual(nodes.map(p=>p[1]),[625,430,300,380,500]);
 assert.ok(nodes[2][1]<Math.min(...nodes.filter((_,i)=>i!==2).map(p=>p[1])));
 const {raw}=leverRule({a:40,b:100,c:70,mass:100});
 // raw: masa de primera fase A (líquido eutéctico, C=40% A).
 close(raw,50);
 const cases=EJEMPLOS_COTEJADOS_H[5];
 assert.ok(cases.some(x=>x.fuente.includes('p. 148–149')&&x.resultado.includes('0,5')));
 assert.ok(sourceNoticeH(5).includes('Diagrama eutéctico'));
});
