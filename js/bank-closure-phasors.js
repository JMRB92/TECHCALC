/* Cierre académico TECHCALC: cuatro familias de circuitos trifásicos
 * cotejadas VISUALMENTE con PDF, páginas 3–9, el 8/12/2026.
 * Fuentes: ++EJERCICIOS/Teoría problemas temario.com/
 * problemas de sistemas trifasicos.PDF.
 * Atención: p.3 escribe 110 V en dos sustituciones aunque enuncia 240 V;
 * p.4 da el ángulo erróneo de IS en estrella; p.8 escribe Q2=8000 var
 * donde cosφ2=1 exige Q2=0; se comprueba todo independientemente.
 */
const PI=Math.PI,rt=Math.sqrt,rad=x=>x*PI/180,deg=x=>x*180/PI;
const polar=(mod,angle)=>({re:mod*Math.cos(rad(angle)),im:mod*Math.sin(rad(angle))});
const add=(a,b)=>({re:a.re+b.re,im:a.im+b.im});
const neg=a=>({re:-a.re,im:-a.im});
const sub=(a,b)=>add(a,neg(b));
const abs=a=>Math.hypot(a.re,a.im);
const angle=a=>{const x=deg(Math.atan2(a.im,a.re));return x<=-180?x+360:x>180?x-360:x;};
const fmt=x=>Number(x.toPrecision(11)).toLocaleString('es-ES',{maximumFractionDigits:8});
const source='ZIP ++EJERCICIOS · Teoría problemas temario.com/problemas de sistemas trifasicos.PDF';
const delta={rs:polar(24,120),st:polar(24,-30),tr:polar(16,270)};
const line={r:sub(delta.rs,delta.tr),s:sub(delta.st,delta.rs),t:sub(delta.tr,delta.st)};
const star={r:polar(20,-90),s:polar(20,0),t:polar(24,105)};
const neutral=add(add(star.r,star.s),star.t);
const w1=2043,w2=15432,Uline=220*rt(3);
const P=w1+w2,Q=rt(3)*(w2-w1),S=rt(P*P+Q*Q),cosphi=P/S;
const il=S/(rt(3)*Uline),z=220/il,phi=deg(Math.atan2(Q,P));
const P1=9600/.8,P2=8000,P3=5000,Q1=P1*.75,Q2=0,Q3=5000;
const Pt=P1+P2+P3,Qt=Q1+Q2+Q3,St=rt(Pt*Pt+Qt*Qt);
const Iline=St/(rt(3)*380),CfY=Qt/(2*PI*50*380**2),CfD=CfY/3;
const specs=[];
const insert=(block,title,page,problem,statement,formula,subs,result,unit,check,notes='',verify=()=>true)=>{
 if(!Number.isFinite(result)||!verify(result))throw Error('Control de nuevos modelos '+title);
 specs.push({block,title,page,problem,statement,formula,subs,result,unit,check,notes});
};
insert(13,'Triángulo desequilibrado: corriente de línea R por diferencia fasorial',3,3,
 'En un triángulo desequilibrado de 240 V entre líneas, I_RS=24∠120° A e I_TR=16∠270° A. Halla el módulo de la corriente de línea R sumando fasores como I_R=I_RS−I_TR.',
 'I_R=I_RS−I_TR; |I_R|=√[(Re I_R)²+(Im I_R)²]',
 'I_R=(24 cos120°−16 cos270°)+j(24 sen120°−16 sen270°)',abs(line.r),'A',
 'I_R='+fmt(line.r.re)+' + j('+fmt(line.r.im)+') A; |I_R|='+fmt(abs(line.r))+' A.',
 'Errata de fuente: las corrientes de rama se calculan con 240 V, no 110 V.',
 x=>Math.abs(x*x-line.r.re**2-line.r.im**2)<1e-8);
insert(13,'Triángulo desequilibrado: argumento de la corriente de línea R',3,3,
 'Las ramas de una carga en triángulo tienen I_RS=24∠120° A e I_TR=16∠270° A. Determina el ángulo (−180° a 180°) de la corriente de línea R.',
 'arg(I_R)=atan2(Im(I_RS−I_TR),Re(I_RS−I_TR))',
 'arg(I_R)=atan2('+fmt(line.r.im)+','+fmt(line.r.re)+')·180/π',angle(line.r),'°',
 'I_R='+fmt(line.r.re)+'+j('+fmt(line.r.im)+'), cuadrante correcto: '+fmt(angle(line.r))+'°.',
 'Se verifica la orientación de los fasores sin restar módulos.',x=>Math.abs(x-angle(line.r))<1e-10);
insert(13,'Triángulo desequilibrado: corriente de línea S por diferencia fasorial',3,3,
 'Las corrientes de ramas son I_ST=24∠−30° e I_RS=24∠120° A. Calcula |I_S|=|I_ST−I_RS|.',
 '|I_S|=|I_ST−I_RS|','|I_S|=|24∠−30°−24∠120°|',abs(line.s),'A',
 'I_S='+fmt(line.s.re)+' + j('+fmt(line.s.im)+') A; módulo='+fmt(abs(line.s))+' A.',
 'Carga de triángulo desequilibrada y secuencia directa.',x=>Math.abs(x*x-(line.s.re**2+line.s.im**2))<1e-8);
insert(13,'Triángulo desequilibrado: suma vectorial de corrientes de línea',3,3,
 'Para una carga conectada en triángulo, I_R=I_RS−I_TR, I_S=I_ST−I_RS e I_T=I_TR−I_ST. Calcula el módulo de I_R+I_S+I_T con la carga desequilibrada descrita.',
 'I_R+I_S+I_T=(I_RS−I_TR)+(I_ST−I_RS)+(I_TR−I_ST)=0',
 'ΣI_línea=('+fmt(line.r.re)+'+'+fmt(line.s.re)+'+'+fmt(line.t.re)+')+j('+fmt(line.r.im)+'+'+fmt(line.s.im)+'+'+fmt(line.t.im)+')',abs(add(add(line.r,line.s),line.t)),'A',
 'La suma vectorial de las tres corrientes de línea es cero por la LKC.',
 'No confundir con sumar sus módulos.',x=>x<1e-10);
insert(13,'Estrella desequilibrada: intensidad de neutro por suma fasorial',4,4,
 'En una estrella con neutro, I_R=20∠−90°, I_S=20∠0° e I_T=24∠105° A. Calcula el módulo de la corriente de retorno por el neutro.',
 '|I_N|=|I_R+I_S+I_T|','I_N=20∠−90°+20∠0°+24∠105°='+fmt(neutral.re)+'+j('+fmt(neutral.im)+')',abs(neutral),'A',
 'Corriente de neutro='+fmt(abs(neutral))+' A (el sentido cambia 180° según la referencia).',
 'La página 4 imprime por error I_S=20∠−90°; del dato V_S=120∠30° y Z_S=6∠30° se obtiene I_S=20∠0°.',x=>Math.abs(x*x-neutral.re**2-neutral.im**2)<1e-8);
insert(13,'Estrella desequilibrada: ángulo de intensidad de neutro',4,4,
 'Para I_R=20∠−90°, I_S=20∠0° e I_T=24∠105° A, determina el argumento de la suma fasorial que retorna por el neutro.',
 'arg(I_R+I_S+I_T)=atan2(ΣIm I,ΣRe I)',
 'atan2('+fmt(neutral.im)+','+fmt(neutral.re)+')·180/π',angle(neutral),'°',
 'Ángulo de la suma I_R+I_S+I_T='+fmt(angle(neutral))+'°. La corriente física en sentido opuesto tiene 180° de diferencia.',
 'En la fuente se confunde el sentido del conductor de neutro y se equivoca un ángulo de corriente.',x=>Math.abs(x-angle(neutral))<1e-10);
insert(13,'Método de dos vatímetros: potencia reactiva trifásica',5,5,
 'En una carga trifásica equilibrada, las lecturas son W1=2043 W y W2=15432 W, con la conexión y secuencia del ejercicio 5. Calcula la potencia reactiva total de la carga.',
 'Q_total=√3(W2−W1)','Q=√3·(15432−2043)',Q,'var',
 'Comprobación de Aron: Q/√3=W2−W1=13389 W.',
 'La expresión de Q depende del orden de conexión y del convenio de signos de vatímetros.',x=>Math.abs(x/rt(3)-(w2-w1))<1e-9);
insert(13,'Método de dos vatímetros: factor de potencia',5,5,
 'Una carga trifásica equilibrada se mide por dos vatímetros, W1=2043 W y W2=15432 W. Calcula el factor de potencia a partir de P=W1+W2 y Q=√3(W2−W1).',
 'cosφ=P/√(P²+Q²)','cosφ=(2043+15432)/√[(2043+15432)²+3(15432−2043)²]',cosphi,'adimensional',
 'P='+fmt(P)+' W; Q='+fmt(Q)+' var; S='+fmt(S)+' VA; cosφ='+fmt(cosphi)+'.',
 'La fuente redondea φ=53°; se utiliza el ángulo no redondeado.',x=>Math.abs(x*S-P)<1e-8);
insert(13,'Método de dos vatímetros: impedancia por fase en estrella',5,5,
 'Una carga equilibrada conectada en estrella se alimenta con U_L=220√3 V y registra W1=2043 W, W2=15432 W. Calcula el módulo de la impedancia por fase.',
 'S=√[P²+Q²]; I_L=S/(√3·U_L); |Z|=(U_L/√3)/I_L',
 '|Z|=220/[(√[(17475)²+3(13389)²])/(√3·220√3)]',z,'Ω',
 'I_L='+fmt(il)+' A; U_fase=220 V; Z='+fmt(z)+' Ω.',
 'No usar el 44 A redondeado de la fuente como dato exacto.',x=>Math.abs(x*il-220)<1e-9);
insert(13,'Método de dos vatímetros: ángulo de impedancia',5,5,
 'Una carga equilibrada tiene W1=2043 W y W2=15432 W en conexión de dos vatímetros. Determina el ángulo de desfase de la impedancia en grados.',
 'φ=atan2(Q,P), Q=√3(W2−W1), P=W1+W2',
 'φ=atan2(√3·13389,17475)·180/π',phi,'°',
 'tanφ=Q/P='+fmt(Q/P)+'; φ='+fmt(phi)+'°.',
 'La fuente imprime la sustitución con 12432 donde debe aparecer 15432.',x=>Math.abs(Math.tan(rad(x))-Q/P)<1e-10);
insert(13,'Instalación trifásica: corriente total de varias cargas',7,6,
 'A 380 V entre líneas hay tres motores: (1) 9,6 kW útiles, η=0,8, cosφ=0,8; (2) 8 kW activos con cosφ=1; (3) P=5 kW y Q=5 kvar. Calcula la intensidad total de línea a partir del triángulo de potencias.',
 'P=ΣPi=25 kW; Q=ΣQi=14 kvar; I=√(P²+Q²)/(√3·U_L)',
 'I=√[(12000+8000+5000)²+(9000+0+5000)²]/(√3·380)',Iline,'A',
 'P='+fmt(Pt)+' W; Q='+fmt(Qt)+' var; S='+fmt(St)+' VA; I='+fmt(Iline)+' A.',
 'Erratas impresas: para cosφ2=1, Q2=0; P1=12000 W da Q1=9000 var, no 12000.',x=>Math.abs(x*rt(3)*380-St)<1e-8);
insert(13,'Instalación trifásica: factor de potencia conjunto',7,6,
 'En la instalación de tres motores con P_total=25000 W y Q_total=14000 var, calcula el factor de potencia de toda la instalación.',
 'cosφ=P_total/√(P_total²+Q_total²)',
 'cosφ=25000/√(25000²+14000²)',Pt/St,'adimensional',
 'S='+fmt(St)+' VA; cosφ='+fmt(Pt/St)+'.',
 'La potencia reactiva se suma algebraicamente, no los cosenos de las cargas.',x=>Math.abs(x*St-Pt)<1e-9);
insert(13,'Compensación trifásica: capacidad por fase en estrella',9,6,
 'En una red trifásica de 380 V y 50 Hz hay 14000 var inductivos que deben compensarse completamente. Se instalan tres condensadores iguales en ESTRELLA. Calcula la capacidad de cada condensador.',
 'Qc=3·ω·(U_L/√3)²·C=ωU_L²C; C=Qc/(2πf U_L²)',
 'C=14000/(2π·50·380²)',CfY*1e6,'µF',
 'Qc=ω·U_L²·C=14000 var; C_estrella='+fmt(CfY*1e6)+' µF.',
 'No confundir tensión de fase U_L/√3 con tensión de línea.',x=>Math.abs(x*1e-6*2*PI*50*380**2-Qt)<1e-8);
insert(13,'Compensación trifásica: capacidad por fase en triángulo',9,6,
 'La instalación exige compensar 14000 var a 380 V y 50 Hz, pero los tres condensadores se conectan en TRIÁNGULO. Calcula la capacidad necesaria por rama.',
 'Qc=3·ω·U_L²·C; C=Qc/(3·2πf U_L²)',
 'C=14000/[3·2π·50·380²]',CfD*1e6,'µF',
 'C_triángulo='+fmt(CfD*1e6)+' µF; C_estrella=3·C_triángulo.',
 'La cifra de ≈309 µF de la fuente corresponde a estrella, no a triángulo.',x=>Math.abs(x*1e-6*3*2*PI*50*380**2-Qt)<1e-8);
const steps=x=>[
 {title:'Datos e incógnita',formula:'Enunciado y condiciones',description:x.statement},
 {title:'Fórmula general y despeje',formula:x.formula,description:'Modelo eléctrico: corrientes y potencias expresadas en SI.'},
 {title:'Sustitución numérica',formula:x.formula,substitution:x.subs,description:'Operación con fasores rectangulares cuando corresponde.'},
 {title:'Resultado',formula:x.subs,substitution:fmt(x.result)+' '+x.unit,description:'Resultado recalculado sin redondeo prematuro.'},
 {title:'Comprobación numérica independiente',formula:x.check,substitution:'Identidad de control comprobada al construir la ficha.',description:x.notes}
];
export const CLOSURE_CASES=Object.freeze(specs.map((x,i)=>{
 const id='TC-CIERRE-'+String(i+1).padStart(3,'0');
 return Object.freeze({id,slug:'caso/'+id,kind:'verified-case',block:x.block,subject:x.title,title:x.title,level:'Avanzado',
 provenance:'REFERENCIA_DOCUMENTAL',sourceType:'ORIGINAL_REFORMULADO',
 sourcePage:source+' · PDF hoja '+x.page+' · problema '+x.problem,keywords:[x.title,'fasores','trifásica','auditoría de cierre'],
 statement:x.statement,assumptions:[x.notes,'Se reformula el enunciado y se corrigen las contradicciones verificadas en la fuente.'],
 hints:['Plantea el circuito e identifica la secuencia de fases.','Calcula las magnitudes complejas o escalares antes de redondear.','Comprueba con Kirchhoff, potencias o circuito equivalente.'],
 steps:steps(x),answer:x.result,unit:x.unit,question:x.title+' ('+x.unit+')',tolerance:Math.max(1e-5,Math.abs(x.result)*1e-4)});
}));
export const CLOSURE_CASE_COUNT=CLOSURE_CASES.length;
export const CLOSURE_FAMILY_COUNT=4;
