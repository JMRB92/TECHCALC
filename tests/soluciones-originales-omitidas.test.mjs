// Problemas verificados en PDF privado, previamente no presentes entre las
// 44 unidades documentales. No alterar ejercicios históricos ni publicar PDF.
import test from 'node:test';
import assert from 'node:assert/strict';
import {EJEMPLOS_COTEJADOS_H,sourceNoticeH} from '../js/theory-h-source-index.js';
import {TYPES,newExercise} from '../js/exercises.js';
import {thermoCarnot,thermoFridge} from '../js/blocks8to13.js';
const near=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),x+' versus '+y);

test('Volumen II p16 problema 2: dos momentos y límites de radios estrictos',()=>{
 const small=400*.1,large=300*.2;
 near(small,40);near(large,60);
 assert.ok(large>small);
 near((900*.1)/300,.30);
 near((300*.2)/1200,.05);
 const entry=EJEMPLOS_COTEJADOS_H[7];
 assert.equal(entry.length,1);
 assert.ok(entry[0].fuente.includes('p. 16'));
 assert.ok(sourceNoticeH(7).includes('0,30 m'));
});
test('Volumen II p186 problema 3: bomba de calor reversible y real, sin redondeo',()=>{
 const TC=8+273.15,TH=22+273.15;
 const Qh=6000e6/(24*3600);
 const copCarnot=TH/(TH-TC);
 const copReal=copCarnot*.25;
 const P=Qh/copReal;
 const Qc=Qh-P;
 near(copCarnot,21.082142857142856);
 near(copReal,5.270535714285714);
 near(Qh,69444.44444444444);
 near(P,13175.974551546295);
 near(Qc,56268.469892898145);
 near(P+Qc,Qh);
 // El COP de máquina frigorífica usa Q_frío, no calor entregado.
 near(thermoFridge({Qh,COP:copReal-1}).raw,P);
 const entry=EJEMPLOS_COTEJADOS_H[12];
 assert.ok(entry.some(e=>e.fuente.includes('p. 186')));
 assert.ok(sourceNoticeH(12).includes('13,176 kW'));
});
test('No se añaden modalidades y las semillas históricas permanecen intactas',()=>{
 assert.equal(TYPES.length,192);
 const p5=newExercise('palanca5',0),p11=newExercise('routh11',0);
 assert.equal(p5.answer,60);
 assert.equal(p11.answer,'ESTABLE');
 assert.ok(TYPES.every(t=>!t.id.startsWith('libro-nuevo-')));
});
