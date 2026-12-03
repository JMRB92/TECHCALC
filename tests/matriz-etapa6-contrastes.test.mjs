
import test from 'node:test';
import assert from 'node:assert/strict';
import {timeLog} from '../js/heat6.js';
import {phaseDiagram,DIAGRAM_DEFAULT,leverRule} from '../js/phases5.js';
import {fluidValves,controlRouth,thermoEngine} from '../js/blocks8to13.js';

// Referencias tomadas de TECHCALC_MATRIZ_ETAPA6.xlsx (Library, etapa 6).
// Documento secundario, NO copia de escaneos ni prueba de contraste literal.
const near=(x,y,tol=0.005)=>assert.ok(Math.abs(Number(x)-y)<=tol,'Comparación '+x+' vs '+y);
test('B6 — 14 coordenadas logarítmicas de matriz, sin redondear prematuramente',()=>{
 const rows=[[199.5,2.2999429],[31623,4.5000030681],[7.94,.8998205024],
 [125.9,2.1000257301],[1.58,.198657087],[8.91,.949877704],
 [.63,-.2006594505],[6.31,.8000293592],[1,0],[15.85,1.2000292666],
 [5.01,.6998377259],[158.5,2.2000292666],[100,2],[2818.4,3.4500026302]];
 for(const [seconds,expected] of rows)near(timeLog({mode:'tiempo',time:seconds}).raw,expected,0.005);
});
test('B8 — válvula OR neumática: los cuatro estados de matriz',()=>{
 for(const a of [0,1])for(const b of [0,1]){
  const r=fluidValves({mode:'OR',A:a,B:b});
  assert.equal(Number(r.raw),Number(a||b));
 }
});
test('B11 — Routh cúbico, rango -34<K<5 de la primera familia matricial',()=>{
 for(const [K,stable] of [[-35,false],[-1,true],[0,true],[4,true],[6,false]]){
  const r=controlRouth({mode:'cubico',a:1,b:3,c:13,d:5-K});
  assert.equal(r.raw,stable?'Estable asintóticamente':'No estable asintóticamente','K='+K);
 }
 for(const K of [-34,5]){
  assert.throws(()=>controlRouth({mode:'cubico',a:1,b:3,c:13,d:5-K}),/frontera/);
 }
});
test('B11 — Routh cúbico, segundo polinomio: umbral K=0,6',()=>{
 for(const [K,stable] of [[.59,false],[1,true]]){
  const r=controlRouth({mode:'cubico',a:1,b:5,c:K,d:3});
  assert.equal(r.raw,stable?'Estable asintóticamente':'No estable asintóticamente','K='+K);
 }
 assert.throws(()=>controlRouth({mode:'cubico',a:1,b:5,c:.6,d:3}),/frontera/);
});
test('B12 — volumen por cilindro y admisión teórica de cuatro tiempos',()=>{
 const D=.08,stroke=.09,cylinders=4,rpm=4500;
 const cylinderCm3=1e6*Math.PI*D*D/4*stroke;
 near(cylinderCm3,452.3893421169,1e-5);
 near(cylinderCm3*cylinders,1809.5573684677,1e-5);
 near(cylinderCm3*cylinders*rpm/2/1000,4071.5040790524,1e-5);
 near(cylinderCm3*cylinders*rpm/2/1000*.75,3053.6280592893,1e-5);
 const pm=8,eta=.75;
 const expected=pm*1e5*(Math.PI*D*D/4*stroke*cylinders)*(rpm/120)*eta/1000;
 near(thermoEngine({cylinders,D:80,stroke:90,rpm,strokes:4,pm,eta}).raw,expected,1e-7);
});

test('B5 — diez interpolaciones de temperatura de la matriz histórica',()=>{
 const rows=[[10,1185,1140],[30,1142.5,1042.5],[50,1080,970],[70,995,907.5],[90,890,857.5]];
 for(const [composition,liq,sol] of rows){
  const r=phaseDiagram({table:DIAGRAM_DEFAULT,composition,temperature:(liq+sol)/2});
  const text=r.steps.join(' ');
  assert.ok(text.includes(String(liq).replace('.',','))||text.includes(String(liq)),'Líquido '+composition);
  assert.ok(text.includes(String(sol).replace('.',','))||text.includes(String(sol)),'Sólido '+composition);
 }
 for(const [temperature,expected] of [[1100,'Líquido'],[1020,'Región sólido + líquido'],[950,'Sólido']]){
  assert.equal(phaseDiagram({table:DIAGRAM_DEFAULT,composition:50,temperature}).raw,expected);
 }
 const a=36,b=67.1428571429,c=50;
 const want=(b-c)/(b-a);
 near(leverRule({a,b,c,mass:10}).raw,want*100,1e-6);
});
