/* Incremento F: SVG propios para ejercicios documentados. No son esquemas de ejecución.
   Solo usan valores numéricos/estados procedentes del generador controlado. */
const blue='#3979cc',teal='#158b81',amber='#d09a42';
const fmt=v=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:4});
const finite=(...vs)=>vs.every(v=>Number.isFinite(v));
function wrap(body,caption,label,box='0 0 760 340'){
 return `<figure class="exercise-figure reference-figure"><svg class="exercise-svg reference-svg" xmlns="http://www.w3.org/2000/svg" viewBox="${box}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
}
const tx=(x,y,s,size=15,anchor='start')=>`<text x="${x}" y="${y}" fill="currentColor" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
const line=(x1,y1,x2,y2,stroke='currentColor',width=3,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
function installation(d){
 // Cinco topologías contrastadas con el volumen II, hojas 59-61, pp.117-121.
 // No reproducir su esquema de ejecución, tensiones ni cableado de obra.
 if(!Number.isInteger(d.state)||![0,1].includes(d.state)||![d.a,d.b,d.c].every(v=>[0,1].includes(v)))return '';
 const key=String(d.key),two=['dos-mandos','dos-estado'].includes(key),three=['tres-mandos','tres-cruce'].includes(key),
  bipolar=key.startsWith('bipolar'),hasOutlet=key.startsWith('toma-');
 const group=three?'Conmutación desde tres puntos':two?'Conmutación desde dos puntos':hasOutlet?'Luz y toma de corriente independientes':bipolar?'Interruptor bipolar':'Interruptor unipolar';
 const label=(x,y,n)=>tx(x,y,n,14);
 const switchBox=(x,y,name,detail)=>`<rect x="${x}" y="${y}" width="123" height="88" rx="8" fill="${blue}" fill-opacity=".08" stroke="${blue}" stroke-width="2.5"/>${tx(x+61,y+34,name,16,'middle')}${tx(x+61,y+58,detail,12,'middle')}`;
 const lamps=`<circle cx="665" cy="159" r="24" stroke="${amber}" stroke-width="3" fill="none"/>${line(648,142,682,176,amber,2)}${line(682,142,648,176,amber,2)}${tx(610,219,'E (lámpara)',13)}`;
 const header=`${tx(24,28,group,20)}${tx(24,53,'Topología funcional: no es un plano eléctrico ejecutable',13)}`;
 let body=header;
 let explanation='';
 if(bipolar){
  body+=`${label(30,111,'L1')}${label(30,250,'L2')}${line(58,108,205,108)}${line(58,247,205,247)}
   ${switchBox(205,80,'S','dos polos unidos')}${switchBox(205,217,'S','acción simultánea')}
   ${line(328,108,665,108)}${line(328,247,665,247)}${line(665,108,665,135)}${line(665,183,665,247)}${lamps}
   ${line(242,168,242,217,blue,2,'5 4')}${tx(258,189,'vínculo mecánico',12)}`;
  explanation='Dos polos vinculados que se abren simultáneamente. El problema histórico muestra L1 y L2, no un interruptor unipolar sobre el neutro.';
 }else if(two||three){
  // S1/S3 son conmutadores de dos vías: dos viajeros, NO interruptores sencillos en serie.
  const left=three?105:165,right=three?465:455;
  body+=`${label(30,160,'L')}${line(53,157,left,157)}${switchBox(left,113,'S1','conmutador')}`;
  if(three){
   body+=`${switchBox(285,113,'S2','de cruce')}${switchBox(right,113,'S3','conmutador')}`;
   for(const y of [136,184]){
    body+=`${line(left+123,y,285,y,teal,3)}${line(408,y,right,y,teal,3)}`;
   }
   body+=`${line(302,146,393,174,amber,2,'6 5')}${line(302,174,393,146,amber,2,'6 5')}`;
  }else{
   body+=`${switchBox(right,113,'S2','conmutador')}`;
   for(const y of [136,184])body+=`${line(left+123,y,right,y,teal,3)}`;
  }
  body+=`${line(right+123,157,641,157)}${lamps}
   ${line(665,183,665,254)}${line(665,254,45,254)}${label(28,255,'N')}
   ${tx(330,102,'Dos viajeros',13,'middle')}`;
  explanation=three?'Dos conmutadores extremos y un conmutador de cruce central intercambian viajeros; se distingue el cruce de una conexión en serie.':'Dos conmutadores extremos están unidos por dos viajeros; no equivalen a dos interruptores simples conectados en serie.';
 }else{
  body+=`${label(30,158,'L')}${line(55,155,192,155)}${switchBox(192,111,'S','un polo')}${line(315,155,641,155)}${lamps}
   ${line(665,183,665,255)}${line(665,255,45,255)}${label(28,256,'N')}`;
  explanation='El interruptor unipolar interrumpe la fase, mientras el neutro actúa como retorno independiente.';
  if(hasOutlet){
   // Rama de tomas independiente del mando, protegida según contexto histórico.
   body+=`${tx(25,293,'L toma',13)}${line(95,290,327,290,teal,2.5)}
    <rect x="327" y="266" width="145" height="48" rx="8" stroke="${teal}" stroke-width="2.5" fill="${teal}" fill-opacity=".10"/>
    ${tx(399,295,'X · rama separada',13,'middle')}${line(472,290,620,290,teal,2.5)}${tx(625,294,'N toma',13)}`;
   explanation='La toma X pertenece a una rama independiente del interruptor S; la puesta a tierra debe considerarse aunque no se dibuje en la figura histórica.';
  }
 }
 body+=`${tx(23,328,'Sin posiciones de contacto: el esquema no revela la respuesta del ejercicio.',12)}`;
 return wrap(body,`Comparación conceptual con los problemas 1–5 del volumen II (pp.117–121). ${explanation} Las tensiones y listados de materiales históricos no son instrucciones normativas de montaje.`,
  `${group}. ${explanation} Diagrama sin estados seleccionados ni respuesta.`, '0 0 760 342');
}

function control(d){
 if(d.mode==='routh'){
  if(!finite(d.a,d.b,d.c,d.e,d.theta))return '';
  const body=`${tx(22,28,'Control realimentado — problema 10',20)}
 ${line(50,157,120,157)}<circle cx="143" cy="157" r="23" fill="none" stroke="currentColor" stroke-width="3"/>
 ${tx(132,151,'+',15)}${tx(131,171,'−',17)}${line(166,157,236,157)}
 <rect x="236" y="105" width="325" height="102" rx="8" stroke="${blue}" stroke-width="2.5" fill="${blue}" fill-opacity=".09"/>
 ${tx(399,135,'G(s): bloque de transferencia',17,'middle')}
 ${tx(399,161,'Numerador y denominador del libro',14,'middle')}
 ${tx(399,185,'Entrada de parámetro k',14,'middle')}
 ${line(561,157,690,157)}${tx(680,140,'S',17)}
 ${line(649,157,649,272)}${line(649,272,143,272)}${line(143,272,143,180)}
 <rect x="320" y="249" width="127" height="46" rx="6" fill="${teal}" fill-opacity=".1" stroke="${teal}" stroke-width="2"/>
 ${tx(383,279,'H(s) = 1',15,'middle')}${tx(22,325,'Lazo unitario negativo; determinar condición estricta de estabilidad.',12)}`;
  return wrap(body,'Esquema conceptual del lazo negativo del problema 10, p.137. No muestra los extremos del intervalo ni la respuesta del ejercicio.','Lazo de control con sumador positivo/negativo, planta G de tercer orden y retorno H igual a uno.');
 }
 if(d.mode==='blocks'){
  if(!finite(d.g1,d.g2,d.g3,d.h))return '';
  const block=(x,y,n,val)=>`<rect x="${x}" y="${y}" width="115" height="54" rx="6" fill="${blue}" fill-opacity=".09" stroke="${blue}" stroke-width="2"/>${tx(x+57,y+33,`${n}=${fmt(val)}`,14,'middle')}`;
  const body=`${tx(20,27,'Reducción de bloques — problema 12 (ganancias adaptadas)',18)}
 ${line(42,185,110,185)}<circle cx="135" cy="185" r="24" stroke="currentColor" stroke-width="2.5" fill="none"/>${tx(127,177,'+',14)}${tx(124,198,'−',14)}
 ${line(159,185,199,185)}${line(199,99,199,218)}${line(199,99,250,99)}${block(250,72,'G₃',d.g3)}
 ${line(365,99,570,99)}${line(199,218,250,218)}${block(250,191,'G₁',d.g1)}
 ${line(365,218,392,218)}${block(392,191,'G₂',d.g2)}
 ${line(507,218,570,218)}<circle cx="598" cy="158" r="22" fill="none" stroke="currentColor" stroke-width="2.5"/>
 ${line(570,99,598,136)}${line(570,218,598,180)}${tx(586,149,'+',12)}${tx(585,171,'+',12)}
 ${line(620,158,720,158)}${line(680,158,680,298)}${line(680,298,468,298)}${line(330,298,135,298)}${line(135,298,135,209)}
 <rect x="330" y="277" width="138" height="42" rx="7" fill="${teal}" fill-opacity=".10" stroke="${teal}" stroke-width="2"/>${tx(399,303,`H₁=${fmt(d.h)}`,14,'middle')}`;
  return wrap(body,'Esquema algebraico de la topología original G₁G₂+G₃ y retorno H₁. Los valores numéricos son adaptaciones explícitas; no representan una planta física identificada.','Dos caminos directos en paralelo: G1 seguido de G2 y G3; salida sumada, con realimentación negativa H1.');
 }
 return '';
}
function thermal(d){
 if(d.mode==='prony'){
  if(!finite(d.mass,d.lever,d.rpm,d.pressure))return '';
  return wrap(`${tx(24,29,'Freno de Prony y motor 2T — problema 19',20)}
 <rect x="322" y="100" width="188" height="145" rx="12" stroke="${blue}" stroke-width="3" fill="${blue}" fill-opacity=".08"/>
 <circle cx="416" cy="169" r="39" stroke="${blue}" stroke-width="3" fill="none"/>
 ${line(175,117,415,117,amber,5)}${line(175,117,175,211,amber,4)}
 <rect x="147" y="211" width="56" height="54" rx="6" stroke="${amber}" stroke-width="3" fill="${amber}" fill-opacity=".12"/>
 ${tx(175,286,`${fmt(d.mass)} kg`,14,'middle')}${tx(267,100,`l=${fmt(d.lever)} m`,15,'middle')}${tx(416,279,'Eje',14,'middle')}
 ${tx(555,132,`n=${fmt(d.rpm)} rpm`,15)}${tx(555,160,`pₘ=${fmt(d.pressure)} kgf/cm²`,14)}
 ${tx(29,319,'Esquema de medida del par; geometría del motor y brazo no a escala.',12)}
 ${tx(30,357,'Ciclo 2T (esquema de fases): compresión → combustión/expansión → escape/barrido',13)}`, 
 'El freno idealiza el equilibrio entre el momento de la carga y el momento motor. La relación presión-cilindrada exige indicar explícitamente el motor monocilíndrico de dos tiempos. No se representa el resultado.',
 'Freno de Prony con masa suspendida a un brazo de palanca, eje de motor y velocidad de giro.','0 0 760 380');
 }
 if(d.mode==='heatpump'){
  if(!finite(d.Qf,d.W,d.loss))return '';
  return wrap(`${tx(20,30,'Esquema energético — frío, trabajo y calor',19)}
 <rect x="252" y="86" width="244" height="147" rx="13" stroke="${blue}" stroke-width="3" fill="${blue}" fill-opacity=".08"/>
 ${tx(374,135,'Ciclo frigorífico',18,'middle')}${tx(374,161,'/ bomba de calor',18,'middle')}
 ${line(80,158,252,158,teal,4)}${tx(90,140,`Qf=${fmt(d.Qf)} W`,15)}
 ${line(496,158,678,158,amber,4)}${tx(533,140,'Calor hacia foco',15)}
 ${line(374,275,374,235,blue,4)}${tx(393,265,`W=${fmt(d.W)} W`,15)}
 ${line(477,234,548,291,amber,3,'6 5')}${tx(552,295,`Pérdidas=${fmt(d.loss)} W`,13)}
 ${tx(380,325,'Balance Qf + W = Qc + Pérdidas',14,'middle')}
 ${tx(375,374,'Ejemplo de ciclo frigorífico por compresión de vapor (conceptual):',14,'middle')}
 ${tx(375,402,'Evaporación → Compresión → Condensación → Expansión → Evaporación',13,'middle')}`,
 'Diagrama de flujos para el balance del problema 4. La energía de salida Qc se deja sin cuantificar gráficamente; las magnitudes numéricas son una adaptación declarada. No equivale a un ciclo termodinámico reversible de Carnot.',
 'Frigorífico o bomba de calor con aporte Qf desde el foco frío y trabajo W, salida al foco caliente y pérdidas.','0 0 760 425');
 }
 return '';
}
function ac(d){
 if(!['r','rl','rc'].includes(d.mode)||!finite(d.U,d.R,d.X)||d.R<=0||d.U<=0||d.X<0)return '';
 const react=d.mode==='rl'?'L':d.mode==='rc'?'C':'';
 const element=(x,label)=>`<rect x="${x}" y="91" width="125" height="51" rx="7" stroke="${blue}" stroke-width="2.3" fill="${blue}" fill-opacity=".1"/>${tx(x+62,122,label,16,'middle')}`;
 const body=`${tx(20,26,'Corriente alterna monofásica — valores eficaces',19)}
 ${line(82,116,172,116)}${element(172,`R=${fmt(d.R)} Ω`)}
 ${react?`${line(297,116,325,116)}${element(325,`${react}: X=${fmt(d.X)} Ω`)}${line(450,116,652,116)}`:line(297,116,652,116)}
 ${line(82,116,82,133)}${line(82,197,82,215)}${line(652,116,652,215)}${line(82,215,652,215)}
 <circle cx="82" cy="165" r="32" stroke="${amber}" stroke-width="3" fill="none"/>
 ${tx(82,171,'~',26,'middle')}${tx(112,172,`U=${fmt(d.U)} V`,14)}
 ${tx(24,256,d.mode==='r'?'Red resistiva: corriente y tensión en fase.':d.mode==='rl'?'Red R–L: la corriente se retrasa.':'Red R–C: la corriente se adelanta.',14)}
 ${tx(24,287,'Triángulo de impedancias: eje horizontal R; eje vertical X.',13)}
 ${line(440,301,554,301,blue,3)}${react?`${line(554,301,554,d.mode==='rc'?333:269,amber,3)}${line(440,301,554,d.mode==='rc'?333:269,teal,2)}`:''}
 ${tx(490,320,'R',13)}${tx(567,d.mode==='rc'?329:269,react==='L'?'+X':react==='C'?'−X':'X=0',13)}`;
 const shift=d.mode==='rl'?-Math.PI/5:d.mode==='rc'?Math.PI/5:0;
 const wave=(phase,y,stroke)=>`<path d="${Array.from({length:101},(_,i)=>`${i?'L':'M'}${65+i*6.2} ${y-Math.sin(i/100*4*Math.PI+phase)*23}`).join(' ')}" fill="none" stroke="${stroke}" stroke-width="2.7"/>`;
 const waveBody=`${line(65,433,700,433,'currentColor',1)}${tx(25,397,'Ondas senoidales (desfase cualitativo, NO a escala)',14)}${wave(0,445,blue)}${wave(shift,445,amber)}${tx(600,485,'U(t) · I(t)',13)}`;
 return wrap(body+waveBody,'Esquema eléctrico y fasorial conceptual, con fuentes RMS y reactancias en ohmios. No reproduce las potencias, corriente o módulo de impedancia solicitados. El signo de Q corresponde a la convención pasiva: inductiva positiva, capacitiva negativa.','Circuito monofásico de CA con fuente senoidal, resistencia y reactancia inductiva o capacitiva; triángulo de impedancia conceptual.','0 0 760 515');
}
export function renderRepositoryFIllustration(diagram){
 if(!diagram||typeof diagram.kind!=='string')return '';
 switch(diagram.kind){
  case 'installation-f':return installation(diagram);
  case 'control-f':return control(diagram);
  case 'thermal-f':return thermal(diagram);
  case 'ac-f':return ac(diagram);
  default:return '';
 }
}
