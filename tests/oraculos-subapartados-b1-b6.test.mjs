// Oráculos independientes de los 58 subapartados restantes: lógica, digital,
// motores CC, Fe-C y TTT. Las composiciones, datos y diagramas corresponden a
// los documentos privados identificados por sourcePage, no se redistribuyen.
import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES,newExercise} from '../js/exercises.js';
const pi=Math.PI,sq=Math.sqrt;
const root=(150-sq(150**2-4*.3*2400))/(2*.3);
const electrical=230*15,converted=220*15,shaft=converted-250;
const T=[[0,1200,1200],[20,1170,1080],[40,1115,1005],[60,1045,935],[80,945,880],[100,835,835]];
const interp=(x,index)=>{let i=Math.floor(x/20);return T[i][index]+(T[i+1][index]-T[i][index])*(x-T[i][0])/20;};
const pro20=(1.2-.77)/(6.67-.77),g20=1-pro20,cem20=(1.2-.02)/(6.67-.02);
const eut21=(4.3-2.11)/(6.67-2.11),cem21=(4.3-.77)/(6.67-.77);
const expected={
 'libro-or':'0111','libro-and':'0001','libro-not':'10',
 'libro-nor':'1000','libro-nand':'1110','libro-xor':'0110','libro-xnor':'1001',
 'libro-mux2':'1','libro-mux4':'1',
 'libro-suma':(0b10001+0b11011).toString(2),
 'libro-sumador-s':String((1+1+1)%2),
 'libro-sumador-c':String(Math.floor((1+1+1)/2)),
 'libro-bcd':(9).toString(2).padStart(4,'0'),
 'libro-segmentos':'1111011',
 'libro-rs-nor':'1','libro-rs-nand':'1',
 'libro-d-fem':700*1500*.006/60,
 'libro-d-pabs':electrical,
 'libro-d-pconv':converted,
 'libro-d-eta-elec':100*converted/electrical,
 'libro-d-peje':shaft,
 'libro-d-eta-total':100*shaft/electrical,
 'libro-d-pjoule':electrical-converted,
 'libro-d-corriente-n':(220-215)/(.2+.1),
 'libro-d-corriente-a':220/(.2+.1),
 'libro-d-res-arranque':220/(2*((220-215)/(.2+.1)))-(.2+.1),
 'libro-d-raiz13':root,
 'libro-d-e13':150-.3*root,
 'libro-d-eta13':100*2400/(150*(root+150/30)),
 'libro-d-par13':2400*60/(2*pi*1000),
 'libro-d-liq-10':interp(10,1),'libro-d-sol-10':interp(10,2),
 'libro-d-liq-30':interp(30,1),'libro-d-sol-30':interp(30,2),
 'libro-d-liq-50':interp(50,1),'libro-d-sol-50':interp(50,2),
 'libro-d-liq-70':interp(70,1),'libro-d-sol-70':interp(70,2),
 'libro-d-liq-90':interp(90,1),'libro-d-sol-90':interp(90,2),
 'libro-d-cem20':100*pro20,
 'libro-d-aus20':100*g20,
 'libro-d-cemtotal20':100*cem20,
 'libro-d-ferrita20':100*(1-cem20),
 'libro-d-cemeut20':100*(cem20-pro20),
 'libro-d-perlita20':100*g20,
 'libro-d-cem21':100*eut21,
 'libro-d-aus21':100*(1-eut21),
 'libro-d-cem2-21':100*cem21,
 'libro-d-pro21':100*(cem21-eut21),
 'libro-d-ferrita21':100*(6.67-4.3)/(6.67-.02),
 'libro-d-tiempo-inicio':1.58,
 'libro-d-tiempo-fin':8.91,
 'libro-d-dura':8.91-1.58,
 'libro-d-log-inicio':Math.log10(1.58),
 'libro-d-log-fin':Math.log10(8.91),
 'libro-d-situacion':'ENTRE',
 'libro-d-familia':'PERLITA'
};
export const ORACULOS_B1_B6=Object.keys(expected);
test('58 subapartados B1, B2, B4, B5 y B6: reconstrucción matemática independiente',()=>{
 assert.equal(Object.keys(expected).length,58);
 for(const [id,want] of Object.entries(expected)){
  assert.ok(TYPES.some(t=>t.id===id&&t.sourcePage),'ID fuente ausente '+id);
  const x=newExercise(id,0);
  if(typeof want==='string')assert.equal(String(x.answer),want,id);
  else{
   assert.equal(typeof x.answer,'number',id);
   const tol=1e-8*Math.max(1,Math.abs(want));
   assert.ok(Number.isFinite(x.answer)&&Math.abs(x.answer-want)<=tol,
     id+': '+x.answer+' no coincide con '+want);
  }
 }
});
