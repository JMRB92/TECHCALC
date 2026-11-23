import test from 'node:test';import assert from 'node:assert/strict';
import {parseTTT,tttChart,tttHold,treatmentGuide,timeLog,SAMPLE_TTT} from '../js/heat6.js';
const close=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('Bloque 6: TTT ejes logarítmicos con tiempos iniciales positivos',()=>{
 const rows=parseTTT(SAMPLE_TTT);assert.equal(rows.length,7);assert.equal(rows[0][0],300);
 const r=tttChart({table:SAMPLE_TTT});assert.match(r.extra,/escala logarítmica/);assert.match(r.extra,/Inicio/);assert.match(r.extra,/Fin/);
 assert.throws(()=>parseTTT('600;0;100\n700;10;120'),/encima|mayor/);
 assert.throws(()=>parseTTT('600;100;10\n700;10;120'),/mayor/);
});
test('Bloque 6: permanencia antes, entre y después del fin tabulado',()=>{
 for(const [time,expected] of [[1,'Antes'],[100,'Entre'],[900,'Después']])assert.match(tttHold({table:SAMPLE_TTT,temperature:600,time}).raw,RegExp(expected));
 assert.throws(()=>tttHold({table:SAMPLE_TTT,temperature:100,time:100}),/fuera/);
});
test('Bloque 6: guías sin predecir porcentajes microestructurales',()=>{
 for(const type of ['recocido','normalizado','temple','revenido']){const r=treatmentGuide({type,temperature:850,time:1800});assert.match(r.warning,/No constituye/);assert.match(r.steps.join(' '),/se necesitan/);}
});
test('Bloque 6: tiempo ↔ logaritmo decimal',()=>{
 const t=199.5,x=timeLog({mode:'tiempo',time:t}).raw,back=timeLog({mode:'log',log:x}).raw;close(back,t,1e-8);
 assert.throws(()=>timeLog({mode:'tiempo',time:0}),/mayor|encima/);
});
