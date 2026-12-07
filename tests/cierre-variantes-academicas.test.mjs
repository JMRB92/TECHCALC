import test from 'node:test';
import assert from 'node:assert/strict';
import {solveProblem,createProblemData} from '../js/problem-solver.js';
const solve=(id,data,targets=[])=>solveProblem(id,{...createProblemData(id),...data},targets);
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-7*Math.max(1,Math.abs(expected),Math.abs(actual)),actual+' != '+expected);
const taught=(r,output)=>{const s=r.teachingSteps.find(x=>x.output===output);assert.ok(s,'Falta '+output);assert.equal(s.hasSymbolicFormula,true,output+' sin fórmula validada: '+s.formulaCheck);return s;};
test('motor térmico de dos tiempos: duplica potencia con iguales datos, no usa despeje de cuatro tiempos',()=>{
 const data={N:'4',D:'80',stroke:'90',rpm:'2000',pm:'8',eta:'0.8'};
 const four=solve('motor12',{...data,__variant:'4'},['P']);
 const two=solve('motor12',{...data,__variant:'2'},['P']);
 const p4=four.computedValues.P,p2=two.computedValues.P;
 close(p2,2*p4);
 assert.match(taught(two,'P').isolated,/600/);
 assert.match(taught(four,'P').isolated,/1200/);
});
test('bomba de calor y frigorífico: COP con trabajos en joules',()=>{
 const r=solve('frigorifica12',{Qh:'2600',Qc:'1600',W:'1000'},['COP','COPb']);
 close(r.computedValues.COP,1.6);
 close(r.computedValues.COPb,2.6);
 taught(r,'COP');taught(r,'COPb');
 const c=solve('carnot12',{Th:'300',Tc:'270'},['eta','COPc','COPh']);
 close(c.computedValues.eta,.1);
 close(c.computedValues.COPc,9);
 close(c.computedValues.COPh,10);
 ['eta','COPc','COPh'].forEach(x=>taught(c,x));
});
test('modelo Fe-C: perlita verificada en composiciones hipo e hipereutectoides',()=>{
 for(const C of [0.4,1.2]){
  const r=solve('hierro5',{C:String(C),__variant:'libro'},['pearl']);
  const expected=C<=.77?100*(C-.02)/(.77-.02):100*(6.67-C)/(6.67-.77);
  close(r.computedValues.pearl,expected);
  taught(r,'pearl');
 }
});
test('circuitos RLC y RL: reactancia y fase con expresiones comprobables',()=>{
 const rl=solve('rlc13',{__variant:'RL',R:'8',f:'50',L:'20',I:'2'},['XL','Z','phi','P','Q']);
 close(rl.computedValues.XL,2*Math.PI);
 taught(rl,'XL');
 taught(rl,'phi');
 const rc=solve('rlc13',{__variant:'RC',R:'8',f:'50',C:'100',I:'2'},['XC','Z','phi','P','Q']);
 close(rc.computedValues.XC,1e6/(2*Math.PI*50*100));
 taught(rc,'XC');
 taught(rc,'phi');
});
test('ninguna fórmula inválida se presenta como despeje científico contrastado',()=>{
 const ids=[
  ['motorcc4',{__variant:'derivacion',U:'230',I:'20',Rf:'230',Ra:'0.6',brush:'2'}],
  ['mallas3',{R1:'10',R2:'15',Rc:'5',E1:'12',E2:'6'}],
  ['lazo11',{__variant:'positiva',G:'0.5',H:'0.2'}],
  ['equivalentes3',{__variant:'triangulo',Ra:'3',Rb:'6',Rc:'9'}]
 ];
 for(const [id,data] of ids){
  const r=solve(id,data);
  for(const s of r.teachingSteps)if(s.hasSymbolicFormula)assert.equal(s.formulaCheck,'Fórmula y regla de cálculo coherentes',id+' '+s.output);
 }
});
