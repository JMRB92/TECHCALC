import test from 'node:test';
import assert from 'node:assert/strict';
import {PROFUNDIZACION_G} from '../js/theory-g-data.js';
const eq=(a,b)=>Math.abs(a-b)<1e-8;
const cases=[
 {id:1,n:6,anchor:'A+B=NAND',f:()=>[0,1].every(a=>[0,1].every(b=>{let nand=(x,y)=>1-(x&&y?1:0);return nand(nand(a,a),nand(b,b))===(a||b?1:0)}))},
 {id:2,n:4,anchor:'Y=¬S·I₀+S·I₁',f:()=>[0,1].every(S=>[0,1].every(I0=>[0,1].every(I1=>((1-S)*I0+S*I1)===(S?I1:I0))))},
 {id:3,n:1,anchor:'I=U/R; R=U/I',f:()=>[.5,2,10].every(R=>[1,3].every(I=>eq(R*I/I,R)&&eq(R*I/R,I)))},
 {id:4,n:1,anchor:'Iₐ=(U−E−Uₑ)/Rₐ; U=E+IₐRₐ+Uₑ',f:()=>[0,2].every(Ue=>{let U=240,Ia=10,Ra=.4,E=U-Ia*Ra-Ue;return eq((U-E-Ue)/Ra,Ia)&&eq(E+Ia*Ra+Ue,U)})},
 {id:5,n:2,anchor:'f_β=(C₀−C_α)/(C_β−C_α)',f:()=>[30,40,50].every(C0=>{let a=(70-C0)/50,b=(C0-20)/50;return eq(a+b,1)&&eq(a*20+b*70,C0)})},
 {id:6,n:3,anchor:'log₁₀t(T)',f:()=>[0,.25,.5,.75,1].every(a=>{let t=10**(Math.log10(10)*(1-a)+Math.log10(100)*a);return eq(Math.log10(t),1+a)})},
 {id:7,n:1,anchor:'n₂=n₁D₁/D₂',f:()=>[50,100,150].every(d1=>{let n1=1200,d2=200,n2=n1*d1/d2;return eq(n2*d2,n1*d1)})},
 {id:8,n:1,anchor:'A=F/p',f:()=>[.001,.02].every(A=>{let p=300000,F=p*A;return eq(F/A,p)&&eq(F/p,A)})},
 {id:9,n:2,anchor:'E=σ/ε; ε=σ/E',f:()=>[200e9,70e9].every(E=>{let eps=.0004,sig=E*eps;return eq(sig/eps,E)&&eq(sig/E,eps)})},
 {id:10,n:2,anchor:'S≈2ρLI/ΔU',f:()=>[1.5,2.5].every(S=>{let rho=.0175,L=20,I=10,du=2*rho*L*I/S;return eq(2*rho*L*I/du,S)})},
 {id:11,n:2,anchor:'T(s)=G(s)/(1+G(s)H(s))',f:()=>[.1,.3].every(H=>{let G=3,T=G/(1+G*H);return eq(T/(1-T*H),G)})},
 {id:12,n:3,anchor:'COP_calor=Q_c/W=COP_frío+1',f:()=>[300,500].every(Qf=>{let W=200,Qc=Qf+W;return eq(Qc/W,Qf/W+1)})},
 {id:13,n:5,anchor:'n=n_s(1−s)',f:()=>[.02,.04,.05].every(s=>{let ns=1500,n=ns*(1-s);return eq((ns-n)/ns,s)})}
];
for(const c of cases){
 test(`H despeje independiente bloque ${String(c.id).padStart(2,'0')}`,()=>{
  assert.ok(PROFUNDIZACION_G[c.id][c.n-1][1].includes(c.anchor),`B${c.id} fórmula publicada`);
  assert.ok(c.f(),`B${c.id}: equivalencia algebraica por sustitución`);
 });
}
