// TECHCALC — Bloques 8–13. Modelos docentes explícitos; valores internos sin redondeo.
import {number,positive,nonnegative,out,tabular,svgLine} from './advanced-common.js';
const PI=Math.PI, SQ3=Math.sqrt(3);
const n=(f,k)=>number(f[k],k);
const p=(f,k)=>positive(f[k],k);
const nn=(f,k)=>nonnegative(f[k],k);
const percent=(f,k)=>number(f[k],k,{min:0,max:100});
const rate=(f,k)=>number(f[k],k,{min:0,max:1});
const validInt=(f,k,{min=0,max=100}={})=>{const x=number(f[k],k,{min,max});if(!Number.isInteger(x))throw Error(`${k} debe ser un número entero.`);return x;};
const fmt=(v,d=5)=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:d}).format(v);
const done=(val,unit,formula,steps,opts={})=>({...out(val,unit,formula,steps,{digits:opts.digits??4,extra:opts.extra??'',warning:opts.warning??'',raw:val}),validity:opts.validity||'valid'});
const clamp01=x=>Math.max(0,Math.min(1,x));

// BLOQUE 8
export function fluidGas(f){
 const pm=n(f,'pm'),atm=p(f,'atm'),P1=pm+atm;if(P1<=0)throw Error('La presión absoluta inicial debe ser mayor que cero.');
 const V1=p(f,'V1'),T1=p(f,'T1'),P2=p(f,'P2'),T2=p(f,'T2');
 const V2=P1*V1*T2/(P2*T1);
 return done(V2,'L','p₁V₁/T₁ = p₂V₂/T₂',[
  `Presión manométrica inicial ${fmt(pm)} bar y ambiente ${fmt(atm)} bar: p₁(abs)=${fmt(P1)} bar.`,
  `Temperaturas absolutas: T₁=${fmt(T1)} K, T₂=${fmt(T2)} K; p₂=${fmt(P2)} bar (absoluta).`,
  `V₂=(${fmt(P1)}·${fmt(V1)}·${fmt(T2)})/(${fmt(P2)}·${fmt(T1)})=${fmt(V2)} L.`],
 {warning:'Gas ideal, cantidad de gas constante. Para la ecuación de los gases se utilizan presiones absolutas y kelvin.'});
}
export function fluidCylinder(f){
 const D=p(f,'D')/1000,d=nn(f,'d')/1000,stroke=p(f,'stroke')/1000,bar=nn(f,'bar'),back=nn(f,'back'),spring=nn(f,'spring'),eta=rate(f,'eta');
 if(d>=D)throw Error('El diámetro del vástago debe ser menor que el del pistón.');if(!eta)throw Error('El rendimiento debe ser mayor que cero.');
 const advanceArea=PI*D*D/4,returnArea=PI*(D*D-d*d)/4,Pa=bar*1e5,Pb=back*1e5;
 const Fadv=(Pa*advanceArea-Pb*returnArea-spring)*eta;
 const Fret=(Pa*returnArea-Pb*advanceArea-spring)*eta;
 const Va=advanceArea*stroke*1e6,Vr=returnArea*stroke*1e6;
 return done(Fadv,'N','F_avance = η·(p_entrada A_pistón − p_retorno A_anular − F_muelle)',[
 `A_pistón=π·(${fmt(D)} m)²/4=${fmt(advanceArea*1e6)} mm². Área anular=${fmt(returnArea*1e6)} mm².`,
 `F_avance=(${fmt(Pa*advanceArea)}−${fmt(Pb*returnArea)}−${fmt(spring)})·${fmt(eta)}=${fmt(Fadv)} N.`,
 `F_retroceso (presión intercambiada)=${fmt(Fret)} N. Volumen de avance=${fmt(Va)} cm³; retroceso=${fmt(Vr)} cm³.`],
 {extra:tabular(['Magnitud','Resultado'],[['Área avance',`${fmt(advanceArea*1e6)} mm²`],['Área retroceso',`${fmt(returnArea*1e6)} mm²`],['Fuerza neta avance',`${fmt(Fadv)} N`],['Fuerza neta retroceso',`${fmt(Fret)} N`],['Volumen avance',`${fmt(Va)} cm³`],['Volumen retroceso',`${fmt(Vr)} cm³`]]),warning:'Modelo estático de doble efecto. Rendimiento aplicado a fuerza neta; no se deducen pérdidas ni consumo de aire normalizado sin otros datos.'});
}
export function fluidFlow(f){
 const Q=p(f,'Q')/60000,area=p(f,'area')*1e-6,pressure=nn(f,'pressure')*1e5,eta=rate(f,'eta');
 const v=Q/area,P=pressure*Q;
 return done(P,'W','Q = A·v; P_fluido = Δp·Q; P_útil = η·P_fluido',[
 `Caudal Q=${fmt(Q,8)} m³/s; sección A=${fmt(area,9)} m².`,
 `Velocidad media v=Q/A=${fmt(v)} m/s.`,
 `Potencia transmitida al fluido: Δp·Q=${fmt(P)} W.`,
 `Potencia útil bajo rendimiento global adoptado: ${fmt(P*eta)} W.`],
 {warning:'Fórmula de potencia de presión para fluido incompresible ideal; en neumática compresible no equivale directamente a la potencia total de compresión.',extra:tabular(['Magnitud','Resultado'],[['Velocidad',`${fmt(v)} m/s`],['Potencia fluida',`${fmt(P)} W`],['Con rendimiento',`${fmt(P*eta)} W`]])});
}
export function fluidValves(f){
 const A=validInt(f,'A',{max:1}),B=validInt(f,'B',{max:1});
 if(!['AND','OR'].includes(f.mode))throw Error('Selecciona una válvula lógica AND u OR.');
 const isAnd=f.mode==='AND';const output=isAnd?A&B:A|B;
 const rows=[];for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)rows.push([a,b,isAnd?a&b:a|b]);
 return done(output,'estado lógico',isAnd?'Y=A·B':'Y=A+B',[`Entrada A=${A}; entrada B=${B}.`,`Válvula lógica ${isAnd?'de simultaneidad (AND)':'selectora (OR)'}.`,`Salida Y=${output}: ${output?'hay señal de mando':'no hay señal de mando'}.`],
 {extra:tabular(['A','B','Y'],rows),warning:'Modelo lógico ideal de señales neumáticas, sin caudal, retardos, presión mínima ni pérdidas. Una válvula distribuidora real requiere su esquema de vías y posiciones.'});
}
export function fluidSequence(f){
 const steps=String(f.steps??'').trim().toUpperCase().split(/[;,\s]+/).filter(Boolean);
 if(steps.length<2||steps.length>14)throw Error('La secuencia necesita entre 2 y 14 acciones, separadas por espacio o coma.');
 const states={A:0,B:0};const rows=[['0','Inicio','A=0; B=0']];const curves=[{points:[[0,0]],name:'A'},{points:[[0,0]],name:'B'}];
 for(const [i,cmd] of steps.entries()){
  if(!/^[AB][+-]$/.test(cmd))throw Error(`Acción no válida «${cmd}». Usa A+, A−, B+ o B−.`);
  const cylinder=cmd[0],position=cmd[1]==='+'?1:0;
  if(states[cylinder]===position)throw Error(`Acción repetida ${cmd} sin cambio de estado en la fase ${i+1}.`);
  states[cylinder]=position;
  for(const item of curves)item.points.push([i+1,states[item.name]]);
  rows.push([String(i+1),cmd,`A=${states.A}; B=${states.B}`]);
 }
 return done(steps.length,'fases', 'Estado siguiente = aplicar acción A± o B± al estado anterior',steps.map((s,i)=>`Fase ${i+1}: ${s} → ${rows[i+1][2]}.`),
 {extra:tabular(['Fase','Acción','Estado al finalizar'],rows)+svgLine(curves,{xlabel:'Fase',ylabel:'Posición (0=retraído, 1=extendido)',title:'Diagrama espacio-fase ideal'}),warning:'Secuencia didáctica de estados finales. Sin sensores ni temporización: no es un esquema neumático de mando completo.'});
}

// BLOQUE 9
export function tensile(f){
 const F=p(f,'F')*1000,L=p(f,'L'),d=p(f,'d'),E=p(f,'E')*1000,limit=p(f,'limit');
 const A=PI*d*d/4,sigma=F/A,epsilon=sigma/E,delta=epsilon*L;
 return done(delta,'mm','σ=F/A₀; ε=σ/E; ΔL=εL₀',[
  `A₀=π·${fmt(d)}²/4=${fmt(A)} mm².`,
  `σ=${fmt(F)} N / ${fmt(A)} mm² = ${fmt(sigma)} MPa.`,
  `ε=σ/E=${fmt(sigma)}/${fmt(E)}=${fmt(epsilon,9)}.`,
  `ΔL=ε·${fmt(L)} mm=${fmt(delta)} mm.`],
 {validity:sigma>limit?'invalid':'valid',extra:tabular(['Magnitud','Resultado'],[['Tensión',`${fmt(sigma)} MPa`],['Deformación',fmt(epsilon,9)],['Alargamiento',`${fmt(delta)} mm`],['Límite elástico',`${fmt(limit)} MPa`]]),warning:sigma>limit?'La tensión supera el límite elástico indicado. El cálculo de Hooke deja de ser válido.':'Modelo de tracción uniaxial elástica lineal. No predice estricción ni rotura.'});
}
export function dimension(f){
 const F=p(f,'F')*1000,L=p(f,'L'),E=p(f,'E')*1000,dmax=p(f,'delta'),allow=p(f,'stress');
 const AminStress=F/allow,AminElong=F*L/(E*dmax),A=Math.max(AminStress,AminElong),diam=Math.sqrt(4*A/PI);
 return done(diam,'mm','A ≥ máx(F/σ_adm, F·L/(E·ΔL_máx)); d=√(4A/π)',[
 `Área exigida por tensión: ${fmt(F)}/${fmt(allow)}=${fmt(AminStress)} mm².`,
 `Área exigida por alargamiento: (${fmt(F)}·${fmt(L)})/(${fmt(E)}·${fmt(dmax)})=${fmt(AminElong)} mm².`,
 `Se elige la mayor: A_mín=${fmt(A)} mm²; d_mín=${fmt(diam)} mm.`],
 {warning:'Barra circular uniforme, tracción axial y régimen elástico; se asume que σ_adm se ha elegido de forma justificada.'});
}
export function hardness(f){
 const mode=f.mode;
 // No interpretar una modalidad desconocida como Brinell: genera resultados válidos
 // numéricamente pero incorrectamente atribuidos al ensayo seleccionado.
 if(!['brinell','vickers','charpy'].includes(mode))throw Error('Selecciona el ensayo Brinell, Vickers o Charpy.');
 if(mode==='charpy'){
  const energy=p(f,'energy'),section=p(f,'section');return done(energy/section,'J/cm²','Resiliencia = energía absorbida / sección útil',[
   `Energía absorbida=${fmt(energy)} J; sección en entalla=${fmt(section)} cm².`,
   `Resiliencia = ${fmt(energy)}/${fmt(section)}=${fmt(energy/section)} J/cm².`],{warning:'Resiliencia Charpy: depende de geometría de probeta, entalla y temperatura. No es una propiedad universal sin referencia de ensayo.'});
 }
 const F=p(f,'F'),d=p(f,'d');
 if(mode==='vickers'){
  return done(.1891*F/(d*d),'HV (aprox.)','HV = 0,1891·F(N)/d²(mm²)',[
    `F=${fmt(F)} N; diagonal media d=${fmt(d)} mm.`,
    `HV≈0,1891·${fmt(F)}/${fmt(d*d)}=${fmt(.1891*F/d**2)}.`],{warning:'Coeficiente normalizado aproximado para Vickers con F en N; confirmar norma, carga de ensayo y diagonal media.'});
 }
 const D=p(f,'D');
 if(d>=D)throw Error('La huella Brinell debe ser menor que el diámetro de la bola.');
 const BH=.102*2*F/(PI*D*(D-Math.sqrt(D*D-d*d)));
 return done(BH,'HBW (aprox.)','HBW ≈ 0,102·2F/[πD(D−√(D²−d²))]',[
  `Bola D=${fmt(D)} mm, huella d=${fmt(d)} mm y carga F=${fmt(F)} N.`,
  `Valor Brinell aproximado: HBW≈${fmt(BH)}.`],{warning:'Resultado docente condicionado a la carga, bola de carburo y geometría. No sustituye un ensayo normalizado.'});
}
export function stressCurve(f){
 const rows=String(f.table??'').trim().split(/[\n]+/).filter(Boolean).map((row,i)=>{
  const [e,s]=row.split(';');if(s===undefined)throw Error(`Fila ${i+1}: usa deformación; tensión (MPa).`);
  return [nonnegative(e,'deformación'),nonnegative(s,'tensión')];
 });
 if(rows.length<2||rows.length>30)throw Error('Introduce entre 2 y 30 pares de datos.');
 if(rows.some((r,i)=>i&&r[0]<=rows[i-1][0]))throw Error('Las deformaciones deben aumentar de fila en fila.');
 const e=rows[1][0]-rows[0][0],s=rows[1][1]-rows[0][1],E=s/e;
 if(E<=0)throw Error('El tramo inicial debe tener pendiente positiva.');
 return done(E/1000,'GPa','E_aprox=Δσ/Δε (dos primeros puntos)',[
 `Dos primeros puntos: (${fmt(rows[0][0],7)},${fmt(rows[0][1])}) y (${fmt(rows[1][0],7)},${fmt(rows[1][1])}).`,
 `Pendiente inicial = (${fmt(s)})/(${fmt(e,8)})=${fmt(E)} MPa =${fmt(E/1000)} GPa.`],
 {extra:svgLine([{points:rows}],{xlabel:'Deformación unitaria ε',ylabel:'Tensión σ (MPa)',title:'Ensayo de tracción — curva tabulada'}),warning:'El módulo calculado solo es un módulo de Young si el tramo seleccionado es efectivamente elástico y lineal.'});
}

// BLOQUE 10
export function homeUse(f){
 const U=p(f,'U'),P=p(f,'P'),fp=number(f.fp,'cosφ',{min:0,max:1,strict:true}),hours=nn(f,'hours'),days=p(f,'days');
 const I=P/(U*fp),kwh=P*hours*days/1000;
 return done(I,'A','I = P/(U·cosφ); E = P·t',[
 `Modelo monofásico: P=${fmt(P)} W, U=${fmt(U)} V, cosφ=${fmt(fp)}.`,
 `I=${fmt(P)}/(${fmt(U)}·${fmt(fp)})=${fmt(I)} A.`,
 `E=${fmt(P)} W·${fmt(hours)} h/día·${fmt(days)} días/1000=${fmt(kwh)} kWh.`],
 {extra:tabular(['Magnitud','Resultado'],[['Intensidad ideal',`${fmt(I)} A`],['Consumo en el periodo',`${fmt(kwh)} kWh`],['Potencia aparente',`${fmt(P/fp)} VA`]]),warning:'Estimación de consumo y corriente en carga monofásica estable; no dimensiona líneas ni protecciones.'});
}
export function homeDrop(f){
 const U=p(f,'U'),L=p(f,'L'),I=p(f,'I'),S=p(f,'S'),rho=p(f,'rho');
 const R=2*rho*L/S,drop=I*R;
 return done(drop,'V','ΔU≈2ρLI/S (línea monofásica resistiva, ida+vuelta)',[
  `La longitud ${fmt(L)} m es solo de ida: longitud eléctrica total=${fmt(2*L)} m.`,
  `R≈2·${fmt(rho,7)}·${fmt(L)}/${fmt(S)}=${fmt(R)} Ω.`,
  `ΔU≈${fmt(I)}·${fmt(R)}=${fmt(drop)} V (${fmt(100*drop/U)} % de ${fmt(U)} V).`],
 {extra:tabular(['Magnitud','Resultado'],[['Resistencia total',`${fmt(R)} Ω`],['Caída',`${fmt(drop)} V`],['Porcentaje',`${fmt(100*drop/U)} %`]]),warning:'Cálculo docente simplificado, solo componente resistiva: no contempla reactancia, temperatura real del conductor, intensidad admisible, protección ni REBT.'});
}
export function homeSection(f){
 const L=p(f,'L'),I=p(f,'I'),rho=p(f,'rho'),U=p(f,'U'),limit=number(f.limit,'Porcentaje admisible',{min:0,max:100,strict:true});
 const allowed=U*limit/100,S=2*rho*L*I/allowed;
 return done(S,'mm²','S_teórica ≥ 2·ρ·L·I/ΔU_admisible',[
  `ΔU_admisible=${fmt(U)}·${fmt(limit)} %=${fmt(allowed)} V.`,
  `S≥2·${fmt(rho,7)}·${fmt(L)}·${fmt(I)}/${fmt(allowed)}=${fmt(S)} mm².`],
 {warning:'Sección teórica mínima por caída de tensión resistiva monofásica. NO es una sección comercial válida ni una verificación reglamentaria; exige REBT, temperatura, protección e intensidad admisible.'});
}
export function homeSwitches(f){
 const A=validInt(f,'A',{max:1}),B=validInt(f,'B',{max:1}),mode=f.mode;
 if(!['simple','conmutada'].includes(mode))throw Error('Selecciona interruptor simple o conmutada.');
 const state=mode==='simple'?A:A^B;
 return done(state,'estado de lámpara',mode==='simple'?'L=A':'L=A⊕B',[
  mode==='simple'?'Un interruptor simple conecta (1) o desconecta (0) la lámpara.':'Dos conmutadores ideales controlan una misma lámpara mediante una lógica de exclusión según el cableado docente elegido.',
  `A=${A}, B=${B} → lámpara ${state?'ENCENDIDA':'APAGADA'}.`],
 {extra:tabular(['A','B','Salida'],mode==='simple'?[[0,'—',0],[1,'—',1]]:[[0,0,0],[0,1,1],[1,0,1],[1,1,0]]),warning:'Modelo lógico de interruptores para estudiar esquemas; no describe conexiones físicas de una instalación ni guía para manipular tensión de red.'});
}

// BLOQUE 11
export function controlBlocks(f){
 const G1=n(f,'G1'),G2=n(f,'G2'),G3=n(f,'G3'),mode=f.mode;
 if(!['serie','mixto'].includes(mode))throw Error('Selecciona una reducción en serie o mixto.');
 const result=mode==='serie'?G1*G2*G3:G1*G2+G3;
 return done(result,'ganancia','Serie: G₁G₂G₃; paralelo mixto: G₁G₂+G₃',[
  `G₁=${fmt(G1)}, G₂=${fmt(G2)}, G₃=${fmt(G3)}.`,
  mode==='serie'?`G_eq=${fmt(G1)}·${fmt(G2)}·${fmt(G3)}=${fmt(result)}.`:`Dos bloques en serie y una rama paralela: G_eq=${fmt(G1*G2)}+${fmt(G3)}=${fmt(result)}.`],
 {warning:'Ganancias constantes o bloques algebraicamente compatibles; la reducción de funciones de transferencia completas necesita tratamiento polinómico.'});
}
export function controlFeedback(f){
 const G=n(f,'G'),H=n(f,'H'),sign=f.sign;
 if(!['negativa','positiva'].includes(sign))throw Error('Selecciona realimentación negativa o positiva.');
 const den=sign==='negativa'?1+G*H:1-G*H;
 if(Math.abs(den)<1e-12)throw Error('El denominador del lazo cerrado es cero: ganancia no finita.');
 const value=G/den;
 return done(value,'ganancia cerrada',sign==='negativa'?'T=G/(1+GH)':'T=G/(1−GH)',[
  `Ganancia directa G=${fmt(G)}; retorno H=${fmt(H)}.`,
  `Realimentación ${sign}: denominador ${fmt(den)}.`,
  `T=${fmt(G)}/${fmt(den)}=${fmt(value)}.`],
 {warning:'Ganancias estáticas. Un valor finito de ganancia no demuestra estabilidad dinámica; deben estudiarse los polos.'});
}
export function controlRouth(f){
 const mode=f.mode;
 if(!['cuadratico','cubico'].includes(mode))throw Error('Selecciona orden cuadrático o cúbico.');
 let a,b,c,d,rows,stable;
 if(mode==='cuadratico'){
  a=p(f,'a'),b=n(f,'b'),c=n(f,'c');rows=[['s²',fmt(a),fmt(c)],['s¹',fmt(b),'0'],['s⁰',fmt(c),'0']];stable=b>0&&c>0;
 }else{
  a=p(f,'a'),b=n(f,'b'),c=n(f,'c'),d=n(f,'d');
  if(Math.abs(b)<1e-12)throw Error('Caso singular Routh: coeficiente b=0. Requiere procedimiento especial.');
  const x=(b*c-a*d)/b;
  if(Math.abs(x)<1e-12||Math.abs(d)<1e-12)throw Error('Caso frontera de Routh (cero en primera columna): requiere análisis especial; no declaramos estabilidad asintótica.');
  rows=[['s³',fmt(a),fmt(c)],['s²',fmt(b),fmt(d)],['s¹',fmt(x),'0'],['s⁰',fmt(d),'0']];stable=b>0&&x>0&&d>0;
 }
 const first=rows.map(row=>row[1]);
 return done(stable?'Estable asintóticamente':'No estable asintóticamente','Routh-Hurwitz',mode==='cuadratico'?'a>0, b>0, c>0': 'a>0, b>0, (bc−ad)/b>0, d>0',[
  `Polinomio característico de orden ${mode==='cuadratico'?2:3}: ${mode==='cuadratico'?`${fmt(a)}s² + ${fmt(b)}s + ${fmt(c)}`:`${fmt(a)}s³ + ${fmt(b)}s² + ${fmt(c)}s + ${fmt(d)}`}.`,
  `Primera columna de Routh: ${first.join('; ')}.`,
  stable?'Todos los elementos de la primera columna son estrictamente positivos.':'La primera columna no satisface el criterio de estabilidad asintótica.' ],
 {extra:tabular(['Fila','Columna 1','Columna 2'],rows),warning:'Válido para polinomios reales de orden 2 o 3, sin los casos singulares excluidos expresamente. No calcula márgenes de ganancia ni estabilidad robusta.'});
}
export function controlError(f){
 const K=p(f,'K'),H=p(f,'H');
 const err=1/(1+K*H);
 return done(err,'error relativo final','e_ss/r = 1/(1+K·H) (escalón, ganancia estática)',[
  `Ganancia de lazo estático K·H=${fmt(K*H)}.`,
  `Para el modelo cerrado estable con entrada escalón normalizada y error de comparación, e_ss=${fmt(err)}.`],
 {warning:'Solo modelo de tipo 0 con referencia constante y realimentación negativa estática; la existencia de un error final presupone estabilidad.'});
}

// BLOQUE 12
export function thermoFirstLaw(f){
 const Q=n(f,'Q'),W=n(f,'W'),dU=Q-W;
 return done(dU,'J','ΔU = Q − W (W positivo si lo realiza el sistema)',[
  `Calor firmado Q=${fmt(Q)} J, positivo si entra al sistema.`,
  `Trabajo firmado W=${fmt(W)} J, positivo si lo realiza el sistema.`,
  `ΔU=${fmt(Q)}−(${fmt(W)})=${fmt(dU)} J.`],{warning:'Sistema cerrado con cambios de energía cinética y potencial despreciables, bajo la convención de signos indicada.'});
}
export function thermoCarnot(f){
 const Th=p(f,'Th'),Tc=p(f,'Tc');if(Th<=Tc)throw Error('Debe cumplirse T caliente > T fría > 0 K.');
 const eta=1-Tc/Th,COPc=Tc/(Th-Tc),COPh=Th/(Th-Tc);
 return done(eta*100,'%','η_Carnot = 1−T_f/T_c; COP_frío = T_f/(T_c−T_f)',[
  `T caliente=${fmt(Th)} K; T fría=${fmt(Tc)} K.`,
  `η máximo reversible=${fmt(eta*100)} %.`,
  `COP frigorífico ideal=${fmt(COPc)}; COP bomba de calor ideal=${fmt(COPh)}.`],
 {extra:tabular(['Magnitud ideal','Resultado'],[['Rendimiento máximo',`${fmt(eta*100)} %`],['COP frigorífico',fmt(COPc)],['COP bomba de calor',fmt(COPh)]]),warning:'Límites reversibles de Carnot; no son prestaciones reales de una máquina sin datos adicionales.'});
}
export function thermoFridge(f){
 const Qh=p(f,'Qh'),COP=p(f,'COP'),W=Qh/(COP+1),Qc=Qh-W;
 return done(W,'J','COP_frío = Q_fría/W; Q_caliente=Q_fría+W',[
  `Calor cedido al foco caliente Qc=${fmt(Qh)} J; COP frigorífico real indicado=${fmt(COP)}.`,
  `Trabajo W=Qc/(COP+1)=${fmt(Qh)}/(${fmt(COP)}+1)=${fmt(W)} J.`,
  `Calor extraído Qf=Qc−W=${fmt(Qc)} J.`],
 {extra:tabular(['Magnitud','Resultado'],[['Trabajo',`${fmt(W)} J`],['Calor extraído',`${fmt(Qc)} J`],['Calor cedido',`${fmt(Qh)} J`]]),warning:'COP definido como calor extraído del foco frío por unidad de trabajo, no como rendimiento de motor.'});
}
export function thermoEngine(f){
 const cylinders=validInt(f,'cylinders',{min:1,max:24}),D=p(f,'D')/1000,stroke=p(f,'stroke')/1000,rpm=p(f,'rpm'),strokes=validInt(f,'strokes',{min:2,max:4}),eta=rate(f,'eta'),pm=p(f,'pm')*1e5;
 if(strokes!==2&&strokes!==4)throw Error('El motor debe ser de 2 o 4 tiempos.');
 const Vd=cylinders*PI*D*D/4*stroke,cycles=rpm/60*(strokes===4?.5:1),P=pm*Vd*cycles*eta;
 const M=P/(2*PI*rpm/60);
 return done(P/1000,'kW','P ≈ p_media_efectiva·cilindrada_total·ciclos/s·η',[
  `Cilindrada total: ${fmt(Vd*1e6)} cm³ (${fmt(Vd,9)} m³).`,
  `Ciclos útiles por segundo=${fmt(cycles)} para motor ${strokes} tiempos.`,
  `Potencia ideal de referencia ajustada por factor elegido=${fmt(P/1000)} kW; par=${fmt(M)} N·m.`],
 {extra:tabular(['Magnitud','Resultado'],[['Cilindrada total',`${fmt(Vd*1e6)} cm³`],['Potencia',`${fmt(P/1000)} kW`],['Par',`${fmt(M)} N·m`]]),warning:'El factor η aquí es un factor de pérdidas adicional aplicado a la presión media especificada. Si esta presión ya es efectiva al freno, usar η=1 para no contar dos veces las pérdidas.'});
}

// BLOQUE 13
export function acWave(f){
 const V=p(f,'V'),frequency=p(f,'f'),phase=n(f,'phase')*PI/180,t=n(f,'time')/1000,omega=2*PI*frequency;
 // sqrt(2) exact: derive without truncation
 const vmax=V*Math.SQRT2,instant=vmax*Math.sin(omega*t+phase);
 return done(instant,'V','v(t)=√2·V_ef·sen(2πft+φ₀)',[
  `V_ef=${fmt(V)} V; V_máx=√2·V_ef=${fmt(vmax)} V.`,
  `Periodo T=1/f=${fmt(1/frequency)} s; ω=2πf=${fmt(omega)} rad/s.`,
  `En t=${fmt(t)} s, φ₀=${fmt(n(f,'phase'))}°, tensión instantánea=${fmt(instant)} V.`],
 {extra:tabular(['Magnitud','Resultado'],[['Pico',`${fmt(vmax)} V`],['Periodo',`${fmt(1/frequency)} s`],['Media algebraica en un periodo','0 V'],['Media rectificada',`${fmt(2*vmax/PI)} V`]]),warning:'Senoide ideal. Media algebraica en un periodo completo =0; la media de la senoide rectificada es diferente.'});
}
export function acRlc(f){
 const U=p(f,'U'),freq=p(f,'f'),R=nn(f,'R'),L=nn(f,'L')/1000,C=nn(f,'C')*1e-6;
 const XL=2*PI*freq*L,XC=C>0?1/(2*PI*freq*C):0, X=XL-XC,Z=Math.hypot(R,X);
 if(!Z)throw Error('Impedancia nula: el modelo ideal implica cortocircuito; no se puede obtener una intensidad finita.');
 const I=U/Z,P=I*I*R,Q=I*I*X,S=U*I,cos=R/Z,phi=Math.atan2(X,R)*180/PI;
 return done(I,'A','Z=R+j(ωL−1/ωC); I=U/|Z|; Q=I²X',[
  `X_L=${fmt(XL)} Ω; X_C=${fmt(XC)} Ω (C=0 significa rama capacitiva ausente).`,
  `Reactancia neta X=${fmt(X)} Ω; |Z|=√(R²+X²)=${fmt(Z)} Ω.`,
  `I=${fmt(U)}/${fmt(Z)}=${fmt(I)} A; P=${fmt(P)} W, Q=${fmt(Q)} var, S=${fmt(S)} VA.`,
  `cosφ=${fmt(cos)}, φ=${fmt(phi)}° (${X>0?'inductivo':X<0?'capacitivo':'resistivo'}).`],
 {extra:tabular(['Magnitud','Resultado'],[['|Z|',`${fmt(Z)} Ω`],['Ángulo φ',`${fmt(phi)}°`],['P',`${fmt(P)} W`],['Q',`${fmt(Q)} var`],['S',`${fmt(S)} VA`],['cosφ',fmt(cos)]]),warning:'RLC serie ideal en régimen sinusoidal. Para C=0 se omite el condensador; no equivale a capacitor abierto conectado en serie.'});
}
export function acThreePhase(f){
 const lineU=p(f,'U'),lineI=p(f,'I'),fp=number(f.fp,'cosφ',{min:0,max:1,strict:true}),kind=f.kind;
 if(!['estrella','triangulo'].includes(kind))throw Error('Selecciona conexión en estrella o triángulo.');
 const P=SQ3*lineU*lineI*fp,S=SQ3*lineU*lineI,Q=Math.sqrt(Math.max(0,S*S-P*P));
 const Vphase=kind==='estrella'?lineU/SQ3:lineU,Iphase=kind==='estrella'?lineI:lineI/SQ3;
 return done(P/1000,'kW','P_3φ=√3·U_línea·I_línea·cosφ (sistema equilibrado)',[
  `Conexión ${kind==='estrella'?'estrella (Y)':'triángulo (Δ)'}; U_L=${fmt(lineU)} V, I_L=${fmt(lineI)} A.`,
  `U_fase=${fmt(Vphase)} V, I_fase=${fmt(Iphase)} A.`,
  `P=${fmt(P)} W; S=${fmt(S)} VA; |Q|=${fmt(Q)} var.`],
 {extra:tabular(['Magnitud','Resultado'],[['Potencia activa',`${fmt(P/1000)} kW`],['Aparente',`${fmt(S/1000)} kVA`],['Reactiva en módulo',`${fmt(Q/1000)} kvar`],['Tensión de fase',`${fmt(Vphase)} V`],['Intensidad de fase',`${fmt(Iphase)} A`]]),warning:'Solo carga trifásica EQUILIBRADA. El signo de Q requiere especificar carga inductiva/capacitiva; no se calcula desequilibrio ni corriente de neutro.'});
}
export function acInduction(f){
 const freq=p(f,'f'),poles=validInt(f,'poles',{min:2,max:24}),nrot=nn(f,'rpm'),Pout=p(f,'P')*1000,eta=rate(f,'eta');
 if(poles%2)throw Error('El número de polos debe ser par.');if(!eta)throw Error('El rendimiento debe ser mayor que cero.');
 const ns=120*freq/poles;if(nrot>=ns)throw Error('En modo motor con potencia útil positiva, la velocidad del rotor debe ser inferior a la síncrona.');
 const slip=(ns-nrot)/ns,Pabs=Pout/eta;
 if(nrot===0)throw Error('Con rotor parado no se puede deducir un par útil de eje finito a partir de P útil positiva.');
 const torque=Pout/(2*PI*nrot/60);
 return done(slip*100,'% de deslizamiento','n_s=120f/polos; s=(n_s−n_r)/n_s; M=60P_útil/(2πn_r)',[
  `n_s=120·${fmt(freq)}/${poles}=${fmt(ns)} rpm.`,
  `s=(${fmt(ns)}−${fmt(nrot)})/${fmt(ns)}=${fmt(slip*100)} %.`,
  `Pabs=${fmt(Pabs)} W; par útil de eje=${fmt(torque)} N·m.`],
 {extra:tabular(['Magnitud','Resultado'],[['Velocidad síncrona',`${fmt(ns)} rpm`],['Deslizamiento',`${fmt(slip*100)} %`],['Par útil',`${fmt(torque)} N·m`],['Potencia absorbida',`${fmt(Pabs)} W`]]),warning:'Motor asíncrono idealizado en modo motor, datos de potencia útil y rendimiento conocidos; no calcula corriente ni factor de potencia sin datos adicionales.'});
}
export function acTransformer(f){
 const U1=p(f,'U1'),N1=p(f,'N1'),N2=p(f,'N2'),P=p(f,'P'),eta=rate(f,'eta');if(!eta)throw Error('Rendimiento debe ser mayor que cero.');
 const U2=U1*N2/N1,P2=P*eta,I1=P/U1,I2=P2/U2;
 return done(U2,'V','U₂/U₁=N₂/N₁; P₂=ηP₁',[
  `Relación de espiras N₂/N₁=${fmt(N2)}/${fmt(N1)}=${fmt(N2/N1)}.`,
  `Tensión secundaria ideal=${fmt(U2)} V.`,
  `Con P₁=${fmt(P)} W y rendimiento ${fmt(eta)}, P₂=${fmt(P2)} W, I₂≈${fmt(I2)} A.`],
 {extra:tabular(['Magnitud','Resultado'],[['Tensión secundaria',`${fmt(U2)} V`],['Intensidad primaria estimada',`${fmt(I1)} A`],['Intensidad secundaria estimada',`${fmt(I2)} A`]]),warning:'Modelo didáctico con cargas de factor de potencia unitario. Las pérdidas reales de regulación pueden cambiar U₂; no se verifica saturación ni corriente de vacío.'});
}

export const NEW_CALCULATORS={
 gas8:fluidGas,cilindro8:fluidCylinder,caudal8:fluidFlow,valvulas8:fluidValves,secuencia8:fluidSequence,
 traccion9:tensile,dimension9:dimension,dureza9:hardness,curva9:stressCurve,
 consumo10:homeUse,caida10:homeDrop,seccion10:homeSection,interruptores10:homeSwitches,
 bloques11:controlBlocks,lazo11:controlFeedback,routh11:controlRouth,error11:controlError,
 primera12:thermoFirstLaw,carnot12:thermoCarnot,frigorifica12:thermoFridge,motor12:thermoEngine,
 onda13:acWave,rlc13:acRlc,trifasica13:acThreePhase,asincrono13:acInduction,transformador13:acTransformer
};
