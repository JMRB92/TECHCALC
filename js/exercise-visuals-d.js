/* Diagramas propios TECHCALC v1.15-D: puntos documentados, curvas orientativas.
   No se extraen porcentajes de la posición gráfica de fronteras aproximadas.
   El TTT procede EXCLUSIVAMENTE de las siete isotermas tabuladas en
   Problemas de Tecnología Industrial, Vol. I, problema 2, pp.172-173. */
import {SOURCE_TTT_172} from './repository-exercises-d.js';
const blue='#3c77d1',orange='#d39a43',teal='#15978e';
const fmt=v=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:4});
const valid=v=>typeof v==='number'&&Number.isFinite(v);
function wrap(body,caption,label,viewBox='0 0 760 395'){
 return `<figure class="exercise-figure reference-figure"><svg class="exercise-svg reference-svg" viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg><figcaption>${caption}</figcaption></figure>`;
}
const text=(x,y,t,extra='')=>`<text x="${x}" y="${y}" fill="currentColor" font-size="12" ${extra}>${t}</text>`;
const line=(x1,y1,x2,y2,stroke='currentColor',width=1.5,dash='')=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${stroke}" stroke-width="${width}" ${dash?`stroke-dasharray="${dash}"`:''} fill="none"/>`;
function feC(d){
 const C=d.c,T=d.temp??727;
 if(!valid(C)||!valid(T)||C<0||C>6.67||T<500||T>1600)return '';
 const left=74,right=710,top=55,bottom=328,
  x=c=>left+(c/6.67)*(right-left),y=t=>bottom-(t-500)/(1600-500)*(bottom-top);
 let body=`${text(32,26,'Fe–Fe₃C · equilibrio metaestable, lectura didáctica', 'font-size="17" font-weight="750"')}
  <rect x="${left}" y="${top}" width="${right-left}" height="${bottom-top}" fill="${blue}" fill-opacity=".04" stroke="currentColor" stroke-opacity=".2"/>`;
 for(const c of [0,.02,.77,2.11,4.30,6.67]){
  const xx=x(c);body+=line(xx,bottom,xx,bottom+5)+'\n'+text(xx,bottom+20,String(c).replace('.',','),'text-anchor="middle" font-size="11"');
 }
 for(const t of [600,727,900,1148,1493]){
  const yy=y(t);body+=line(left,yy,right,yy,'currentColor',1,'3 6')+text(left-9,yy+4,String(t),'text-anchor="end" font-size="11"');
 }
 body+=text(400,378,'Composición (% de carbono en masa)','text-anchor="middle"')+
  `<text x="17" y="200" transform="rotate(-90 17 200)" fill="currentColor" font-size="12" text-anchor="middle">Temperatura (°C)</text>`;
 // Isotermas invariantes: valores explícitos de los ejemplos del libro.
 body+=line(x(.02),y(727),x(6.67),y(727),orange,2.7)+
  line(x(2.11),y(1148),x(6.67),y(1148),teal,2.7)+
  // Fronteras orientativas A3 / Acm y líquidus; NO son una digitalización de curva del libro.
  `<path d="M${x(0)} ${y(912)} Q${x(.24)} ${y(870)} ${x(.77)} ${y(727)}" stroke="${blue}" stroke-width="2" stroke-dasharray="5 5" fill="none"/>
   <path d="M${x(.77)} ${y(727)} Q${x(1.15)} ${y(900)} ${x(2.11)} ${y(1148)}" stroke="${blue}" stroke-width="2" stroke-dasharray="5 5" fill="none"/>
   <path d="M${x(0)} ${y(1538)} Q${x(2.1)} ${y(1400)} ${x(4.3)} ${y(1148)} Q${x(5.3)} ${y(1170)} ${x(6.67)} ${y(1227)}" stroke="${blue}" stroke-width="2" stroke-dasharray="6 5" fill="none"/>`;
 body+=text(x(.77)+8,y(727)-8,'727 °C · eutectoide','font-size="11"')+
       text(x(4.3)-7,y(1148)-11,'1148 °C · eutéctico','text-anchor="end" font-size="11"')+
       text(x(.33),y(1055),'γ (austenita)','font-size="11"')+
       text(x(1.75),y(795),'γ + Fe₃C','font-size="11"')+
       text(x(2.3),y(650),'α + Fe₃C','font-size="12"')+
       text(x(4.45),y(1390),'Líquido / líquido + sólido','font-size="11"')+
       `<path d="M${x(C)} ${top} V${bottom}" stroke="${orange}" stroke-width="2" stroke-dasharray="4 5"/>
        <circle cx="${x(C)}" cy="${y(T)}" r="7" fill="${teal}" stroke="white" stroke-width="2"/>`+
       text(Math.max(left+42,Math.min(right-45,x(C))),top-8,`C₀ = ${fmt(C)} % C`,'text-anchor="middle" font-size="12" font-weight="700"');
 return wrap(body,'Diagrama Fe–Fe₃C ORIGINAL de TECHCALC: puntos del libro (0,77 % y 727 °C; 2,11 %, 4,30 % y ~1148 °C). Las curvas discontinuas son ORIENTATIVAS y no permiten obtener datos nuevos por lectura. El punto marca los datos de este ejercicio.',
 `Esquema hierro-carbono: contenido de ${fmt(C)} % de carbono y temperatura de referencia ${fmt(T)} grados. Eutectoide a 727 grados; eutéctico a unos 1148 grados. Los límites discontinuos son aproximados.`);
}
function ttt(d){
 const T=d.temperature,t=d.time;
 if(!valid(T)||T<290||T>750||(t!==undefined&&(!valid(t)||t<=0||t>1e6)))return '';
 const left=78,right=712,top=55,bottom=322;
 const x=v=>left+(Math.log10(v)+1)/6*(right-left);
 const y=v=>bottom-(v-250)/530*(bottom-top);
 let body=text(31,26,'TTT del problema 2 · inicio y fin tabulados','font-size="17" font-weight="750"')+
  `<rect x="${left}" y="${top}" width="${right-left}" height="${bottom-top}" fill="${blue}" fill-opacity=".035" stroke="currentColor" stroke-opacity=".2"/>`;
 for(let k=-1;k<=5;k++){
  const xx=x(10**k);body+=line(xx,top,xx,bottom,'currentColor',.8,'3 5')+text(xx,bottom+21,k<0?'0,1':String(10**k),'text-anchor="middle" font-size="11"');
 }
 for(const temp of [300,400,500,600,700]){const yy=y(temp);body+=line(left,yy,right,yy,'currentColor',.8,'3 5')+text(left-9,yy+4,String(temp),'text-anchor="end" font-size="11"');}
 for(const [col,idx,name] of [[blue,1,'Inicio'],[teal,2,'Fin']]){
  const points=SOURCE_TTT_172.map(r=>[x(r[idx]),y(r[0])]);
  body+=`<polyline points="${points.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`+
    points.map(([px,py])=>`<circle cx="${px}" cy="${py}" r="4" stroke="white" stroke-width="1" fill="${col}"/>`).join('');
  body+=`<rect x="${idx===1?492:594}" y="${idx===1?43:43}" width="12" height="8" fill="${col}"/>`+text(idx===1?511:613,51,name,'font-size="12"');
 }
 const yy=y(T);
 body+=line(left,yy,right,yy,orange,2,'5 4')+text(right-8,yy-7,`T = ${fmt(T)} °C`,'text-anchor="end" font-size="12" font-weight="700"');
 if(t!==undefined){const xx=x(t);body+=line(xx,top,xx,bottom,orange,1.8,'5 4')+
   `<circle cx="${xx}" cy="${yy}" r="6" fill="${orange}" stroke="white" stroke-width="2"/>`+
   text(Math.max(left+52,Math.min(right-52,xx)),top+20,`t = ${fmt(t)} s`,'text-anchor="middle" font-size="12"');}
 body+=text(390,375,'Tiempo (s), escala logarítmica','text-anchor="middle"');
 return wrap(body,'Diagrama TTT trazado con los siete pares de tiempos originales del problema 2, Vol. I, pp. 172–173. Las líneas conectan SOLO los puntos tabulados; no proporcionan porcentajes transformados ni equivalen a un diagrama CCT.',
 `TTT con siete isotermas de 300 a 700 grados; dos curvas de inicio y final. Isoterma elegida ${fmt(T)} grados${t===undefined?'':`, permanencia ${fmt(t)} segundos`}. No se revelan porcentajes.`);
}
function binary(d){
 const {composition,line:which,points}=d;
 if(!valid(composition)||composition<=0||composition>=100||!['liq','sol'].includes(which)||!Array.isArray(points)||points.length!==6)return '';
 const L=74,R=708,T=44,B=300,x=c=>L+(c/100)*(R-L),y=t=>B-(t-800)/440*(B-T);
 let body=text(31,25,'Líquidus y sólidus · tabla original problema 4','font-size="16" font-weight="750"')+
  `<rect x="${L}" y="${T}" width="${R-L}" height="${B-T}" fill="${blue}" fill-opacity=".04" stroke="currentColor" stroke-opacity=".2"/>`;
 for(const c of [0,20,40,60,80,100])body+=text(x(c),B+20,String(c),'text-anchor="middle"');
 for(const t of [800,900,1000,1100,1200])body+=line(L,y(t),R,y(t),'currentColor',.7,'4 5')+text(L-10,y(t)+4,String(t),'text-anchor="end"');
 for(const [col,idx,name] of [[blue,1,'Líquidus'],[teal,2,'Sólidus']]){
  body+=`<polyline points="${points.map(row=>[x(row[0]),y(row[idx])].join(',')).join(' ')}" stroke="${col}" stroke-width="3" fill="none"/>`+
   points.map(row=>`<circle cx="${x(row[0])}" cy="${y(row[idx])}" r="4" fill="${col}"/>`).join('');
 }
 body+=line(x(composition),T,x(composition),B,orange,2,'4 4')+
 text(x(composition),T-7,`C = ${fmt(composition)} % A`,'text-anchor="middle" font-weight="700"')+
 text(390,363,'Composición (% A)','text-anchor="middle"')+
 text(R-10,T+17,'Azul: líquidus · Verde: sólidus','text-anchor="end" font-size="11"');
 return wrap(body,'Curvas líquidus y sólidus dibujadas a partir de los seis pares de valores tabulados en el problema 4, Volumen I, p. 127. La composición seleccionada aparece marcada, pero no se muestra la temperatura buscada.',
 `Gráfica binaria de seis composiciones y temperaturas líquidus y sólidus tabuladas. Composición consultada ${fmt(composition)} por ciento A.`,'0 0 760 380');
}
export function renderReferenceIllustration(d){if(!d)return '';
 if(d.kind==='fe-c-full')return feC(d);
 if(d.kind==='ttt-reference')return ttt(d);
 if(d.kind==='binary-reference')return binary(d);
 return '';
}
export const renderIronCarbonReference=(c,temp=727)=>feC({kind:'fe-c-full',c,temp});
export const renderTTTReference=(T,time)=>ttt({kind:'ttt-reference',temperature:T,time});
