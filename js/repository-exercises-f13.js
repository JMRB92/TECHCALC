import {item,pack,choose,fmt} from './repository-exercises-f-common.js';
const circuits={
 r:['resistencia','intensidad','potencia-activa','potencia-reactiva'],
 rl:['impedancia','intensidad','potencia-activa','potencia-reactiva','desfase'],
 rc:['impedancia','intensidad','potencia-activa','potencia-reactiva','desfase']};
export const TYPES_F13=Object.entries(circuits).flatMap(([mode,operations])=>operations.map(op=>{
 const page={r:201,rl:203,rc:205}[mode],pdf={r:101,rl:102,rc:103}[mode],problem={r:2,rl:3,rc:4}[mode];
 const title=`Circuito ${mode==='r'?'resistivo':mode==='rl'?'R–L inductivo':'R–C capacitivo'}: ${op.replace('-',' ')}`;
 return item(13,`${mode}-${op}`,title,page,pdf,problem,mode==='r'?'Básico':'Intermedio',false);
}));
const REG=new Map(TYPES_F13.map(t=>[t.id,t]));
export function exerciseF13(id,seed){
 const m=REG.get(id);if(!m||!Number.isInteger(seed)||seed<0)throw Error('B13: tipo/semilla no válido');
 const [,mode,op]=id.match(/libro-f-b13-(r|rl|rc)-(.+)/)||[];
 if(!mode)throw Error('Tipo de circuito B13 desconocido');
 const [U,R,X]=choose(seed,[220,10,mode==='r'?0:10],[[230,12,mode==='r'?0:8],[120,6,mode==='r'?0:6],[240,15,mode==='r'?0:20]]);
 const sign=mode==='rc'?-1:mode==='rl'?1:0;
 const Z=Math.hypot(R,X),I=U/Z,P=U**2*R/Z**2,Q=sign*U**2*X/Z**2,phi=sign*Math.atan2(X,R)*180/Math.PI;
 const vals={
 'resistencia':[R,'Ω','resistencia del circuito','Z=R en un circuito resistivo puro'],
 'impedancia':[Z,'Ω','módulo de la impedancia','|Z|=√(R²+X²)'],
 'intensidad':[I,'A','intensidad eficaz','I=U/|Z|'],
 'potencia-activa':[P,'W','potencia activa','P=I²·R'],
 'potencia-reactiva':[Q,'var','potencia reactiva con signo','Q=+I²X (inductiva) / −I²X (capacitiva)'],
 'desfase':[phi,'°','ángulo de la impedancia φ=arg(Z)','φ=atan2(X_neta,R) en grados']};
 const [answer,unit,task,formula]=vals[op];
 const modeText=mode==='r'?'R puro':mode==='rl'?'R–L inductivo':'R–C capacitivo';
 const origenBase=seed%4===0&&mode!=='r';
 const origenFisico=origenBase ? (mode==='rl'?2*Math.PI*50*.032:1/(2*Math.PI*50*318e-6)):null;
 const infoOrigen=origenBase?(mode==='rl'?'El original usa L=0,032 H (f=50 Hz, X_L≈10,053 Ω); esta variante emplea X_L=10 Ω redondeados como en la resolución impresa.':'El original usa C=318 µF (f=50 Hz, |X_C|≈10,0097 Ω); esta variante emplea |X_C|=10 Ω redondeados como en la resolución impresa.') : '';
 // Dos modelos diferenciados: el libro resuelve con X=10 Ω, el componente físico
 // especificado conduce a otra reactancia. Mostrar ambos SIN cambiar el resultado
 // histórico del ejercicio escolar ni atribuir al libro cifras que no figuran en él.
 const calculoFisico=origenFisico===null?'':(()=>{
  const z=Math.hypot(R,origenFisico),i=U/z,pa=U*U*R/(z*z),qa=sign*U*U*origenFisico/(z*z),angle=sign*Math.atan2(origenFisico,R)*180/Math.PI;
  return `COMPROBACIÓN FÍSICA SIN REDONDEO: con ${mode==='rl'?'L=0,032 H':'C=318 µF'} y f=50 Hz, |X|=${fmt(origenFisico)} Ω; |Z|=${fmt(z)} Ω; I=${fmt(i)} A; P=${fmt(pa)} W; Q=${fmt(qa)} var; φ=${fmt(angle)}°. Son resultados recalculados, no la solución numérica redondeada de la fuente.`;
 })();
 const prompt=`Ejercicio del circuito ${modeText}: tensión eficaz U=${U} V, frecuencia ${seed%4===0?'de referencia':'adoptada'} 50 Hz, resistencia R=${R} Ω${mode==='r'?'':`, reactancia ${mode==='rl'?'inductiva':'capacitiva'} de módulo X=${X} Ω`}. ${infoOrigen?`Hipótesis de redondeo: ${infoOrigen} `:''}Calcula ${task} (${unit}).`;
 const steps=[`Fasores ideales y valores eficaces. Impedancia Z=${R}${mode==='r'?'':`${sign>0?'+':'−'}j${X}`} Ω; módulo |Z|=${fmt(Z)} Ω.`,
  `I=U/|Z|=${fmt(I)} A; potencia P=I²R=${fmt(P)} W; Q=${fmt(Q)} var (positiva inductiva, negativa capacitiva).`,
  `Ángulo de impedancia φ=${fmt(phi)}°. La corriente ${mode==='rl'?'retrasa respecto a la tensión':mode==='rc'?'adelanta respecto a la tensión':'está en fase con la tensión'}.`,
  `${formula}: resultado ${fmt(answer)} ${unit}.`,...(infoOrigen?[infoOrigen,calculoFisico,`Al redondear la intensidad antes de obtener las potencias: con X=10 Ω, la potencia teórica es 2420 W; usar I=15,56 A redondeados conduce a 2421,14 W. Ninguno de los dos resultados sustituye a la cuenta sin redondeo del componente físico.`]:[])];
 const diagram={kind:'ac-f',mode,U,R,X};
 return pack(m,seed,{prompt,answer,steps,unit,diagram,model:'CA senoidal monofásica en régimen estacionario, elementos lineales ideales, valores eficaces y signo físico de Q.'});
}
