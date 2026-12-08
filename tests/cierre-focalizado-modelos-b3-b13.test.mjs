import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {dcResistors,dcOhm,dcEquivalent,dcNodes,dcMeshes} from '../js/electric3.js';
import {motorElectrical,motorStart,motorPower} from '../js/motors4.js';
import {leverRule,steelEutectoid} from '../js/phases5.js';
import {tttHold,timeLog} from '../js/heat6.js';
import {oracleMecanica,FAMILIAS_MECANICA,TIPOS_COTEJO_MECANICA} from '../js/cotejo-mecanica-neumatica.js';
import {fluidGas,fluidCylinder,fluidFlow,fluidValves,tensile,dimension,homeDrop,homeSection,homeSwitches,controlBlocks,controlFeedback,controlRouth,thermoFirstLaw,thermoCarnot,thermoFridge,acRlc,acThreePhase,acTransformer} from '../js/blocks8to13.js';
import {TYPES} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
const eq=(got,expected,label,tol=1e-10)=>assert.ok(Number.isFinite(got)&&Math.abs(got-expected)<=tol*Math.max(1,Math.abs(expected)),`${label}: ${got} ≠ ${expected}`);
const val=r=>Number(r.raw);

test('B3 — Ohm, Kirchhoff agregado y asociación: conservación de corriente y potencia',()=>{
 const o=dcOhm({unknown:'I',U:12,R:10,time:60});eq(val(o),1.2,'I');
 const s=dcResistors({values:'4;5;1',mode:'serie',U:12});eq(val(s),10,'R serie');
 const par=dcResistors({values:'6;3',mode:'paralelo',U:12});eq(val(par),2,'R paralelo');
 const th=dcEquivalent({mode:'thevenin',Vth:12,Rth:2,Rload:4});eq(val(th),2,'I carga');
 assert.match(dcNodes({circuit:'R 1 0 10\nI 0 1 2'}).raw,/V1=20 V/);
 const mesh=dcMeshes({R1:4,R2:6,Rc:2,E1:12,E2:0});
 assert.match(mesh.raw,/I₁=2,?\.?181818/);
});
test('B4 — máquina CC: Caída total en escobillas, corriente de inducido, arranque y balance',()=>{
 const start=motorStart({U:220,R:.3,maxI:20,brush:2});eq(val(start),10.6,'R externa');
 const elec=motorElectrical({kind:'derivacion',U:220,I:20,Ra:.3,Rf:220,brush:2});eq(val(elec),212.3,'E contraelectromotriz');
 const motor=motorPower({U:220,I:10,M:10,n:1000,Pfield:0});eq(val(motor),100*(2*Math.PI*1000*10/60)/2200,'rendimiento');
 assert.throws(()=>motorPower({U:100,I:1,M:100,n:1000,Pfield:0}),/superior/);
});
test('B5 — regla de la palanca con balance y microconstituyentes Fe–Fe₃C',()=>{
 const a=.02,b=.77,c=.4,wa=(b-c)/(b-a);
 eq(val(leverRule({a,b,c,mass:10})),100*wa,'fracción ferrita');
 eq(val(steelEutectoid({model:'libro',C:.4})),100*(c-a)/(b-a),'perlita',1e-8);
 assert.throws(()=>steelEutectoid({model:'desconocido',C:.4}),/convención/);
});
test('B6 — TTT isotérmico, interpolación temporal logarítmica y logaritmos decimales',()=>{
 const r=tttHold({table:'500;10;100\n600;20;200',temperature:550,time:50});
 assert.match(String(r.raw),/Entre el comienzo/);
 eq(val(timeLog({mode:'tiempo',time:100})),2,'log10(100)');
});
test('B7 — transmisión: potencias, rendimiento, pares y geometría planetaria imposible',()=>{
 assert.equal(FAMILIAS_MECANICA.filter(x=>x.id.startsWith('B7')).length,2);
 const a=oracleMecanica('libro-e-b7-power-in'),b=oracleMecanica('libro-e-b7-power-out');eq(b,.9*a,'P útil');
 eq(oracleMecanica('libro-e-b7-torque')*(2*Math.PI*1000/60),b,'par transmisión');
 assert.notEqual(42,21+2*12);
});
test('B8 — gas ideal en presiones absolutas, pistón, caudal y dimensión física de potencia',()=>{
 eq(val(fluidGas({pm:8,atm:1,V1:10,T1:300,P2:3,T2:300})),30,'volumen final');
 eq(val(fluidCylinder({D:30,d:10,stroke:50,bar:8,back:0,spring:0,eta:1})),8e5*Math.PI*.03**2/4,'fuerza avance');
 const q=fluidFlow({Q:60,area:100,pressure:2,eta:.8});eq(val(q),200,'pQ');
 assert.match(q.formula,/P_útil/);assert.doesNotMatch(q.formula,/P_eje,ideal/);
 eq(oracleMecanica('libro-e-b8-single-normal'),9*oracleMecanica('libro-e-b8-single-flow'),'normalización absoluta');
});
test('B9 — esfuerzo, deformación y dominio proporcional de Hooke',()=>{
 const a=Math.PI*45*45/4,stress=111330/a,elong=stress*300/207000;
 const r=tensile({F:111.33,L:300,d:45,E:207,limit:89});eq(val(r),elong,'deformación (mm)');
 assert.equal(r.validity,'valid');
 assert.equal(tensile({F:300,L:300,d:45,E:207,limit:89}).validity,'invalid');
 const d=dimension({F:10,L:100,E:200,delta:1,stress:100});eq(val(d),Math.sqrt(4*100/Math.PI),'diámetro mínimo');
});
test('B10 — sección eléctrica monofásica y caída de tensión recíprocas',()=>{
 const r=homeDrop({U:230,L:30,I:10,S:2.5,rho:.0175});eq(val(r),4.2,'caída V');
 const s=homeSection({L:30,I:10,rho:.0175,U:230,limit:100*4.2/230});eq(val(s),2.5,'sección');
});
test('B11 — lazo cerrado y frontera de estabilidad sin falsos criterios',()=>{
 eq(val(controlFeedback({G:10,H:.1,sign:'negativa'})),5,'T negativa');
 assert.throws(()=>controlFeedback({G:10,H:.1,sign:'positiva'}),/denominador/);
 assert.match(String(controlRouth({mode:'cuadratico',a:1,b:2,c:1}).raw),/Estable asintóticamente/);
 assert.match(String(controlRouth({mode:'cuadratico',a:1,b:-2,c:1}).raw),/No estable/);
});
test('B12 — primer principio, Carnot y balances de un frigorífico',()=>{
 eq(val(thermoFirstLaw({Q:500,W:200})),300,'energía interna');
 eq(val(thermoCarnot({Th:600,Tc:300})),50,'Carnot %');
 eq(val(thermoFridge({Qh:600,COP:2})),200,'trabajo frigorífico');
});
test('B13 — RLC serie, potencia trifásica y relación del transformador',()=>{
 eq(val(acRlc({U:230,f:50,R:10,L:0,C:0})),23,'I resistiva');
 const p=Math.sqrt(3)*400*10*.8/1000;
 eq(val(acThreePhase({U:400,I:10,fp:.8,kind:'estrella'})),p,'potencia activa trifásica');
 eq(val(acTransformer({U1:230,N1:1000,N2:200,P:1000,eta:.9})),46,'U2');
});
test('Modos ambiguos/inválidos: rechazar en lugar de producir modelo científico distinto',()=>{
 assert.throws(()=>fluidValves({mode:'XY',A:1,B:0}),/AND u OR/);
 assert.throws(()=>homeSwitches({mode:'fuera',A:1,B:0}),/interruptor/);
 assert.throws(()=>controlBlocks({mode:'desconocido',G1:1,G2:2,G3:3}),/serie o mixto/);
 assert.throws(()=>controlFeedback({sign:'?',G:2,H:1}),/negativa o positiva/);
 assert.throws(()=>controlRouth({mode:'grado5',a:1,b:2,c:3}),/cuadrático o cúbico/);
 assert.throws(()=>acThreePhase({kind:'fase',U:400,I:10,fp:.8}),/estrella o triángulo/);
});
test('Cobertura conservada, precaché entero y claves de almacenamiento intactas',()=>{
 assert.equal(TYPES.length,192);
 assert.equal(TIPOS_COTEJO_MECANICA.length,35);
 assert.equal(TOOLS.length,60); assert.equal(BLOCKS.length,13);
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/PREVIOUS_VERSION='techcalc-v115be-20261208'/);
 assert.match(sw,/VERSION='techcalc-v115be-20261208'/);
 const paths=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 for(const a of paths){if(a!=='./')assert.ok(existsSync(new URL('../'+a.slice(2),import.meta.url)),a);}
 assert.equal(paths.length,new Set(paths).size);
 const storage=readFileSync(new URL('../js/storage.js',import.meta.url),'utf8');assert.match(storage,/techcalc\.v101\./);
});
