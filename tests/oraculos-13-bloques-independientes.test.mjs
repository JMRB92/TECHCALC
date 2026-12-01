
import test from 'node:test';
import assert from 'node:assert/strict';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {gateValue} from '../js/logic.js';
import {fullAdder,halfAdder,multiplexer} from '../js/digital2.js';
import {dcOhm,dcResistors} from '../js/electric3.js';
import {motorStart,motorElectrical} from '../js/motors4.js';
import {leverRule,steelEutectoid} from '../js/phases5.js';
import {timeLog} from '../js/heat6.js';
import {solvePulleys,solveTorque} from '../js/math.js';
import {fluidGas,fluidCylinder,tensile,homeDrop,homeSection,controlFeedback,thermoCarnot,thermoFirstLaw,acRlc,acTransformer} from '../js/blocks8to13.js';

// Resultados independientes mediante identidades físicas y algebraicas.
// No se presentan como transcripción ni cotejo integral de los libros escaneados.
const close=(got,want,tag,eps=1e-10)=>{
 const n=Number(got);
 assert.ok(Number.isFinite(n)&&Math.abs(n-want)<=eps*Math.max(1,Math.abs(want)),tag+': '+n+' vs '+want);
};
const raw=r=>r.raw;
test('Inventario de 13 bloques y 60 calculadoras',()=>{
 assert.deepEqual(BLOCKS.map(x=>x.id),Array.from({length:13},(_,i)=>i+1));
 assert.equal(TOOLS.length,60);
 for(let b=1;b<=13;b++)assert.ok(TOOLS.some(x=>x.block===b),'B'+b);
});
test('B1: NAND, NOR y XOR independientes',()=>{
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  assert.equal(gateValue('NAND',a,b),1-(a&b));
  assert.equal(gateValue('NOR',a,b),1-(a|b));
  assert.equal(gateValue('XOR',a,b),a^b);
 }
});
test('B2: suma completa de ocho combinaciones',()=>{
 for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)for(let c=0;c<=1;c++){
  const r=fullAdder(a,b,c),total=a+b+c;
  assert.equal(r.sum,total%2);assert.equal(r.carry,Math.floor(total/2));
 }
 assert.deepEqual(halfAdder(1,1),{sum:0,carry:1});
 assert.equal(multiplexer([0,1,1,0],2).output,1);
});
test('B3: tres triángulos Ohm y asociación',()=>{
 for(const [U,R] of [[48,12],[135,9],[7.5,2.5]]){
  const I=U/R;
  close(raw(dcOhm({unknown:'I',U,R,time:120})),I,'I');
  close(raw(dcOhm({unknown:'U',I,R,time:120})),U,'U');
  close(raw(dcOhm({unknown:'R',U,I,time:120})),R,'R');
 }
 close(raw(dcResistors({values:'3;7;10',mode:'serie',U:20})),20,'serie');
 close(raw(dcResistors({values:'12;4',mode:'paralelo',U:24})),3,'paralelo');
});
test('B4: arranque CC y fuerza contraelectromotriz',()=>{
 for(const [U,R,brush,maxI] of [[300,.4,2,30],[120,.5,0,20],[36,.2,1,10]])
  close(raw(motorStart({U,R,brush,maxI})),Math.max(0,(U-brush)/maxI-R),'Rext');
 close(raw(motorElectrical({kind:'serie',U:110,I:10,Ra:.3,Rs:.2,brush:2})),103,'fem');
});
test('B5: regla de la palanca y perlita',()=>{
 for(const [a,b,c,mass] of [[10,90,30,50],[0,60,45,20],[.02,.77,.395,12]]){
  const alpha=(b-c)/(b-a);
  close(raw(leverRule({a,b,c,mass})),alpha*100,'palanca');
  close(alpha*a+(1-alpha)*b,c,'balance');
 }
 close(raw(steelEutectoid({model:'libro',C:.395})),50,'perlita');
});
test('B6: tiempo logarítmico e inversa',()=>{
 for(const t of [1,10,250,10000]){
  close(raw(timeLog({mode:'tiempo',time:t})),Math.log10(t),'log');
  close(raw(timeLog({mode:'log',log:Math.log10(t)})),t,'antilog');
 }
 assert.throws(()=>timeLog({mode:'tiempo',time:0}),/por encima de 0|mayor que cero/);
});
test('B7: poleas y potencia angular',()=>{
 for(const [n1,D1,D2] of [[1500,100,250],[750,60,120],[1000,240,80]]){
  const f={unknown:'n2',n1,n1Unit:'rpm',n2:0,n2Unit:'rpm',D1,D1Unit:'mm',D2,D2Unit:'mm'};
  close(solvePulleys(f,'n2').value,n1*D1/D2,'polea');
 }
 const M=15,n=1200;
 close(solveTorque({unknown:'P',P:'',PUnit:'W',M,MUnit:'N·m',n,nUnit:'rpm'},'P').value,2*Math.PI*n*M/60,'potencia');
});
test('B8: gas ideal y cilindro',()=>{
 for(const [pm,atm,V1,T1,P2,T2] of [[2,1,4,300,1.5,450],[4,1,10,300,2,300],[.5,1,2,250,1,500]])
  close(raw(fluidGas({pm,atm,V1,T1,P2,T2})),(pm+atm)*V1*T2/(P2*T1),'gas');
 const D=40,bar=6;
 close(raw(fluidCylinder({D,d:0,stroke:100,bar,back:0,spring:0,eta:1})),bar*1e5*Math.PI*(D/1000)**2/4,'F=pA');
});
test('B9: deformación de Hooke y límite',()=>{
 for(const F of [5,15,20]){
  const L=1000,d=20,E=210,limit=250,stress=1000*F/(Math.PI*d*d/4);
  const r=tensile({F,L,d,E,limit});
  close(raw(r),stress/(E*1000)*L,'alargamiento');
  assert.equal(r.validity,stress<=limit?'valid':'invalid');
 }
 assert.equal(tensile({F:150,L:1000,d:20,E:210,limit:250}).validity,'invalid');
});
test('B10: ida y vuelta monofásica, sección inversa',()=>{
 for(const [U,L,I,S,rho] of [[230,20,16,4,.0175],[120,35,9,2.5,.018],[400,70,12,6,.02]]){
  const drop=2*rho*L*I/S;
  close(raw(homeDrop({U,L,I,S,rho})),drop,'caída');
  close(raw(homeSection({U,L,I,rho,limit:100*drop/U})),S,'sección');
 }
});
test('B11: realimentación positiva y negativa',()=>{
 for(const [G,H] of [[8,.1],[6,.2],[3,.1]]){
  close(raw(controlFeedback({G,H,sign:'negativa'})),G/(1+G*H),'lazo -');
  close(raw(controlFeedback({G,H,sign:'positiva'})),G/(1-G*H),'lazo +');
 }
 assert.throws(()=>controlFeedback({G:4,H:.25,sign:'positiva'}),/denominador/);
});
test('B12: Carnot y primera ley',()=>{
 for(const [Th,Tc] of [[800,400],[750,300],[650,325]])
  close(raw(thermoCarnot({Th,Tc})),100*(1-Tc/Th),'Carnot');
 for(const [Q,W] of [[800,150],[1200,900],[45,12]])
  close(raw(thermoFirstLaw({Q,W})),Q-W,'primera ley');
});
test('B13: impedancia serie y espiras de transformador',()=>{
 for(const [U,R] of [[120,6],[24,3],[400,20]])
  close(raw(acRlc({U,f:60,R,L:0,C:0})),U/R,'RLC');
 for(const [U1,N1,N2] of [[230,1000,100],[120,600,300],[400,500,1250]])
  close(raw(acTransformer({U1,N1,N2,P:1500,eta:.95})),U1*N2/N1,'transformador');
});
