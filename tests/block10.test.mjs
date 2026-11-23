import test from 'node:test';import assert from 'node:assert/strict';
import {homeUse,homeDrop,homeSection,homeSwitches} from '../js/blocks8to13.js';
const near=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('B10: potencia activa, intensidad con cosφ y energía',()=>{
 const f={U:230,P:3680,fp:1,hours:2,days:1};near(homeUse(f).raw,16);assert.match(homeUse(f).extra,/7,36/);
 near(homeUse({...f,fp:'.8'}).raw,20);
});
test('B10: ejemplo histórico de caída de tensión sin redondeo intermedio',()=>{
 const r=homeDrop({U:220,L:10,I:4000/220,S:6,rho:.017});near(r.raw,1.0303030303);
 assert.match(r.warning,/NO|no contempla/i);
});
test('B10: sección teórica y rechazo de límites inválidos',()=>{
 const r=homeSection({U:220,L:30,I:10,rho:.017,limit:1});near(r.raw,2*.017*30*10/2.2);
 assert.match(r.warning,/NO es una sección comercial/);
 assert.throws(()=>homeSection({U:220,L:30,I:10,rho:.017,limit:0}),/encima|mayor/);
});
test('B10: estados de alumbrado simple y conmutado',()=>{
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)near(homeSwitches({mode:'conmutada',A:a,B:b}).raw,a^b);
 near(homeSwitches({mode:'simple',A:1,B:0}).raw,1);
});
