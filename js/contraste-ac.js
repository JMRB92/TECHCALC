/** Incremento AC. Soluciones por familia cotejadas con el volumen II escaneado.
 * Solo se añaden resultados calculados por TECHCALC; nada se transcribe ni redistribuye.
 * IMPORTANTE: las variantes del simulador son adaptaciones, no resultados del libro.
 */
const FACTS = [
 {id:'B11-P10',prefix:'libro-f-b11-',kinds:['k-min','k-max','coef-const','coef-s2','fila-s1','estable'],block:11,leaf:'69–70',pages:'137–138',problem:10,heading:'Routh de lazo cerrado: condición y límites de k',status:'Modelo característico original: s³+3s²+13s+(5−k); intervalo abierto −34 < k < 5.',limits:'La estabilidad en los extremos no es asintótica. El resultado depende del signo de la realimentación y de que el modelo sea el cúbico indicado.'},
 {id:'B11-P12',prefix:'libro-f-b11-bloques-',block:11,leaf:'70',pages:'139',problem:12,heading:'Reducción de bloques en serie, paralelo y retorno',status:'La fuente expresa la transferencia general (G₁G₂+G₃)/[1+H₁(G₁G₂+G₃)]. TECHCALC añade magnitudes numéricas exclusivamente como adaptación.',limits:'Las ganancias numéricas son estáticas; no representan los polos, retardos ni estabilidad de bloques dinámicos arbitrarios.'},
 {id:'B12-P19',prefix:'libro-f-b12-prony-',block:12,leaf:'91',pages:'181',problem:19,heading:'Freno de Prony y motor monocilíndrico de dos tiempos',status:'Datos originales: 0,87 kg, brazo 0,955 m, 4000 rpm, 15 % de pérdidas y límite de 12 kgf/cm². Fórmulas y unidades cotejadas.',limits:'Distinguir cálculo sin redondeo de los redondeos impresos (potencia útil ≈3413,86 W; cilindrada ≈51,0 cm³). La presión media es un dato de modelo, no una indicación para montaje.'},
 {id:'B12-P4',prefix:'libro-f-b12-bomba-',block:12,leaf:'94',pages:'187',problem:4,heading:'Balance de frigorífico y bomba de calor con pérdidas',status:'La fuente expone el balance Q_f+W=Q_c+pérdidas y el coeficiente útil de cada modo, sin fijar datos numéricos. Todos los valores de TECHCALC son adaptaciones.',limits:'Si las pérdidas salen del volumen de control, COP_bomba= COP_frigorífico+1−pérdidas/W. La igualdad usual sin pérdidas no es válida automáticamente.'},
 {id:'B13-P2',prefix:'libro-f-b13-r-',block:13,leaf:'101–102',pages:'201–202',problem:2,heading:'Circuito monofásico puramente resistivo',status:'Fuente: U=220 V, R=10 Ω; I=22 A; P=4840 W; Q=0 var y sin desfase.',limits:'Modelo eficaz senoidal ideal; el resultado no sustituye una comprobación de diseño eléctrico.'},
 {id:'B13-P3',prefix:'libro-f-b13-rl-',block:13,leaf:'102',pages:'203',problem:3,heading:'Circuito R–L: fasores y diferencia de redondeos',status:'Fuente: U=220 V, R=10 Ω, L=0,032 H, f=50 Hz; el libro aproxima X_L a 10 Ω antes de calcular.',limits:'Al utilizar X_L=2πfL sin redondear cambian ligeramente intensidad y potencias; el signo de Q es positivo y la corriente se retrasa.'},
 {id:'B13-P4',prefix:'libro-f-b13-rc-',block:13,leaf:'103',pages:'204–205',problem:4,heading:'Circuito R–C: fasores y diferencia de redondeos',status:'Fuente: U=220 V, R=10 Ω, C=318 µF, f=50 Hz; el libro aproxima |X_C| a 10 Ω antes de calcular.',limits:'Con el componente real sin redondear varían las cifras; Q es negativa y la corriente se adelanta respecto de la tensión.'}
];
export const FAMILIAS_AC=Object.freeze(FACTS.map(f=>Object.freeze(f)));
export function familyForAC(kind){
 if(typeof kind!=='string')return null;
 return FACTS.find(f=>f.kinds ? f.kinds.some(k=>kind===f.prefix+k) : kind.startsWith(f.prefix))||null;
}
const round=(v,unit='')=>`${Number(v.toPrecision(10)).toLocaleString('es-ES',{maximumFractionDigits:6})}${unit?' '+unit:''}`;
/** Oráculos separados de los generadores de ejercicios. Solo magnitudes del problema con datos base. */
export function sourceOracleAC(id){
 const pi=Math.PI;
 if(id==='B11-P10')return {kMin:-34,kMax:5,firstRowAtZero:34/3,denominatorCoefficients:[1,3,13,5]};
 if(id==='B11-P12')return {equivalent:`(G₁G₂+G₃)/(1+H₁(G₁G₂+G₃))`};
 if(id==='B12-P19'){
  const force=.87*9.81,torque=force*.955,omega=2*pi*4000/60,output=torque*omega,indicated=output/.85,pressure=12*9.81e4;
  return {force,torque,omega,output,indicated,loss:indicated-output,pressure,displacement:indicated/(pressure*(4000/60))*1e6};
 }
 if(id==='B12-P4')return {energyBalance:'Q_f+W=Q_c+pérdidas',copFr:'Q_f/W',copPump:'Q_c/W'};
 if(id==='B13-P2')return {Z:10,I:22,P:4840,Q:0,S:4840,phi:0};
 if(id==='B13-P3'||id==='B13-P4'){
  const inductive=id==='B13-P3',X=inductive?2*pi*50*.032:1/(2*pi*50*318e-6),Z=Math.hypot(10,X),I=220/Z,P=I*I*10,Q=(inductive?1:-1)*I*I*X,phi=(inductive?1:-1)*Math.atan2(X,10)*180/pi;
  return {X,Z,I,P,Q,S:220*I,phi,rounded:{X:10,Z:Math.hypot(10,10),I:220/Math.hypot(10,10),P:2420,Q:inductive?2420:-2420,phi:inductive?45:-45}};
 }
 return null;
}
export function sourceRowsAC(f){
 const o=sourceOracleAC(f.id);if(!o)return [];
 if(f.id==='B11-P10')return [['Intervalo estable, con k real','−34 < k < 5'],['Fila s¹ cuando k=0',round(o.firstRowAtZero)],['Polinomio característico','s³+3s²+13s+(5−k)']];
 if(f.id==='B11-P12')return [['Transferencia cerrada','(G₁G₂+G₃)/(1+H₁(G₁G₂+G₃))']];
 if(f.id==='B12-P19')return [['Fuerza F',round(o.force,'N')],['Par de freno',round(o.torque,'N·m')],['Velocidad angular',round(o.omega,'rad/s')],['Potencia útil (sin redondeo)',round(o.output,'W')],['Potencia indicada (sin redondeo)',round(o.indicated,'W')],['Pérdidas mecánicas',round(o.loss,'W')],['Presión media límite',round(o.pressure,'Pa')],['Cilindrada (sin redondeo)',round(o.displacement,'cm³')]];
 if(f.id==='B12-P4')return [['Conservación de energía','Q_f+W=Q_c+pérdidas'],['COP frigorífico','Q_f/W'],['COP bomba de calor','Q_c/W']];
 if(f.id==='B13-P2')return [['Impedancia',round(o.Z,'Ω')],['Intensidad',round(o.I,'A')],['Potencia activa',round(o.P,'W')],['Potencia reactiva',round(o.Q,'var')],['Desfase',round(o.phi,'°')]];
 return [['Reactancia física, sin redondeo',round(o.X,'Ω')],['Impedancia física, sin redondeo',round(o.Z,'Ω')],['Intensidad física, sin redondeo',round(o.I,'A')],['Potencia activa física',round(o.P,'W')],['Potencia reactiva física',round(o.Q,'var')],['Desfase físico',round(o.phi,'°')],['Potencia activa con X=10 Ω',round(o.rounded.P,'W')],['Potencia reactiva con X=10 Ω',round(o.rounded.Q,'var')]];
}
export function renderScientificAC(kind,esc,reveal=false,seed=0){
 const f=familyForAC(kind);if(!f)return '';
 const source=`Volumen II; páginas impresas ${f.pages}; hojas PDF ${f.leaf}; problema ${f.problem}`;
 const original=seed%4===0;
 const rows=reveal&&original?sourceRowsAC(f).map(([magnitude,value])=>`<tr><th scope="row">${esc(magnitude)}</th><td>${esc(value)}</td></tr>`).join(''):'';
 const table=reveal&&original?`<div class="ac-table-scroll" tabindex="0" role="region" aria-label="Contraste completo del problema ${esc(f.problem)}"><table><caption>Resultados recalculados, no reproducciones editoriales</caption><thead><tr><th scope="col">Magnitud</th><th scope="col">Resultado</th></tr></thead><tbody>${rows}</tbody></table></div>`:reveal?'<p class="small">Esta variante es una adaptación; los resultados numéricos de la fuente no se aplican sin recalcular con los datos del ejercicio.</p>':'<p class="small">Los valores de contraste permanecerán ocultos hasta consultar la solución, acertar o realizar dos intentos.</p>';
 return `<details class="evidencia-l evidencia-ac"><summary>Contraste científico del problema · ${esc(f.heading)}</summary><div class="evidence-body"><p><strong>Procedencia:</strong> ${esc(source)}.</p><p>${esc(f.status)}</p><p><strong>Condiciones de validez:</strong> ${esc(f.limits)}</p>${table}<p class="small">Las demás semillas son adaptaciones didácticas; los valores anteriores solo corresponden a los datos originales. Fuentes originales fuera del ZIP por derechos no acreditados.</p></div></details>`;
}

/** Solo para fichas cuya solución ya se ha autorizado. */
export function printSourceComparisonAC(ex,esc){
 const f=familyForAC(ex?.kind);if(!f)return '';
 const original=ex.seed%4===0;
 const values=original?sourceRowsAC(f).map(([m,v])=>`<tr><th scope="row">${esc(m)}</th><td>${esc(v)}</td></tr>`).join(''):'';
 return `<section class="exercise-print-science"><h2>Contraste con el problema de referencia</h2><p>Volumen II; p. ${esc(f.pages)}, problema ${f.problem}. ${esc(f.status)}</p><p><strong>Limitaciones:</strong> ${esc(f.limits)}</p>${values?`<table><thead><tr><th>Magnitud</th><th>Resultado recalculado</th></tr></thead><tbody>${values}</tbody></table>`:'<p>Esta semilla es una adaptación; las magnitudes numéricas de la ficha no se atribuyen al libro.</p>'}</section>`;
}
