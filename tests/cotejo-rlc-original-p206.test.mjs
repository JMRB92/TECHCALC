import test from 'node:test';
import assert from 'node:assert/strict';
import {acRlc,acWave} from '../js/blocks8to13.js';
import {EJEMPLOS_COTEJADOS_H,sourceNoticeH} from '../js/theory-h-source-index.js';

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8*Math.max(1,Math.abs(y)),x+' frente a '+y);

test('Original volumen II p206-207 problema 5: RLC serie, senoide y resonancia',()=>{
 const U=220,f=50,R=15,L=.025,C=200e-6,omega=2*Math.PI*f;
 const XL=omega*L,XC=1/(omega*C),X=XL-XC;
 const impedance=Math.hypot(R,X),current=U/impedance,phase=Math.atan2(X,R);
 const P=current**2*R,Q=current**2*X,S=U*current;
 near(XL,7.853981633974484);near(XC,15.915494309189533);
 near(impedance,17.02903363707562);
 near(current,12.919112422270157);
 near(phase*180/Math.PI,-28.255103562950215);
 near(P,2503.551986688826);near(Q,-1345.494404916786);
 near(Math.hypot(P,Q),S);
 assert.ok(X<0&&Q<0,'La carga es netamente capacitiva');
 near(acRlc({U,f,R,L:25,C:200}).raw,current);
 const peak=U*Math.SQRT2;
 near(peak,311.1269837220809);
 near(acWave({V:U,f,phase:0,time:2}).raw,peak*Math.sin(2*Math.PI*f*.002));
 near(acWave({V:U,f,phase:0,time:10}).raw,0);
 near(acWave({V:U,f,phase:0,time:15}).raw,-peak);
 near(1/(2*Math.PI*Math.sqrt(L*C)),71.1762543417177);
});

test('El problema original RLC se muestra como ejemplo, no como nuevo tipo de ejercicios',()=>{
 const h=sourceNoticeH(13),cases=EJEMPLOS_COTEJADOS_H[13]??[];
 assert.ok(cases.some(x=>x.fuente.includes('206–207')&&x.resultado.includes('−1345,49 var')));
 assert.ok(h.includes('f₀≈71,18 Hz'));
});
