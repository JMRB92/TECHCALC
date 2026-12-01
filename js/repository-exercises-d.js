/* Incremento D. Ejercicios identificados en el Volumen I; texto propio.
   Solo seed divisible por 4 reproduce datos del ejemplo original.
   Las variantes restantes se etiquetan explícitamente como adaptaciones.
   Las fracciones Fe-C son equilibradas, no predicciones cinéticas. */
const base=(id,title,block,page,pdf,problem,level='Intermedio')=>({
 id:`libro-d-${id}`,title,block,collection:'repositorio',level,
 sourcePage:`Volumen I · p. ${page} (PDF, hoja ${pdf}) · problema ${problem}`
});
export const REPOSITORY_TYPES_D=[
 ...[
 ['fem','F.c.e.m. de un motor a partir del flujo',85,43,1],
 ['pabs','Potencia absorbida por un motor serie',85,43,2],
 ['pconv','Potencia electromagnética convertida',86,44,2],
 ['eta-elec','Rendimiento eléctrico del motor',86,44,2],
 ['peje','Potencia útil del eje',86,44,2],
 ['eta-total','Rendimiento industrial',86,44,2],
 ['pjoule','Pérdidas por efecto Joule',86,44,2],
 ['corriente-n','Intensidad nominal de motor serie',87,44,3],
 ['corriente-a','Intensidad de arranque de motor serie',87,44,3],
 ['res-arranque','Resistencia adicional de arranque',87,44,3],
 ['raiz13','Raíz operativa del motor mixto',105,53,13],
 ['e13','F.c.e.m. operativa de un motor mixto',105,53,13],
 ['eta13','Rendimiento real con raíz sin redondear',106,54,13],
 ['par13','Par útil a partir de potencia y rpm',106,54,13]
 ].map(([id,title,p,pdf,prob])=>base(id,title,4,p,pdf,prob,id==='raiz13'?'Avanzado':'Intermedio')),
 ...[10,30,50,70,90].flatMap(x=>[
 base(`liq-${x}`,`Líquidus a ${x} % de A`,5,127,64,4,'Básico'),
 base(`sol-${x}`,`Sólidus a ${x} % de A`,5,127,64,4,'Básico')]),
 ...[
 ['cem20','Cementita proeutectoide del acero 1,20 % C',163,82,20],
 ['aus20','Austenita antes del eutectoide: 1,20 % C',163,82,20],
 ['cemtotal20','Cementita total del acero 1,20 % C',164,83,20],
 ['ferrita20','Ferrita total del acero 1,20 % C',164,83,20],
 ['cemeut20','Cementita eutectoide del acero 1,20 % C',164,83,20],
 ['perlita20','Perlita del acero 1,20 % C',164,83,20],
 ['cem21','Cementita eutéctica de la fundición 4,30 % C',165,83,21],
 ['aus21','Austenita de la fundición justo bajo el eutéctico',165,83,21],
 ['cem2-21','Cementita total encima del eutectoide',166,84,21],
 ['pro21','Cementita proeutectoide de la fundición',166,84,21],
 ['ferrita21','Ferrita total bajo el eutectoide',167,84,21]
 ].map(([id,title,p,pdf,prob])=>base(id,title,5,p,pdf,prob,'Avanzado')),
 ...[
 ['tiempo-inicio','Tiempo de inicio en TTT experimental',172,87,2],
 ['tiempo-fin','Tiempo de finalización en TTT experimental',172,87,2],
 ['dura','Duración total de transformación isotérmica',173,87,2],
 ['log-inicio','Coordenada logarítmica del inicio TTT',173,87,2],
 ['log-fin','Coordenada logarítmica del final TTT',173,87,2],
 ['situacion','Posición de permanencia en diagrama TTT',172,87,2],
 ['familia','Constituyente típico según isoterma del libro',171,86,1]
 ].map(([id,title,p,pdf,prob])=>base(id,title,6,p,pdf,prob,'Intermedio'))
];
const registry=new Map(REPOSITORY_TYPES_D.map(x=>[x.id,x]));
const numeric=(n)=>Number(n.toPrecision(11));
function make(meta,seed,{prompt,answer,unit,steps,diagram=null,answerType='number',tolerance=.005,model='',sourceType='ORIGINAL_REFORMULADO'}){
 const original=seed%4===0&&sourceType==='ORIGINAL_REFORMULADO';
 const attribution=original?'Datos originales reformulados y respuesta recalculada.':'ADAPTACIÓN DIDÁCTICA: valores o condiciones definidos por TECHCALC.';
 return {id:`${meta.id}-${seed}`,kind:meta.id,seed,collection:'repositorio',block:meta.block,
  sourcePage:meta.sourcePage,source:`${meta.sourcePage}. ${attribution}`,
  sourceType:original?'ORIGINAL_REFORMULADO':'ADAPTADO',level:meta.level,
  answer:numericIfNumber(answer),answerType,unit,steps,diagram,tolerance,model,prompt};
}
function numericIfNumber(v){return typeof v==='number'?numeric(v):v;}
export const SOURCE_TTT_172=[
 [700,199.5,31623],[650,7.94,125.9],[600,1.58,8.91],[560,0.63,6.31],
 [500,1,15.85],[400,5.01,158.5],[300,100,2818.4]
];
export const SOURCE_TTT_TABLE=SOURCE_TTT_172.map(r=>r.join(';')).join('\n');
const table4=[[0,1200,1200],[20,1170,1080],[40,1115,1005],[60,1045,935],[80,945,880],[100,835,835]];
function interpolate(comp,index){const i=table4.findIndex(row=>row[0]>comp);const lo=table4[i-1],hi=table4[i];return lo[index]+(hi[index]-lo[index])*(comp-lo[0])/(hi[0]-lo[0]);}
function choose(seed,original,options){return seed%4===0?original:options[(seed%4)-1];}
export function repositoryExerciseD(id,seed){
 const meta=registry.get(id);if(!meta)throw Error('Tipo de referencia documental no registrado.');
 const kind=id.slice('libro-d-'.length),original=seed%4===0;
 let prompt,answer,unit='%',steps=[],diagram=null,answerType='number',tolerance=.005,model='';
 let sourceType='ORIGINAL_REFORMULADO';
 if(meta.block===4){
  if(kind==='fem'){
   const n=choose(seed,1500,[900,1800,1200]),fluxMx=choose(seed,600000,[400000,500000,700000]),conductors=700;
   const fluxWb=fluxMx/1e8;answer=2/2*conductors*n*fluxWb/60;unit='V';model='E=(p/a)·Z·n·Φ/60';
   prompt=`Motor bipolar con dos ramas en paralelo, ${conductors} conductores, n=${n} rpm y Φ=${fluxMx} Mx por polo. Determina la f.c.e.m. inducida (V).`;
   steps=[`Convertir flujo: Φ=${fluxMx}/10⁸=${fluxWb} Wb.`,`Con 2 polos y 2 ramas paralelas, E=(2/2)·${conductors}·${n}·${fluxWb}/60.`,`F.c.e.m. ${numeric(answer)} V. No confundir la fórmula geométrica con E=U−I_a R.`];
  } else if(['pabs','pconv','eta-elec','peje','eta-total','pjoule'].includes(kind)){
   const [U,I,E,loss]=choose(seed,[230,15,220,250],[[220,10,210,100],[240,20,225,230],[120,8,105,50]]);
   const Pabs=U*I,Pconv=E*I,Pshaft=Pconv-loss,Ploss=Pabs-Pconv;
   if(!(Pshaft>0))throw Error('Datos incompatibles en modelo de potencia.');
   const tasks={pabs:[Pabs,'W','potencia eléctrica absorbida','P_abs=U·I'],pconv:[Pconv,'W','potencia electromagnética convertida','P_conv=E·I'],
    'eta-elec':[100*Pconv/Pabs,'%','rendimiento eléctrico','η_e=100·P_conv/P_abs'],peje:[Pshaft,'W','potencia útil en el eje','P_eje=P_conv−P_hierro/mec'],
    'eta-total':[100*Pshaft/Pabs,'%','rendimiento industrial','η_m=100·P_eje/P_abs'],pjoule:[Ploss,'W','pérdidas por efecto Joule','P_J=P_abs−P_conv']};
   const [res,u,question,equation]=tasks[kind];answer=res;unit=u;model=equation;
   prompt=`Motor CC serie idealizado: U=${U} V, I=${I} A, E=${E} V y pérdidas en hierro más mecánicas=${loss} W. Calcula ${question} (${u}).`;
   steps=[`Potencia eléctrica: U·I=${numeric(Pabs)} W; potencia convertida: E·I=${numeric(Pconv)} W.`,`Potencia útil=${numeric(Pconv)}−${loss}=${numeric(Pshaft)} W; pérdidas Joule=${numeric(Ploss)} W.`,`${equation}: resultado ${numeric(answer)} ${unit}.`];
  } else if(['corriente-n','corriente-a','res-arranque'].includes(kind)){
   const [U,Ra,Rs,E]=choose(seed,[220,.2,.1,215],[[230,.3,.2,221],[120,.25,.25,115],[240,.35,.15,230]]);
   const R=Ra+Rs,Irun=(U-E)/R,Istart=U/R,limit=2*Irun,Rextra=U/limit-R;
   const names={'corriente-n':['corriente nominal',Irun,'A'],'corriente-a':['corriente de arranque sin resistencia externa',Istart,'A'],'res-arranque':['resistencia externa para limitar el arranque a dos veces la nominal',Rextra,'Ω']};
   const [question,res,u]=names[kind];answer=res;unit=u;model='E=U−I_a(R_a+R_s); I_arr=U/(R_a+R_s+R_ext)';
   prompt=`Motor serie: U=${U} V, R_a=${Ra} Ω, R_s=${Rs} Ω y f.c.e.m. nominal E=${E} V. Desprecia escobillas. Calcula ${question} (${u}).`;
   steps=[`Resistencia total=${Ra}+${Rs}=${numeric(R)} Ω; intensidad nominal=(U−E)/R=${numeric(Irun)} A.`,`En arranque E=0, I_sin_resistencia=U/R=${numeric(Istart)} A.`,`Para I_arr≤2I_nom, R_ext=U/(2·I_nom)−R=${numeric(Rextra)} Ω.`, `Magnitud solicitada: ${numeric(answer)} ${unit}.`];
  } else if(['raiz13','e13','eta13','par13'].includes(kind)){
   // Problema 13, p.104-106: las raíces del texto se redondean demasiado.
   const [U,R,P,Rd,nrpm]=choose(seed,[150,.3,2400,30,1000],[[180,.35,3000,36,1200],[200,.5,3500,40,1200],[160,.4,2500,32,900]]);
   const disc=U**2-4*R*P;if(disc<0)throw Error('Sin raíces reales.');
   const Ia=(U-Math.sqrt(disc))/(2*R),high=(U+Math.sqrt(disc))/(2*R),E=U-R*Ia,Iline=Ia+U/Rd;
   const efficiency=100*P/(U*Iline),M=P*60/(2*Math.PI*nrpm);
   const values={raiz13:[Ia,'A','corriente de inducido operativa de la rama baja'],e13:[E,'V','f.c.e.m. de la raíz operativa'],eta13:[efficiency,'%','rendimiento industrial'],par13:[M,'N·m','par del motor']};
   const [res,u,question]=values[kind];answer=res;unit=u;model='R·I_a²−U·I_a+P_eje=0; E=U−R·I_a';
   prompt=`Motor mixto largo (modelo sin pérdidas mecánicas): U=${U} V, R_a+R_s=${R} Ω, P_eje=${P} W, R_d=${Rd} Ω y n=${nrpm} rpm. Calcula ${question} (${u}) sin redondear las raíces intermedias.`;
   steps=[`E=U−R·I_a; P=E·I_a: ${R}I_a²−${U}I_a+${P}=0.`,`Raíces: ${numeric(Ia)} A y ${numeric(high)} A. Elegimos la de menor intensidad bajo la hipótesis del problema de E próxima a U.`,`E=${numeric(E)} V; I_campo=U/R_d=${numeric(U/Rd)} A; I_línea=${numeric(Iline)} A.`,`η=100·${P}/(${U}·${numeric(Iline)})=${numeric(efficiency)} %; M=P·60/(2πn)=${numeric(M)} N·m.`,`Resultado: ${numeric(answer)} ${unit}.`,
    ...(original?[`CONTRASTE CON LA RESOLUCIÓN IMPRESA (pp. 105–106): el libro aproxima √Δ a 140 y escribe Iₐ≈16,67 A, E≈144 V y η≈73,83 %. Con los datos exactos: √Δ=${numeric(Math.sqrt(disc))}, Iₐ=${numeric(Ia)} A, E=${numeric(E)} V y η=${numeric(efficiency)} %.`,
    `COMPROBACIÓN DE RESIDUO: para Iₐ=16,67 A el polinomio R·Iₐ²−U·Iₐ+P toma ${numeric(R*16.67**2-U*16.67+P)} W, no 0; para la raíz no redondeada el residuo es ${numeric(R*Ia**2-U*Ia+P)} W. Se separa la aproximación del libro del cálculo físicamente coherente.`]:[])];
  }
 }
 if(meta.block===5){
  if(/^(liq|sol)-/.test(kind)){
   const [line,comp0]=kind.split('-');const comp=original?Number(comp0):Number(comp0)+[-4,3,7][seed%3];
   if(comp<=0||comp>=100)throw Error('Composición fuera del dominio interpolado.');
   const idx=line==='liq'?1:2;answer=interpolate(comp,idx);unit='°C';model='Interpolación lineal de datos tabulados (Vol. I, problema 4)';
   const lo=table4[Math.floor(comp/20)],hi=table4[Math.floor(comp/20)+1];
   prompt=`Según la tabla líquidus/sólidus del problema 4, para una aleación con ${comp} % de A, interpola la temperatura de ${line==='liq'?'líquidus':'sólidus'} (°C).`;
   steps=[`La tabla de origen da ${lo[0]} %→${lo[idx]} °C y ${hi[0]} %→${hi[idx]} °C.`,
    `T=${lo[idx]}+(${hi[idx]}−${lo[idx]})·(${comp}−${lo[0]})/(${hi[0]}−${lo[0]}).`,`Temperatura interpolada=${numeric(answer)} °C.`];
   diagram={kind:'binary-reference',composition:comp,line,points:table4};
  } else if(kind.endsWith('20')){
   const C=original?1.2:[1,1.4,1.6][(seed%4)-1],Ce=.77,Ca=.02,Ccem=6.67;
   const pro=(C-Ce)/(Ccem-Ce),gamma=1-pro,totCem=(C-Ca)/(Ccem-Ca),totFerr=1-totCem,eutCem=totCem-pro;
   const values={cem20:[pro,'cementita proeutectoide'],aus20:[gamma,'austenita justo antes de la reacción eutectoide'],
    cemtotal20:[totCem,'cementita total justo bajo 727 °C'],ferrita20:[totFerr,'ferrita total justo bajo 727 °C'],
    cemeut20:[eutCem,'cementita eutectoide'],perlita20:[gamma,'perlita como microconstituyente']};
   const [value,name]=values[kind];answer=value*100;unit='%';model='Regla de la palanca Fe–Fe₃C en equilibrio próximo al eutectoide';
   prompt=`Acero hipereutectoide C₀=${C} % C. Utiliza C_e=${Ce} %, C_α=${Ca} %, C_Fe₃C=${Ccem} %. Calcula la fracción en masa de ${name} (%).`;
   steps=[`Antes del eutectoide: cementita proeutectoide=(C₀−C_e)/(C_Fe₃C−C_e)=${numeric(100*pro)} % y austenita=${numeric(100*gamma)} %.`,
    `Debajo de 727 °C: cementita total=(C₀−C_α)/(C_Fe₃C−C_α)=${numeric(100*totCem)} %; ferrita=${numeric(100*totFerr)} %.`,
    `Cementita eutectoide=cementita total−proeutectoide=${numeric(100*eutCem)} %. La perlita incluye ferrita y cementita eutectoides.`,
    `Resultado solicitado: ${numeric(answer)} %.`];
   diagram={kind:'fe-c-full',c:C,temp:727};
  } else if(kind.endsWith('21')){
   const C=4.3,CgammaEut=2.11,Cgamma727=.77,Cferr=.02,Ccem=6.67;
   // La aleación sigue siendo EXACTAMENTE eutéctica. En variantes solo cambia
   // la cantidad de material: extrapolar estas fracciones a 4,0 o 4,5 % sería incorrecto.
   const mass=original?100:[200,500,1000][(seed%4)-1];
   const cemEut=(C-CgammaEut)/(Ccem-CgammaEut),ausEut=1-cemEut;
   const cem727=(C-Cgamma727)/(Ccem-Cgamma727),cemPro=cem727-cemEut;
   const ferrLow=(Ccem-C)/(Ccem-Cferr);
   const values={cem21:[cemEut,'cementita eutéctica debajo de 1148 °C'],aus21:[ausEut,'austenita debajo de 1148 °C'],
    'cem2-21':[cem727,'cementita total sobre 727 °C'],pro21:[cemPro,'cementita proeutectoide sobre 727 °C'],
    ferrita21:[ferrLow,'ferrita total bajo 727 °C']};
   const [value,name]=values[kind];answer=value*mass;unit=original?'%':'g';model='Regla de palanca, fundición blanca EUTÉCTICA (4,30 % C)';
   prompt=`Fundición blanca EUTÉCTICA de C₀=4,30 % C con C_γ,eut=2,11 %, C_γ,727=0,77 %, C_α=0,02 % y C_Fe₃C=6,67 %. Sobre una base de ${mass} g, calcula ${original?'el porcentaje en masa':'la masa en gramos'} de ${name} (${unit}).`; 
   steps=[`Tras reacción eutéctica: cementita eutéctica=(C₀−2,11)/(6,67−2,11)=${numeric(100*cemEut)} %; austenita=${numeric(100*ausEut)} %.`,
    `Sobre 727 °C: cementita total=(C₀−0,77)/(6,67−0,77)=${numeric(100*cem727)} %; proeutectoide=total−eutéctica=${numeric(100*cemPro)} %.`,
    `Justo bajo 727 °C: ferrita=(6,67−C₀)/(6,67−0,02)=${numeric(100*ferrLow)} %.`,
    `Resultado solicitado: ${numeric(answer)} ${unit}. Los nombres de fases y microconstituyentes NO son intercambiables.`];
   diagram={kind:'fe-c-full',c:C,temp:1148};
  }
 }
 if(meta.block===6){
  if(kind==='familia'){
   // Fuente p171: tres categorías cualitativas, sin porcentajes.
   const T=choose(seed,600,[700,400,300]);
   const ans=T>540?'PERLITA':'BAINITA';answer=ans;answerType='text';unit='constituyente';model='Esquema de categorías didácticas del texto p.171';
   prompt=`Acero eutectoide austenizado: se enfría rápidamente hasta ${T} °C, se mantiene hasta finalizar una transformación isotérmica y luego se enfría a temperatura ambiente. Según el esquema cualitativo del libro, ¿predomina PERLITA o BAINITA?`;
   steps=[`El texto del libro presenta perlita en el intervalo aproximado de 540 a 727 °C, y bainita de 215 a 540 °C.`,`Para ${T} °C, el modelo didáctico apunta a ${ans}.`,`No se pueden deducir porcentajes ni durezas solo por pertenecer a un intervalo.`];
   sourceType='ADAPTADO';
   diagram={kind:'ttt-reference',temperature:T,time:1};
  } else {
   const row=original?SOURCE_TTT_172[2]:SOURCE_TTT_172[(seed*3)%SOURCE_TTT_172.length];
   const [T,start,end]=row;
   const time=kind==='situacion'?choose(seed,3,[start/2,Math.sqrt(start*end),end*1.5]):undefined;
   const values={'tiempo-inicio':[start,'s','tiempo de inicio'],'tiempo-fin':[end,'s','tiempo de finalización'],
    dura:[end-start,'s','intervalo entre inicio y fin'],'log-inicio':[Math.log10(start),'log₁₀(s)','logaritmo del tiempo de inicio'],
    'log-fin':[Math.log10(end),'log₁₀(s)','logaritmo del tiempo de fin']};
   const found=values[kind];
   if(kind==='situacion'){
    const ans=time<start?'ANTES':time>=end?'DESPUÉS':'ENTRE';answer=ans;answerType='text';unit='estado';
    prompt=`En el TTT tabulado del problema 2: T=${T} °C, inicio=${start} s y final=${end} s. Si la permanencia es t=${numeric(time)} s, responde ANTES, ENTRE o DESPUÉS del intervalo de transformación.`;
    steps=[`Comparar t=${numeric(time)} s con el inicio (${start} s) y el fin (${end} s).`,`Resultado: ${ans}. Ni el inicio ni el fin permiten interpolar porcentajes transformados sin datos cinéticos.`];
   }else{
    const [v,u,question]=found;answer=v;unit=u;
    prompt=`Curva TTT tabulada del problema 2: a ${T} °C se observa inicio a ${start} s y final a ${end} s. Calcula ${question} (${u}).`;
    steps=[`Datos originales del ensayo: T=${T} °C, inicio=${start} s, final=${end} s.`,
      kind==='dura'?`Intervalo: ${end}−${start}=${numeric(end-start)} s.`:kind.startsWith('log')?`Eje logarítmico: x=log₁₀(t/1 s)=${numeric(v)}.`:`Leer el tiempo de ${kind==='tiempo-inicio'?'inicio':'final'}: ${numeric(v)} s.`,
      `Resultado: ${numeric(answer)} ${unit}. Representación con escala de tiempos logarítmica.`];
   }
   model='TTT de transformación isotérmica, tiempos tabulados, no cinética porcentual';
   diagram={kind:'ttt-reference',temperature:T,time:time||undefined};
  }
 }
 if(answer===undefined||!prompt||!steps.length)throw Error('Falta el modelo para '+id);
 return make(meta,seed,{prompt,answer,unit,steps,diagram,answerType,tolerance,model,sourceType});
}
