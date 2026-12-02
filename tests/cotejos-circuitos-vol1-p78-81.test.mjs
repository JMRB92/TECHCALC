// Fuente comprobada visualmente en libro I, hoja 40 (pp.78-79) y hoja 41 (pp.80-81).
import test from 'node:test';
import assert from 'node:assert/strict';
import {solveSystem} from '../js/electric3.js';
import {EJEMPLOS_COTEJADOS_H,sourceNoticeH} from '../js/theory-h-source-index.js';
const near=(x,y,tol=1e-10)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),x+' versus '+y);
test('B3 libro I p78-79, problema 4: ocho resistencias y tres fuentes con signo',()=>{
 const resistances=[5,3,1,6,4,2,2,1],sources=[-24,36,12];
 const R=resistances.reduce((x,y)=>x+y,0),U=sources.reduce((x,y)=>x+y,0);
 near(R,24);near(U,24);
 const I=U/R;near(I,1);
 // Las diferencias de potencial son las indicadas para los recorridos del original.
 near((5+3+1)*I-(-24),33);
 near((1+6+4+2)*I-(-24+36),1);
 near((2+2+1)*I-(36+12),-43);
});
test('B3 libro I p79-81, problema 5: Cramer contra solver nodal de dos mallas',()=>{
 const determinant=10*8-(-5)*(-5);
 const Ia=(36*8-(-5)*6)/determinant;
 const Ib=(10*6-(-5)*36)/determinant;
 const [solA,solB]=solveSystem([[10,-5],[-5,8]],[36,6]);
 near(determinant,55);near(Ia,318/55);near(Ib,240/55);
 near(solA,Ia);near(solB,Ib);
 const branch=Ia-Ib,voltage=5*branch;
 near(branch,78/55);near(voltage,78/11);
 near(36*Ia,208.14545454545455);
 near(12*Ib,52.36363636363637);
 near(6*Ib,26.181818181818183);
 assert.equal(EJEMPLOS_COTEJADOS_H[3].length,2);
 assert.ok(sourceNoticeH(3).includes('7,091 V'));
});
