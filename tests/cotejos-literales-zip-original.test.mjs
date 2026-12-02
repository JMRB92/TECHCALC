// Cotejos calculados a partir de PDF ORIGINALES presentes en el ZIP privado del usuario.
// La app NO almacena ni redistribuye los PDF: solo identidades matemáticas, datos numéricos
// mínimos para verificar operaciones y advertencias de erratas de las fuentes.
import test from 'node:test';
import assert from 'node:assert/strict';
import {solveSystem} from '../js/electric3.js';
import {motorElectrical,motorStart} from '../js/motors4.js';
import {controlRouth,thermoFridge,acWave} from '../js/blocks8to13.js';
const near=(actual,want,tol=1e-8)=>assert.ok(Math.abs(Number(actual)-want)<=tol,actual+' no coincide con '+want);

test('PDF original B3, p. 1/12: Kirchhoff con tres incógnitas y balance de potencia',()=>{
 const [I1,I2,I3]=solveSystem([[1,-1,-1],[20,4,0],[20,0,20]],[0,10,30]);
 near(I1,4/7);near(I2,-5/14);near(I3,13/14);
 near(I1-I2-I3,0);
 const joule=20*I1**2+4*I2**2+20*I3**2;
 near(joule,24.285714285714285,1e-9);
 // El PDF original redondea la potencia a 24,28 W.
 near(joule,24.28,0.01);
});

test('PDF original B4, p. 1/8: motor CC, distinguir el dato de la errata de solución',()=>{
 // El enunciado imprime Ra=0,3, Rex=0,2 y Rpolos=0,2 Ω.
 // En su solución, sin advertirlo, emplea Rpolos=0,02 Ω.
 const U=230,E=220,Ra=.3,Rex=.2,RpolosEnunciado=.2,RpolosSolucion=.02;
 const Rsource=Ra+Rex+RpolosSolucion;
 near(U/Rsource,442.3076923076923);
 const line=(U-E)/Rsource;
 near(line,19.23076923076923);
 near(motorElectrical({kind:'serie',U,I:line,Ra,Rs:Rex+RpolosSolucion,brush:0}).raw,E);
 near(motorStart({U,R:Rsource,maxI:U/Rsource,brush:0}).raw,0);
 near(U*line,4423.076923076923,1e-8);
 near(line**2*Rsource,192.3076923076923,1e-8);
 // No aceptar 442,31 A como consecuencia de los tres valores del ENUNCIADO.
 near(U/(Ra+Rex+RpolosEnunciado),328.5714285714286,1e-8);
 assert.ok(Math.abs(U/(Ra+Rex+RpolosEnunciado)-U/Rsource)>100);
});

test('PDF original B11, p. 1/12: Routh polinomio 2s³ +7s² +3s +18K',()=>{
 // Primera columna: 2,7,(21-36K)/7,18K; 0<K<7/12.
 for(const K of [0.01,.2,.4,.58]){
  const r=controlRouth({mode:'cubico',a:2,b:7,c:3,d:18*K});
  assert.equal(r.raw,'Estable asintóticamente');
 }
 for(const K of [-.1,.6,1]){
  const r=controlRouth({mode:'cubico',a:2,b:7,c:3,d:18*K});
  assert.equal(r.raw,'No estable asintóticamente');
 }
 for(const K of [0,7/12])
  assert.throws(()=>controlRouth({mode:'cubico',a:2,b:7,c:3,d:18*K}),/frontera/);
});

test('PDF original B12, p. 1/12: COP frío del ciclo e identificación de errata',()=>{
 // -10 °C y 25 °C; el PDF usa 273,16 K de origen en vez de 273,15 K.
 // Una fracción 0,25 de COP ideal, calor cedido = 2600 J.
 const Tc=273.16-10,Th=273.16+25,copIdeal=Tc/(Th-Tc),copReal=copIdeal/4;
 near(copIdeal,263.16/35);
 near(copReal,1.8797142857142857);
 const Qh=2600,W=Qh/(1+copReal),Qc=Qh-W;
 near(thermoFridge({Qh,COP:copReal}).raw,W,1e-8);
 near(Qc,1697.1326520488144,1e-8);
 near(W,902.8673479511856,1e-8);
 // El documento redondea COP a 1,88 y ofrece 1697,28/902,81 J,
 // próximos, pero NO iguales a la cuenta sin redondeo.
 // El PDF muestra en el numerador de una ecuación Th, pero calcula con Tc.
 assert.ok(Th/(Th-Tc)>copIdeal);
});

test('PDF original B13, p. 1/10: v(t) sinusoidal, pulsación 314,16 rad/s',()=>{
 const omega=314.16,f=omega/(2*Math.PI),Vrms=100,phase=30;
 near(f,50,0.001);
 const result=acWave({V:Vrms,f,phase,time:0});
 near(result.raw,Vrms*Math.SQRT2*.5,1e-8);
});
