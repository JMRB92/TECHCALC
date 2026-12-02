// Cotejos calculados a partir de PDF ORIGINALES presentes en el ZIP privado del usuario.
// La app NO almacena ni redistribuye los PDF: solo identidades matemáticas, datos numéricos
// mínimos para verificar operaciones y advertencias de erratas de las fuentes.
import test from 'node:test';
import assert from 'node:assert/strict';
import {solveSystem} from '../js/electric3.js';
import {leverRule,phaseDiagram,DIAGRAM_DEFAULT} from '../js/phases5.js';
import {motorElectrical,motorStart} from '../js/motors4.js';
import {controlRouth,thermoFridge,acWave,dimension,homeUse,homeDrop,acThreePhase} from '../js/blocks8to13.js';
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


test('PDF original B9, p. 1/5: alargamiento de 0,05 mm, errata de factor 10 en solución',()=>{
 // 8500 kp, E=2,1·10^6 kp/cm², L=400 mm, ΔLmáx=50 milésimas =0,05 mm.
 // La fuente calcula 0,5 mm y obtiene d≈2,03 cm, contradiciendo el enunciado.
 const kpToN=9.80665,Fkp=8500,EMod=2.1e6,allowed=5000;
 const FkN=Fkp*kpToN/1000, E=EMod*kpToN/100, sigmaAdm=allowed*kpToN/100;
 const L=400,delta=.05;
 // En cm²: E=2,1e6 kp/cm², σ=E*(0,05/400)=262,5 kp/cm².
 const expectedCm2=Fkp/(EMod*(delta/L));
 near(expectedCm2,32.38095238095238,1e-8);
 const expectedDiameterMm=10*Math.sqrt(4*expectedCm2/Math.PI);
 near(expectedDiameterMm,64.208,0.03);
 const model=dimension({F:FkN,L,E:E/1000,delta,stress:sigmaAdm});
 near(model.raw,expectedDiameterMm,1e-8);
 assert.ok(Math.abs(model.raw/10-2.03)>4);
});

test('PDF original B10, p. 1/8: 4000 W a 220 V y caída de tensión cobre ida/vuelta',()=>{
 const U=220,P=4000,L=10,S=6,rho=.017,I=P/U;
 near(homeUse({U,P,fp:1,hours:1,days:1}).raw,I);
 const R=2*rho*L/S,drop=I*R;
 near(R,0.056666666666666664,1e-10);
 near(homeDrop({U,L,I,S,rho}).raw,drop,1e-9);
 near(drop,1.0303030303030303,1e-10);
 // La solución impresa redondea R a 0,056 Ω y ΔU a 1,02 V.
});

test('PDF original B13, p. 1/14: triángulo trifásico equilibrado, líneas de 110 V',()=>{
 const U=110,phaseI=U/5,lineI=Math.sqrt(3)*phaseI,fp=Math.cos(Math.PI/4);
 near(phaseI,22);
 near(lineI,38.1051177665153,1e-8);
 const P=3*U*phaseI*fp;
 near(acThreePhase({U,I:lineI,fp,kind:'triangulo'}).raw,P/1000,1e-7);
});


test('Volumen I escaneado, p. impresa 126 (PDF 64): problema 3, regla de la palanca',()=>{
 // SOLUCIÓN original inspeccionada visualmente en página escaneada.
 // Composiciones de las fases A: 53% líquido y 63,5% sólido; 1/3 líquido, 2/3 sólido.
 const liq=53,sol=63.5,C=(liq+2*sol)/3;
 near(C,60);
 near(leverRule({a:liq,b:sol,c:C,mass:3}).raw,100/3,1e-8);
});
test('Volumen I escaneado, p. impresa 127 (PDF 64): problema 4, tabla de líneas',()=>{
 // 6 coordenadas leídas de la tabla del original, no de la matriz secundaria.
 const expected=[[0,1200,1200],[20,1170,1080],[40,1115,1005],[60,1045,935],[80,945,880],[100,835,835]];
 assert.deepEqual(DIAGRAM_DEFAULT.split('\n').map(line=>line.split(';').map(Number)),expected);
 for(const [x,liquidus,solidus] of expected){
  if(liquidus===solidus)continue;
  const r=phaseDiagram({table:DIAGRAM_DEFAULT,composition:x,temperature:(liquidus+solidus)/2});
  assert.equal(r.raw,'Región sólido + líquido');
 }
});


test('Volumen II escaneado, p. impresa 137 (PDF 69): problema 10, rango de K',()=>{
 // Lazo unitario negativo del original: P(s)=s³+3s²+13s+(5-K).
 // Estabilidad asintótica si -34<K<5; el límite no se asume estable.
 for(const K of [-33.9,-1,0,4.99])
  assert.equal(controlRouth({mode:'cubico',a:1,b:3,c:13,d:5-K}).raw,'Estable asintóticamente');
 for(const K of [-35,6])
  assert.equal(controlRouth({mode:'cubico',a:1,b:3,c:13,d:5-K}).raw,'No estable asintóticamente');
 for(const K of [-34,5])
  assert.throws(()=>controlRouth({mode:'cubico',a:1,b:3,c:13,d:5-K}),/frontera/);
});
test('Volumen II escaneado, p. impresa 136 (PDF 69): problema 9, fila Routh de ceros',()=>{
 // P(s)=s³+2s²−s−2 tiene fila de ceros; el original usa polinomio auxiliar.
 // TECHCALC no debe declarar estabilidad normal sin tratar este caso especial.
 assert.throws(()=>controlRouth({mode:'cubico',a:1,b:2,c:-1,d:-2}),/frontera/);
});
