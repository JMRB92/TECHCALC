// Referencias visuales: volumen II, hoja 95 (págs.188-189) y hoja 96 (págs.190-191).
// Datos y fórmulas mínimos; originales escaneados permanecen en biblioteca privada.
import test from 'node:test';
import assert from 'node:assert/strict';
import {EJEMPLOS_COTEJADOS_H,sourceNoticeH} from '../js/theory-h-source-index.js';
import {thermoFridge} from '../js/blocks8to13.js';
const near=(x,y,tol=1e-10)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),x+' versus '+y);
test('B12 p.188 problema 5: COP 4, aproximadamente 28 y 40; imposibilidad sobre Carnot',()=>{
 const Tc=280,Th=290,copLimit=Tc/(Th-Tc);
 near(copLimit,28);
 const Qf1=2000,W1=500,Qh1=Qf1+W1;
 near(Qf1/W1,4);near(thermoFridge({Qh:Qh1,COP:Qf1/W1}).raw,W1);
 const Qh2=4142.86,Qf2=4000,W2=Qh2-Qf2;
 near(W2,142.86);
 assert.ok(Math.abs(Qf2/W2-copLimit)<0.001,'La tabla original presenta un redondeo en el ciclo 2');
 const Qh3=4100,W3=100,Qf3=Qh3-W3;
 near(Qf3/W3,40);
 assert.ok(Qf3/W3>copLimit,'El ciclo 3 rebasa el límite termodinámico');
});
test('B12 p.189 problema 6: calor y potencia formales, contradicción con Carnot',()=>{
 const sensibleWater=300*1*19,freeze=300*80,sensibleIce=300*.5*18;
 const Qtotal=(sensibleWater+freeze+sensibleIce)*4.18;
 near(Qtotal,135432);
 const Qf=463.98,Qh=536.7,W=Qh-Qf;
 near(W,72.72);
 const cycles=Qtotal/Qf,power=cycles*W/(28*60);
 near(cycles,291.8918918918919);near(power,12.634749034749039);
 const copFromDrawing=Qf/W,copCarnot=(273.15-18)/(23-(-18));
 assert.ok(copFromDrawing>copCarnot,'El diagrama es físicamente inconsistente');
 assert.ok(copFromDrawing/copCarnot>1.02,'La discrepancia no es un simple error del último decimal');
 const displayed=sourceNoticeH(12);
 assert.ok(displayed.includes('no es físicamente posible'));
});
test('B12 p.190-191 problema 7: refrigerante, título de vapor y balance del compresor',()=>{
 const m=120,Qh=m*8*4.18;
 const vaporized=m*(.75-.20),Qf=vaporized*5.6*4.18,W=Qh-Qf;
 near(vaporized,66);near(Qh,4012.8);near(Qf,1544.928);near(W,2467.872);
 near(thermoFridge({Qh,COP:Qf/W}).raw,W);
 const cited=EJEMPLOS_COTEJADOS_H[12];
 assert.ok(cited.some(e=>e.fuente.includes('p. 188')));
 assert.ok(cited.some(e=>e.fuente.includes('p. 189')));
 assert.ok(cited.some(e=>e.fuente.includes('p. 190-191')));
});
