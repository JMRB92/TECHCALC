/* TECHCALC v1.15-E — corpus contrastado visualmente con Volumen II.
   Enunciados redactados de nuevo; cada problema se divide en subapartados.
   Semilla múltiplo de 4: datos originales; restantes: adaptación didáctica.
   Excepción documentada: planetario 42/21/12 permite Willis pero NO
   satisface la geometría estándar Zcorona=Zsol+2Zsatélite. */
const entries=[
 // B7: problema 3, páginas 17-18 y problema 17, p.35 (PDF 9-10 y 18)
 ['b7-ratio',7,'Relación de transmisión por correa',17,9,3,'Básico'],
 ['b7-rpm',7,'Velocidad de salida de poleas',17,9,3,'Básico'],
 ['b7-torque',7,'Par de salida con rendimiento',17,9,3,'Intermedio'],
 ['b7-power-in',7,'Potencia mecánica de entrada',17,9,3,'Intermedio'],
 ['b7-power-out',7,'Potencia mecánica útil de salida',17,9,3,'Intermedio'],
 ['b7-output-1500',7,'Diámetro para la velocidad de salida solicitada',18,10,3,'Intermedio'],
 ['b7-output-675',7,'Diámetro para alcanzar el par solicitado',18,10,3,'Intermedio'],
 ['b7-planet-carrier',7,'Planetario: corona motriz y porta-satélites',35,18,17,'Avanzado'],
 ['b7-planet-ratio',7,'Planetario: relación corona a porta-satélites',35,18,17,'Avanzado'],
 ['b7-planet-ring',7,'Planetario: porta-satélites motriz y corona',35,18,17,'Avanzado'],
 ['b7-planet-geometry',7,'Planetario: dientes de corona coaxial estándar',35,18,17,'Avanzado'],
 // B8: problemas 1 y 2, pp.61-62 (PDF 31/32)
 ['b8-single-force-ideal',8,'Cilindro simple: fuerza ideal neta',61,31,1,'Básico'],
 ['b8-single-force-real',8,'Cilindro simple: fuerza útil real',61,31,1,'Intermedio'],
 ['b8-single-volume',8,'Cilindro simple: volumen por maniobra',61,31,1,'Básico'],
 ['b8-single-flow',8,'Cilindro simple: caudal comprimido',61,31,1,'Intermedio'],
 ['b8-single-normal',8,'Cilindro simple: consumo a presión normal',61,31,1,'Avanzado'],
 ['b8-single-power',8,'Cilindro simple: potencia útil media',61,31,1,'Intermedio'],
 ['b8-double-advance',8,'Cilindro doble: fuerza de avance',62,32,2,'Básico'],
 ['b8-double-return',8,'Cilindro doble: fuerza de retroceso',62,32,2,'Básico'],
 ['b8-double-force-real',8,'Cilindro doble: fuerza real de retroceso',62,32,2,'Intermedio'],
 ['b8-double-volume',8,'Cilindro doble: volumen de ciclo completo',62,32,2,'Intermedio'],
 ['b8-double-flow',8,'Cilindro doble: consumo de aire comprimido',62,32,2,'Intermedio'],
 ['b8-double-normal',8,'Cilindro doble: consumo a condiciones normales',62,32,2,'Avanzado'],
 // B9: problemas 2 y 6, pp.95 y 102-103 (PDF 48 y 52)
 ['b9-area',9,'Ensayo: sección inicial de una probeta',95,48,2,'Básico'],
 ['b9-stress',9,'Ensayo: tensión normal por fuerza aplicada',95,48,2,'Básico'],
 ['b9-strain',9,'Ensayo: deformación unitaria elástica',95,48,2,'Intermedio'],
 ['b9-elongation',9,'Ensayo: alargamiento de una barra',95,48,2,'Intermedio'],
 ['b9-length',9,'Ensayo: longitud de barra cargada',95,48,2,'Intermedio'],
 ['b9-allowable',9,'Ensayo: fuerza máxima en régimen proporcional',95,48,2,'Intermedio'],
 ['b9-young',9,'Ensayo: módulo de elasticidad desde la gráfica',103,52,6,'Intermedio'],
 ['b9-yield',9,'Ensayo: fuerza correspondiente al límite elástico convencional',103,52,6,'Intermedio'],
 ['b9-rupture',9,'Ensayo: fuerza máxima de tracción',103,52,6,'Intermedio'],
 ['b9-ductility',9,'Ensayo: alargamiento porcentual a rotura',103,52,6,'Intermedio'],
 ['b9-necking',9,'Ensayo: reducción porcentual de área',103,52,6,'Intermedio'],
 ['b9-resilience',9,'Ensayo: resiliencia de la zona lineal',103,52,6,'Avanzado'],
];
export const REPOSITORY_TYPES_E=entries.map(([key,block,title,page,pdf,problem,level])=>({
 id:`libro-e-${key}`,title,block,level,collection:'repositorio',
 sourcePage:`Volumen II · p. ${page} (PDF, hoja ${pdf}) · problema ${problem}`
}));
const byId=new Map(REPOSITORY_TYPES_E.map(x=>[x.id,x]));
const PI=Math.PI,near=x=>Number(x.toPrecision(12));
function pick(seed,original,alts){return seed%4===0?original:alts[(seed%4)-1];}
const number=(n)=>Number(n).toLocaleString('es-ES',{maximumFractionDigits:5});
function make(m,seed,p){
 const isOriginal=seed%4===0&&!p.forceAdapted;
 return {id:`${m.id}-${seed}`,kind:m.id,seed,block:m.block,collection:'repositorio',level:m.level,
  sourcePage:m.sourcePage,sourceType:isOriginal?'ORIGINAL_REFORMULADO':'ADAPTADO',
  source:`${m.sourcePage}. ${isOriginal?'Datos originales reformulados y recalculados.':p.forceAdapted?'ADAPTACIÓN DIDÁCTICA: nuevo subapartado derivado de datos que aparecen en la fuente.':'ADAPTACIÓN DIDÁCTICA: valores alterados de forma explícita.'}`,
  answer:typeof p.answer==='number'?near(p.answer):p.answer,answerType:p.answerType||'number',unit:p.unit||'',
  steps:p.steps,diagram:p.diagram||null,tolerance:p.tolerance??0.005,model:p.model||'',prompt:p.prompt};
}
export function repositoryExerciseE(id,seed){
 const m=byId.get(id);if(!m)throw Error('Ejercicio documental E no registrado');
 if(!Number.isInteger(seed)||seed<0)throw Error('La semilla ha de ser un entero no negativo.');
 const k=id.replace('libro-e-','');let p;
 if(m.block===7){
  if(k.startsWith('b7-planet')){
   const [ring,sun,sat,drive]=pick(seed,[42,21,12,4000],[[45,21,12,3600],[51,21,15,3000],[57,21,18,4200]]);
   const carrier=drive*ring/(ring+sun),output=drive*(ring+sun)/ring,standard=ring===sun+2*sat;
   const common=`Corona ${ring} dientes, solar fijo ${sun} dientes, ${sat} dientes en cada satélite. `;
   const warning=standard?'La geometría satisface Zcorona=Zsolar+2·Zsatélite.':'ATENCIÓN: el libro utiliza 42, 21 y 12 dientes; 42≠21+2·12. Willis permite el cálculo ideal de velocidades, pero los dientes no describen el montaje coaxial estándar.';
   const vars={
    'b7-planet-carrier':[carrier,'rpm',`La corona gira a ${drive} rpm. ¿Cuánto gira el porta-satélites?`,'n_porta = n_corona·Z_corona/(Z_corona+Z_solar)'],
    'b7-planet-ratio':[(ring+sun)/ring,'adimensional',`La corona es el eje de entrada. Calcula i=n_entrada/n_salida.`,'i = (Z_corona+Z_solar)/Z_corona'],
    'b7-planet-ring':[output,'rpm',`El porta-satélites gira a ${drive} rpm. ¿Cuánto gira la corona?`,'n_corona = n_porta·(Z_corona+Z_solar)/Z_corona'],
    'b7-planet-geometry':[sun+2*sat,'dientes',`¿Cuántos dientes necesitaría la corona para la geometría coaxial estándar, si se conservan solar y satélites?`,'Z_corona_estándar = Z_solar + 2·Z_satélite']
   };
   const [answer,unit,task,formula]=vars[k];
   p={answer,unit,forceAdapted:k==='b7-planet-geometry',prompt:common+task,model:'Ecuación de Willis para solar inmóvil',
    steps:[`Geometría: ${ring} frente a ${sun}+2·${sat}=${sun+2*sat} dientes.`,formula,`Sustitución: ${number(answer)} ${unit}.`,warning],diagram:{kind:'epicyclic-e',ring,sun,sat,drive,geometryStandard:standard}};
  }else{
   const [d1,d2,n1,M1,eta]=pick(seed,[10,30,3000,500,0.9],[[12,36,1800,300,.85],[8,24,2400,200,.8],[15,45,1200,400,.95]]);
   const ratio=d2/d1,n2=n1/ratio,M2=eta*ratio*M1,P1=M1*2*PI*n1/60,P2=eta*P1;
   // Apartados 2 y 3 del original fijan 1500 rpm y 675 Nm; en adaptaciones se modifican las metas.
   const nDesired=seed%4===0?1500:n1/2,torqueDesired=seed%4===0?675:eta*M1*1.5;
   const outputDspeed=d2*nDesired/n1,outputDtorque=d1*torqueDesired/(eta*M1);
   const vars={
    'b7-ratio':[ratio,'adimensional','relación de transmisión i=n₁/n₂','i=D₂/D₁'],
    'b7-rpm':[n2,'rpm','velocidad de salida n₂','n₂=n₁·D₁/D₂'],
    'b7-torque':[M2,'N·m','par de salida M₂','M₂=η·(D₂/D₁)·M₁'],
    'b7-power-in':[P1,'W','potencia de entrada P₁','P₁=M₁·2πn₁/60'],
    'b7-power-out':[P2,'W','potencia útil de salida P₂','P₂=η·P₁'],
    'b7-output-1500':[outputDspeed,'cm',`NUEVO diámetro de la polea MOTRIZ necesario para n₂=${number(nDesired)} rpm, manteniendo D₂`,'D₁=n₂·D₂/n₁'],
    'b7-output-675':[outputDtorque,'cm',`diámetro conducido requerido para M₂=${number(torqueDesired)} N·m`,'D₂=D₁·M₂/(η·M₁)']
   };
   const [answer,unit,question,formula]=vars[k];
   p={answer,unit,model:'Correa abierta sin deslizamiento; rendimiento global especificado',
    prompt:`Transmisión con polea motriz D₁=${d1} cm, conducida D₂=${d2} cm, n₁=${n1} rpm, M₁=${M1} N·m y rendimiento η=${eta}. Calcula ${question} (${unit}).`,
    steps:[`Sin deslizamiento: i=D₂/D₁=${number(ratio)} y n₂=${number(n2)} rpm.`,`Potencias: P₁=${number(P1)} W; P₂=ηP₁=${number(P2)} W; M₂=${number(M2)} N·m.`,formula+` = ${number(answer)} ${unit}.`],
    diagram:{kind:'belt-e',d1,d2,n1,eta,unknown:k==='b7-output-1500'?'d1':k==='b7-output-675'?'d2':'n2'}};
  }
 }else if(m.block===8){
  const double=k.startsWith('b8-double');
  const [diam,rod,stroke,pressure,cycles,eta,spring]=double?
    pick(seed,[30,10,50,8,8,.85,0],[[40,12,60,7,6,.8,0],[32,12,80,6,10,.9,0],[50,20,100,5,12,.85,0]]):
    pick(seed,[30,0,50,8,8,.85,50],[[40,0,60,7,6,.8,60],[32,0,80,6,10,.9,35],[50,0,100,5,12,.85,45]]);
  const A=PI*(diam/1000)**2/4,Ar=PI*((diam/1000)**2-(rod/1000)**2)/4,
   pGauge=pressure*1e5,V=A*stroke/1000,Vret=Ar*stroke/1000,
   realAdvance=pGauge*A-(double?0:spring),idealAdv=realAdvance,
   Fadv=pGauge*A, Fret=pGauge*Ar,
   Qmin=cycles*(double?(V+Vret):V),Qatm=Qmin*(pressure+1),
   power=eta*pGauge*V*cycles/60;
  const vars={
   'b8-single-force-ideal':[idealAdv,'N','fuerza neta ideal de avance','F_ideal=p_man·A−F_muelle'],
   'b8-single-force-real':[eta*idealAdv,'N','fuerza útil real de avance','F_real=η·F_ideal'],
   'b8-single-volume':[1000*V,'L','volumen comprimido por carrera (litros)','V=A·carrera'],
   'b8-single-flow':[1000*Qmin,'L/min','consumo volumétrico a presión de trabajo','Q=V·ciclos/min'],
   'b8-single-normal':[1000*Qatm,'L/min','consumo volumétrico referido a 1 bar absoluto','Q_norm=Q_man·(p_abs/p_atm)'],
   'b8-single-power':[power,'W','potencia media η·p·Q según el libro (NO es potencia neta tras descontar muelle)','P_convención_libro=η·p_man·V·ciclos/s'],
   'b8-double-advance':[Fadv,'N','fuerza ideal de avance','F_avance=p_man·A_émbolo'],
   'b8-double-return':[Fret,'N','fuerza ideal de retroceso','F_retroceso=p_man·(A_émbolo−A_vástago)'],
   'b8-double-force-real':[eta*Fret,'N','fuerza real de retroceso','F_real_retroceso=η·F_ideal_retroceso'],
   'b8-double-volume':[1000*(V+Vret),'L','volumen comprimido para el ciclo completo','V_ciclo=(A_émbolo+A_anular)·carrera'],
   'b8-double-flow':[1000*Qmin,'L/min','caudal medio de aire comprimido','Q=V_ciclo·ciclos/min'],
   'b8-double-normal':[1000*Qatm,'L/min','consumo equivalente referido a 1 bar absoluto','Q_norm=Q_man·(p_abs/p_atm)']
  };
  const [answer,unit,question,formula]=vars[k];
  p={answer,unit,model:'Gas isotermo para consumo normal; 1 bar atmosférico; trabajo útil medio idealizado',
   prompt:`Cilindro de ${double?'doble':'simple'} efecto. Diámetro del émbolo ${diam} mm${double?`, vástago ${rod} mm`:` y muelle opuesto de ${spring} N`}, carrera ${stroke} mm, ${pressure} bar MANOMÉTRICOS, ${cycles} ciclos/min y rendimiento mecánico ${100*eta} %. Calcula ${question} (${unit}).`,
   steps:[`A_émbolo=πD²/4=${number(A)} m²${double?`; A_anular=${number(Ar)} m²`:''}.`,`p_man=${number(pGauge)} Pa; p_abs≈(${pressure}+1) bar. El caudal de referencia debe usar presión absoluta.`,`${formula} = ${number(answer)} ${unit}.`, k==='b8-single-power'?'ADVERTENCIA DOCUMENTAL: ηpQ del libro no descuenta aparte el trabajo del muelle; la potencia neta de carga a partir de F_neta·velocidad es menor. No son resultados físicamente intercambiables.':'Los resultados suponen presiones constantes, gas ideal isotermo para la conversión y pérdidas globales resumidas en η.'],
   diagram:{kind:'cylinder-e',double,diam,rod,stroke,pressure,cycles,spring}};
 }else if(m.block===9){
  if(k==='b9-area'||k==='b9-stress'||k==='b9-strain'||k==='b9-elongation'||k==='b9-length'||k==='b9-allowable'){
   const [diam,L,E,force,prop,elastic]=pick(seed,[45,300,207000,111330,89,130],[[30,250,200000,60000,100,160],[35,350,210000,75000,105,155],[40,200,190000,80000,95,160]]);
   const A=PI*diam**2/4,sigma=force/A,strain=sigma/E,extension=L*strain,Fprop=prop*A;
   // Sólo se calcula alargamiento cuando σ <= límite proporcional.
   if(sigma>prop && ['b9-strain','b9-elongation','b9-length'].includes(k))throw Error('Variante fuera del tramo proporcional: no se calcula el alargamiento con Hooke.');
   const vars={
    'b9-area':[A,'mm²','sección inicial A₀','A₀=πd²/4'],
    'b9-stress':[sigma,'MPa','tensión normal σ','σ=F/A₀ (N/mm²=MPa)'],
    'b9-strain':[strain,'adimensional','deformación unitaria ε en zona proporcional','ε=σ/E'],
    'b9-elongation':[extension,'mm','alargamiento elástico ΔL','ΔL=F·L/(A₀·E)'],
    'b9-length':[L+extension,'mm','longitud de la probeta bajo carga','L_cargada=L₀+ΔL'],
    'b9-allowable':[Fprop,'N','fuerza máxima en régimen proporcional','F_máx=σ_proporcional·A₀']
   };
   const [answer,unit,question,formula]=vars[k];
   p={answer,unit,forceAdapted:k==='b9-allowable',model:'Tracción uniaxial de acero; ley de Hooke sólo cuando σ≤límite proporcional',
    prompt:`Barra de longitud inicial ${L} mm, diámetro ${diam} mm, E=${E} MPa, carga F=${force} N, límite proporcional ${prop} MPa y elástico ${elastic} MPa. Calcula ${question} (${unit}).`,
    steps:[`A₀=π·${diam}²/4=${number(A)} mm².`,`σ=F/A₀=${number(sigma)} MPa; límite proporcional ${prop} MPa.`,`${formula} = ${number(answer)} ${unit}.`, 'El alargamiento por Hooke sólo es válido en el régimen proporcional y no predice deformación permanente.'],
    diagram:{kind:'tensile-e',diam,L,force,prop,stress:sigma,graph:false}};
  }else{
   const [d0,l0,dU,lU,slopeE,epsQ,sigQ,convYield,maxSigma,elasticEps]=pick(seed,
    [12.8,50.8,10.9,54.1,8250,.01,82.5,118.5,157.5,.016],
    [[10,50,8.5,53,8000,.01,80,115,150,.015],[14,60,12,64.5,9000,.01,90,120,165,.014],[16,80,13.8,85,8500,.01,85,125,170,.018]]);
   const area=PI*d0**2/4, E=sigQ/epsQ, F=maxSigma*area,elong=100*(lU-l0)/l0,neck=100*(1-(dU/d0)**2),
    resilience=.5*slopeE*elasticEps**2*1e6;
   // La curva Q tiene una pendiente E=σ/ε. Se distingue del módulo de resiliencia
   // idealizado en el tramo indicado en el enunciado original (E=8250 MPa).
   const vars={
    'b9-young':[E,'MPa','módulo de Young entre el origen y Q','E=σ_Q/ε_Q'],
    'b9-yield':[convYield*area,'N','fuerza máxima al alcanzar la tensión convencional indicada (σ_0,2)','F_y=σ_0,2·A₀'],
    'b9-rupture':[F,'N','fuerza máxima a la resistencia a tracción','F_R=σ_R·A₀'],
    'b9-ductility':[elong,'%','alargamiento relativo porcentual tras la rotura','A%=100·(L_u−L₀)/L₀'],
    'b9-necking':[neck,'%','reducción porcentual de sección en la estricción','Z%=100·[1−(d_u/d₀)²]'],
    'b9-resilience':[resilience,'J/m³','módulo de resiliencia triangular simplificado','U_r=½·E·ε_lim² (E en Pa)']
   };
   const [answer,unit,question,formula]=vars[k];
   p={answer,unit,forceAdapted:k==='b9-yield',model:'Resiliencia: aproximación triangular explícita; otras propiedades vinculadas a la figura del ensayo',
    prompt:`Ensayo de tracción: d₀=${d0} mm, L₀=${l0} mm, d_u=${dU} mm y L_u=${lU} mm. Punto Q=(ε=${epsQ}; σ=${sigQ} MPa), límite elástico convencional ${convYield} MPa, resistencia ${maxSigma} MPa, y tramo ideal para resiliencia E=${slopeE} MPa hasta ε=${elasticEps}. Determina ${question} (${unit}).`,
    steps:[`Punto experimental Q: E_Q=${number(sigQ)}/${number(epsQ)}=${number(E)} MPa.`,`Sección original A₀=π·${d0}²/4=${number(area)} mm²; secciones de rotura calculadas con diámetros.`,`${formula} = ${number(answer)} ${unit}.`, k==='b9-resilience'?`ADVERTENCIA DOCUMENTAL: la recta σ=E·ε predice ${number(slopeE*elasticEps)} MPa, por encima del límite convencional ${number(convYield)} MPa. El resultado triangular ${number(resilience)} J/m³ es la aproximación didáctica de la fuente, NO una medida certificada de energía elástica recuperable. El límite convencional tampoco identifica por sí mismo el límite de proporcionalidad.`:'Los valores posteriores a la fluencia proceden de datos medidos en la figura; no se extrapola Hooke al régimen plástico.'],
    diagram:{kind:'stress-strain-e',epsQ,sigQ,maxSigma,convYield,d0}};
  }
 }else throw Error('Bloque no esperado');
 if(!p||!Number.isFinite(p.answer))throw Error('Resultado inválido para '+id);
 return make(m,seed,p);
}
