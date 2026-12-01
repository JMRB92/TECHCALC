/* Incremento T: modelos físicos originales y contraste de los problemas 2 y 6
   del volumen II. No incorpora páginas, figuras ni texto protegido. */
const PI=Math.PI;
const round=(v,n=6)=>Number(v.toFixed(n));
const assert=(condition,message)=>{if(!condition)throw Error(message);};

/** Modelo de descarga: la deformación total proviene de la lectura gráfica,
    mientras que la recuperación elástica se calcula desde la tensión realmente
    aplicada. El libro emplea otro modelo desde el límite elástico. */
export function steelDischarge({diameterMm=45,lengthMm=300,youngMPa=207000,
  appliedForceN=263000,graphTotalStrain=.001,bookElasticStressMPa=130}={}){
 const args=[diameterMm,lengthMm,youngMPa,appliedForceN,graphTotalStrain,bookElasticStressMPa];
 assert(args.every(Number.isFinite),'Los datos del ensayo deben ser finitos.');
 assert(diameterMm>0&&lengthMm>0&&youngMPa>0&&appliedForceN>=0&&graphTotalStrain>=0&&bookElasticStressMPa>=0,
  'Diámetro, longitud y módulo deben ser positivos; la deformación y la carga no pueden ser negativas.');
 const areaMm2=PI*diameterMm**2/4;
 const stressMPa=appliedForceN/areaMm2;
 const elasticRecoveredLengthMm=lengthMm*stressMPa/youngMPa;
 const totalExtensionMm=lengthMm*graphTotalStrain;
 const residualLinearMm=totalExtensionMm-elasticRecoveredLengthMm;
 const residualBookMm=totalExtensionMm-lengthMm*bookElasticStressMPa/youngMPa;
 return {areaMm2,stressMPa,totalExtensionMm,elasticRecoveredLengthMm,residualLinearMm,
  residualBookMm,differenceMm:residualBookMm-residualLinearMm,
  physicalNote:'La descarga lineal desde la tensión aplicada es una hipótesis; la curva de descarga real no se midió en la fuente.',
  source:'Volumen II, problema 2, páginas impresas 95–96 (hojas PDF 48–49)'};
}

/** Área triangular del libro: no equivale por sí misma a resiliencia recuperable
    si el punto de corte cae por encima del límite convencional. */
export function resilienceModels({youngMPa=8250,strainLimit=.016,conventionalYieldMPa=118.5}={}){
 assert([youngMPa,strainLimit,conventionalYieldMPa].every(Number.isFinite), 'Datos de resiliencia no finitos.');
 assert(youngMPa>0&&strainLimit>=0&&conventionalYieldMPa>0,'Datos de resiliencia fuera de dominio.');
 const predictedStressMPa=youngMPa*strainLimit;
 const bookTriangleJm3=.5*youngMPa*1e6*strainLimit**2;
 const capStrain=conventionalYieldMPa/youngMPa;
 const provisionalCappedJm3=.5*youngMPa*1e6*Math.min(strainLimit,capStrain)**2;
 return {predictedStressMPa,bookTriangleJm3,conventionalYieldMPa,capStrain,
  provisionalCappedJm3,exceedsConventionalYield:predictedStressMPa>conventionalYieldMPa,
  physicalNote:'El límite convencional de 0,2 % no define necesariamente el fin del régimen proporcional. El área truncada es orientativa, no resiliencia experimental certificada.',
  source:'Volumen II, problema 6, páginas impresas 102–103 (hojas PDF 52–53)'};
}

// La ficha solo aparece en materiales y se muestran resultados después de
// completar el intento, seleccionar modo aprendizaje o solicitar la solución.
const steelKinds=new Set(['b9-area','b9-stress','b9-strain','b9-elongation','b9-length','b9-allowable']);
const tensileKinds=new Set(['b9-young','b9-yield','b9-rupture','b9-ductility','b9-necking','b9-resilience']);
export function renderMaterialsT(kind,escapeHTML,reveal=false){
 if(typeof kind!=='string')return '';
 const name=kind.replace(/^libro-e-/, '');
 if(!steelKinds.has(name)&&!tensileKinds.has(name))return '';
 const esc=escapeHTML,fmt=(v,places=5)=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:places});
 let intro,details;
 if(steelKinds.has(name)){
  const m=steelDischarge();
  intro='<strong>Acero, problema 2:</strong> el libro calcula la descarga desde 130 MPa pese a aplicar 263 kN; se contrastan ambas hipótesis sin declararlas equivalentes.';
  details=`<dl class="model-t-grid"><div><dt>Sección original</dt><dd>${fmt(m.areaMm2)} mm²</dd></div><div><dt>Tensión con 263 kN</dt><dd>${fmt(m.stressMPa)} MPa</dd></div><div><dt>Alargamiento leído del gráfico</dt><dd>${fmt(m.totalExtensionMm)} mm</dd></div><div><dt>Residual según el procedimiento del libro</dt><dd>${fmt(m.residualBookMm)} mm ≈ 0,11 mm</dd></div><div><dt>Residual si la descarga es lineal desde la tensión real</dt><dd>${fmt(m.residualLinearMm)} mm</dd></div></dl><p class="small"><strong>Alcance:</strong> ${esc(m.physicalNote)}</p><p class="small">${esc(m.source)}.</p>`;
 }else{
  const m=resilienceModels();
  intro='<strong>Resiliencia, problema 6:</strong> el área triangular calculada en el libro extrapola la pendiente ideal hasta un valor superior al límite convencional de 0,2 %.';
  details=`<dl class="model-t-grid"><div><dt>Pendiente ideal</dt><dd>8.250 MPa</dd></div><div><dt>Deformación final del triángulo</dt><dd>0,016</dd></div><div><dt>Tensión que predice esa recta</dt><dd>${fmt(m.predictedStressMPa)} MPa</dd></div><div><dt>Límite convencional declarado</dt><dd>${fmt(m.conventionalYieldMPa)} MPa</dd></div><div><dt>Área triangular ideal del libro</dt><dd>${fmt(m.bookTriangleJm3,0)} J/m³</dd></div><div><dt>Triángulo truncado hipotéticamente en 118,5 MPa</dt><dd>${fmt(m.provisionalCappedJm3,0)} J/m³</dd></div></dl><p class="small"><strong>Alcance:</strong> ${esc(m.physicalNote)}</p><p class="small">${esc(m.source)}.</p>`;
 }
 return `<details class="evidencia-l evidencia-t"><summary>Incremento T · Comparación de hipótesis físicas y límites del modelo</summary><div class="evidence-body"><p>${intro}</p>${reveal?details:'<p class="small"><strong>Datos de la solución ocultos.</strong> Resuelve primero el ejercicio o muestra la explicación completa.</p>'}<p class="small">Son explicaciones propias basadas en la referencia; no se reproducen las figuras originales.</p></div></details>`;
}

/** Aclaración científica transversal para el temario existente del Bloque 9. */
export function renderMaterialsTheoryT(){
 const book=steelDischarge(),res=resilienceModels();
 const f=n=>n.toLocaleString('es-ES',{maximumFractionDigits:4});
 return `<section class="panel theory-materials-t" aria-labelledby="materials-t-title"><h2 id="materials-t-title">Comparar hipótesis en un ensayo de materiales</h2>
 <p>En una curva tensión–deformación, la <strong>deformación total leída</strong> no equivale automáticamente a la deformación elástica recuperable. Sin una curva de descarga medida, las predicciones son condicionales.</p>
 <div class="formula">ε<sub>residual</sub> = ε<sub>total</sub> − σ<sub>descarga</sub> / E</div>
 <p><strong>Acero (Vol. II, pp. 95–96):</strong> la carga aplicada proporciona ${f(book.stressMPa)} MPa. Si la descarga tuviera pendiente E = 207.000 MPa desde esa tensión, la deformación residual sería ${f(book.residualLinearMm)} mm; usando 130 MPa, como el procedimiento impreso, serían ${f(book.residualBookMm)} mm. No son resultados intercambiables ni medidas experimentales.</p>
 <p><strong>Resiliencia (Vol. II, pp. 102–103):</strong> la extensión de una recta de 8.250 MPa hasta ε = 0,016 daría ${f(res.predictedStressMPa)} MPa, por encima de los ${f(res.conventionalYieldMPa)} MPa del límite convencional. Su área triangular de ${f(res.bookTriangleJm3)} J/m³ es <em>una idealización del enunciado</em>, no una medida confirmada de energía recuperable.</p>
 <p class="small"><strong>Bibliografía específica:</strong> R. G. Castaño y J. R. F. Morán, vol. II, problemas 2 y 6, páginas impresas 95–96 y 102–103. La edición y los derechos de reutilización no están acreditados; exposición redactada por TECHCALC.</p>
 <a class="btn btn-outline small" href="#ejercicios/9">Practicar ensayos mecánicos</a></section>`;
}
