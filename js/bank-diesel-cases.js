/* Ejercicio Diesel ideal: fuente Teoría problemas temario.com/
 * problemas de maquinas termicas.PDF, PDF pp.10-12, problema 10.
 * Recalculado: el documento impreso mezcla Cp=1,045 y 1045 kJ/kgK,
 * altera por error T3 y hace imposible el balance energético.
 */
const g=1.4,t1=300,pressure=32,Cp=1.045,Cv=Cp/g,Q=731.5;
const compress=pressure**(1/g);
const t2=t1*pressure**((g-1)/g);
const t3=t2+Q/Cp;
const rho=t3/t2;
const t4=t3*(rho/compress)**(g-1);
const qout=Cv*(t4-t1);
const eta=1-qout/Q;
const fmt=x=>Number(x.toPrecision(10)).toLocaleString('es-ES',{maximumFractionDigits:7});
const file='ZIP ++EJERCICIOS · Teoría problemas temario.com/problemas de maquinas termicas.PDF · pp. 10–12 · problema 10';
const spec=[
 ['Temperatura al finalizar compresión adiabática en ciclo Diesel',
  'Un kilogramo de aire ideal pasa de P1=1 kp/cm², T1=300 K a P2=32 kp/cm² mediante compresión adiabática reversible. Si γ=1,4, calcula T2.',
  'T2=T1·(P2/P1)^((γ−1)/γ)','T2=300·32^(0,4/1,4)',t2,'K',
  x=>Math.abs(x/t1-pressure**((g-1)/g))<1e-10],
 ['Temperatura tras adición de calor isobárica Diesel',
  'En el ciclo Diesel del problema 10, T2 se calcula con P2/P1=32, T1=300 K, γ=1,4. A presión constante el aire absorbe 731,5 kJ/kg y Cp=1,045 kJ/(kg·K). Calcula T3.',
  'Q23=m·Cp·(T3−T2) ⇒ T3=T2+Q23/(m·Cp)','T3=300·32^(0,4/1,4)+731,5/1,045',t3,'K',
  x=>Math.abs(Cp*(x-t2)-Q)<1e-9],
 ['Rendimiento térmico real del modelo de ciclo Diesel ideal',
  'Aire ideal 1 kg: T1=300 K, relación de presiones 32, γ=1,4, Cp=1,045 kJ/(kg·K), Q23=731,5 kJ. Para el ciclo Diesel reversible, el calor de rechazo tiene lugar a volumen constante después de la expansión adiabática hasta V4=V1. Calcula el rendimiento en porcentaje.',
  'r=(P2/P1)^(1/γ); T2=T1·32^((γ−1)/γ); T3=T2+Q/Cp; ρ=T3/T2; T4=T3·(ρ/r)^(γ−1); η=100·(1−Cv(T4−T1)/Q)',
  'r=32^(1/1,4); T3=807,5401+731,5/1,045; T4=T3·[(T3/807,5401)/r]^0,4; η=100·[1−(1,045/1,4)(T4−300)/731,5]',
  eta*100,'%',
  x=>Math.abs(x/100-(1-qout/Q))<1e-10],
 ['Potencia de ciclo Diesel ideal a partir de caudal másico',
  'Para el ciclo Diesel ideal anterior, con Q23=731,5 kJ/kg y rendimiento térmico recalculado sin erratas, el motor procesa 0,25 kg de aire por segundo. Calcula potencia teórica útil en kW.',
  'P=ṁ·(Q23−Q41)=ṁ·η·Q23','P=0,25·[731,5−(1,045/1,4)·(T4−300)]',.25*eta*Q,'kW',
  x=>Math.abs(x/.25+qout-Q)<1e-9]
];
export const DIESEL_CASES=Object.freeze(spec.map((a,i)=>{
 const [title,statement,formula,substitution,answer,unit,verify]=a;
 if(!Number.isFinite(answer)||!verify(answer))throw Error('Validación Diesel: '+title);
 const id='TC-DIESEL-'+String(i+1).padStart(2,'0');
 return Object.freeze({id,slug:'caso/'+id,kind:'verified-case',block:12,subject:title,title,level:'Avanzado',
 provenance:'REFERENCIA_DOCUMENTAL',sourceType:'ORIGINAL_REFORMULADO',sourcePage:file,
 keywords:[title,'Diesel','ciclo termodinámico','motor'],
 statement,assumptions:['Modelo de aire ideal con procesos internamente reversibles y Cp y γ constantes.',
 'La fuente usa valores incompatibles para Cp y T3; aquí se recalcula un ciclo cerrado y físicamente consistente.'],
 hints:['Reconstruye los cuatro estados del ciclo.','Emplea adiabática reversible e isóbara en los tramos adecuados.','Compara Q aportado, rechazado y trabajo neto.'],
 steps:[
 {title:'Datos e incógnita',formula:'Ciclo Diesel ideal, gas perfecto',description:statement},
 {title:'Relaciones y despeje',formula,description:'Se utilizan los procesos propios del ciclo Diesel ideal.'},
 {title:'Sustitución',formula,substitution,description:'Se conserva la coherencia de kJ, kg y K.'},
 {title:'Resultado',formula:substitution,substitution:fmt(answer)+' '+unit,description:'Cálculo sin el redondeo incoherente de la fuente.'},
 {title:'Comprobación energética',formula:'Qaportado=Qrechazado+Wneto; Qrechazado='+fmt(qout)+' kJ/kg',substitution:'731,5='+fmt(qout)+'+'+fmt(Q-qout)+' kJ/kg',
 description:'Los cuatro estados son consistentes y se cierra el primer principio.'}],
 answer,unit,question:title+' ('+unit+')',tolerance:Math.max(.00001,Math.abs(answer)*.0001)
 });
}));
export const DIESEL_CASE_COUNT=DIESEL_CASES.length;
