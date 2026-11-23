import test from 'node:test';import assert from 'node:assert/strict';
import {leverRule,phaseDiagram,steelEutectoid,cooling,readBinaryDiagram,DIAGRAM_DEFAULT} from '../js/phases5.js';
const close=(x,y,t=1e-8)=>assert.ok(Math.abs(x-y)<t,`${x} != ${y}`);
test('Bloque 5: regla de palanca conserva masa y composición',()=>{
 const r=leverRule({a:20,b:70,c:40,mass:10});close(r.raw,60);assert.match(r.steps.join(' '),/40 %/);assert.match(r.extra,/4 kg/);
 for(const c of [20,30,40,50,70]){const x=leverRule({a:20,b:70,c,mass:10});assert.ok(x.raw>=0&&x.raw<=100);}
 assert.throws(()=>leverRule({a:20,b:70,c:80,mass:10}),/línea/);
});
test('Bloque 5: interpolación tabulada del volumen I problema 4',()=>{
 const r=phaseDiagram({table:DIAGRAM_DEFAULT,composition:10,temperature:1160});assert.equal(r.raw,'Región sólido + líquido');assert.match(r.steps.join(' '),/1185/);assert.match(r.steps.join(' '),/1140/);
 assert.match(r.extra,/svg/);
 assert.throws(()=>phaseDiagram({table:DIAGRAM_DEFAULT,composition:120,temperature:1000}),/fuera/);
 assert.throws(()=>readBinaryDiagram('20; 900; 950\n40; 800; 700'),/líquidus/);
});
test('Bloque 5: separación microconstituyentes y fases ferrita/cementita',()=>{
 const hyp=steelEutectoid({C:'0.4'});assert.ok(hyp.raw>50&&hyp.raw<52);assert.match(hyp.steps.join(' '),/Ferrita proeutectoide/);assert.match(hyp.steps.join(' '),/ferrita/);
 const hyper=steelEutectoid({C:'1.2'});assert.match(hyper.steps.join(' '),/Cementita proeutectoide/);
 const eut=steelEutectoid({C:'.76'});close(Number(eut.raw),100,1e-8);
 assert.throws(()=>steelEutectoid({C:3}),/entre/);
});
test('Bloque 5: curva por tramos y mesetas declaradas',()=>{
 const r=cooling({table:'0;900\n10;820\n20;740\n30;740\n50;600'});close(Number(r.raw),-300);assert.match(r.extra,/Meseta térmica/);
 assert.throws(()=>cooling({table:'0;800\n10;900\n5;700'}),/crecientes/);
});
