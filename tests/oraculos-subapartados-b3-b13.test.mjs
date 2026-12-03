// Oráculos construidos desde datos físicos explícitos del corpus original.
// No se importa ninguna fórmula de los generadores: solo sus respuestas para
// compararlas con modelos independientes escritos a partir de los datos fuente.
import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES,newExercise} from '../js/exercises.js';
const pi=Math.PI,sq=Math.sqrt;
const A30=pi*.03**2/4,Ar30=pi*(.03**2-.01**2)/4;
const vol30=A30*.05*1000,return30=Ar30*.05*1000;
const A45=pi*45**2/4,A12=pi*12.8**2/4;
const eta=.85;
const pronyF=.87*9.81,pronyM=pronyF*.955,pronyOm=2*pi*4000/60,pronyPu=pronyM*pronyOm,pronyPi=pronyPu/(1-.15);
const ttt=1.58,tttEnd=8.91;
const G=2*3+4,H=.25;
const expected={
 'libro-serie-r':4+5+1,'libro-serie-i':12/(4+5+1),
 'libro-serie-u':12*5/10,'libro-serie-q':12/10*3600,'libro-serie-p':12**2/10,
 'libro-paralelo-r':1/(1/5+1/10+1/5),
 'libro-paralelo-i':24*(1/5+1/10+1/5),
 'libro-paralelo-rama':24/10,
 'libro-paralelo-p':24**2*(1/5+1/10+1/5),
 'libro-mixto-r':1+1/(1/100+1/25)+3,
 'libro-mixto-i':24/(1+1/(1/100+1/25)+3),
 'libro-mixto-u':24*(1/(1/100+1/25))/(1+1/(1/100+1/25)+3),
 'libro-e-b7-ratio':30/10,
 'libro-e-b7-rpm':3000*10/30,
 'libro-e-b7-torque':500*.9*(30/10),
 'libro-e-b7-power-in':500*2*pi*3000/60,
 'libro-e-b7-power-out':500*2*pi*3000/60*.9,
 'libro-e-b7-output-1500':30*1500/3000,
 'libro-e-b7-output-675':10*675/(500*.9),
 'libro-e-b7-planet-carrier':4000*42/(42+21),
 'libro-e-b7-planet-ratio':(42+21)/42,
 'libro-e-b7-planet-ring':4000*(42+21)/42,
 'libro-e-b7-planet-geometry':21+2*12,
 'libro-e-b8-single-force-ideal':8e5*A30-50,
 'libro-e-b8-single-force-real':(8e5*A30-50)*eta,
 'libro-e-b8-single-volume':vol30,
 'libro-e-b8-single-flow':vol30*8,
 'libro-e-b8-single-normal':vol30*8*9,
 'libro-e-b8-single-power':eta*8e5*A30*.05*8/60,
 'libro-e-b8-double-advance':8e5*A30,
 'libro-e-b8-double-return':8e5*Ar30,
 'libro-e-b8-double-force-real':8e5*Ar30*eta,
 'libro-e-b8-double-volume':vol30+return30,
 'libro-e-b8-double-flow':(vol30+return30)*8,
 'libro-e-b8-double-normal':(vol30+return30)*8*9,
 'libro-e-b9-area':A45,
 'libro-e-b9-stress':111330/A45,
 'libro-e-b9-strain':111330/(A45*207000),
 'libro-e-b9-elongation':111330*300/(A45*207000),
 'libro-e-b9-length':300+111330*300/(A45*207000),
 'libro-e-b9-allowable':89*A45,
 'libro-e-b9-young':82.5/.01,
 'libro-e-b9-yield':118.5*A12,
 'libro-e-b9-rupture':157.5*A12,
 'libro-e-b9-ductility':(54.1-50.8)/50.8*100,
 'libro-e-b9-necking':(1-(10.9/12.8)**2)*100,
 'libro-e-b9-resilience':.5*(8250*.016)*.016*1e6,
 'libro-f-b10-uni-luz':'ENCENDIDA',
 'libro-f-b10-uni-fase':'FASE',
 'libro-f-b10-bipolar-polos':2,
 'libro-f-b10-bipolar-luz':'ENCENDIDA',
 'libro-f-b10-toma-independiente':'SI',
 'libro-f-b10-toma-proteccion':'TIERRA',
 'libro-f-b10-dos-mandos':2,
 'libro-f-b10-dos-estado':'ENCENDIDA',
 'libro-f-b10-tres-mandos':3,
 'libro-f-b10-tres-cruce':1,
 'libro-f-b11-k-min':5-3*13,
 'libro-f-b11-k-max':5,
 'libro-f-b11-coef-const':5,
 'libro-f-b11-coef-s2':3,
 'libro-f-b11-fila-s1':(3*13-5)/3,
 'libro-f-b11-estable':'SI',
 'libro-f-b11-bloques-serie':2*3,
 'libro-f-b11-bloques-paralelo':G,
 'libro-f-b11-bloques-lazo':G/(1+G*H),
 'libro-f-b11-bloques-error':1/(1+G*H),
 'libro-f-b11-bloques-retro':G*H,
 'libro-f-b12-prony-peso':pronyF,
 'libro-f-b12-prony-par':pronyM,
 'libro-f-b12-prony-omega':pronyOm,
 'libro-f-b12-prony-potencia':pronyPu,
 'libro-f-b12-prony-indicada':pronyPi,
 'libro-f-b12-prony-perdidas':pronyPi-pronyPu,
 'libro-f-b12-prony-presion':12*9.81e4,
 'libro-f-b12-prony-cilindrada':pronyPi/(12*9.81e4*4000/60)*1e6,
 'libro-f-b12-bomba-foco-caliente':1000+300-80,
 'libro-f-b12-bomba-cop-frigorifico':1000/300,
 'libro-f-b12-bomba-cop-bomba':(1000+300-80)/300,
 'libro-f-b12-bomba-trabajo':300,
 'libro-f-b12-bomba-perdida':80,
 'libro-f-b13-r-resistencia':10,
 'libro-f-b13-r-intensidad':220/10,
 'libro-f-b13-r-potencia-activa':220**2/10,
 'libro-f-b13-r-potencia-reactiva':0,
 'libro-f-b13-rl-impedancia':sq(200),
 'libro-f-b13-rl-intensidad':220/sq(200),
 'libro-f-b13-rl-potencia-activa':220**2*10/200,
 'libro-f-b13-rl-potencia-reactiva':220**2*10/200,
 'libro-f-b13-rl-desfase':Math.atan(1)*180/pi,
 'libro-f-b13-rc-impedancia':sq(200),
 'libro-f-b13-rc-intensidad':220/sq(200),
 'libro-f-b13-rc-potencia-activa':220**2*10/200,
 'libro-f-b13-rc-potencia-reactiva':-(220**2)*10/200,
 'libro-f-b13-rc-desfase':-Math.atan(1)*180/pi
};
export const ORACULOS_B3_B13=Object.keys(expected);
test('95 soluciones documentales en 8 bloques, oráculos físicos independientes',()=>{
 assert.equal(Object.keys(expected).length,95);
 for(const [id,want] of Object.entries(expected)){
  assert.ok(TYPES.some(t=>t.id===id&&t.sourcePage),'ID documentado: '+id);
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
