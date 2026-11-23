import test from 'node:test';import assert from 'node:assert/strict';
import {tensile,dimension,hardness,stressCurve} from '../js/blocks8to13.js';
const near=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('B9: problema original de tracción elástica, 45 mm 111,33 kN',()=>{
 const r=tensile({F:111.33,L:300,d:45,E:207,limit:250});near(r.raw,111330*300/(Math.PI*45**2/4*207000));assert.ok(r.steps.join(' ').includes('69,999')); 
});
test('B9: barra por tensión y alargamiento de 0,05 mm',()=>{
 const f={F:'10',L:'1000',E:'200',delta:'.05',stress:'150'};
 near(dimension(f).raw,Math.sqrt(4/Math.PI*Math.max(10000/150,10000*1000/(200000*.05))));
 near(dimension({...f,delta:'.5'}).raw,Math.sqrt(4/Math.PI*Math.max(10000/150,10000*1000/(200000*.5))));
});
test('B9: tres ensayos distintos con control geométrico',()=>{
 const f={mode:'brinell',F:'2942',D:'10',d:'4',energy:'60',section:'.8'};
 near(hardness(f).raw,.102*2*2942/(Math.PI*10*(10-Math.sqrt(100-16))));
 near(hardness({...f,mode:'vickers'}).raw,.1891*2942/16);
 near(hardness({...f,mode:'charpy'}).raw,75);
 assert.throws(()=>hardness({...f,d:'10'}),/menor/);
});
test('B9: curva tabulada y dominio elástico inicial',()=>{
 const r=stressCurve({table:'0;0\n0.0005;100\n0.001;210'});near(r.raw,200);assert.match(r.extra,/svg/);
 assert.throws(()=>stressCurve({table:'0;0\n0;100'}),/aumentar/);
});
