/** Diagramas didácticos originales para los tipos que no tenían figura.
 * No reconstruyen ilustraciones originales, no trazan resultados calculados y
 * no añaden parámetros al modelo numérico. */
import {esc} from './view.js';
const blue='#3b74c8',teal='#168f84',amber='#be8735';
const line=(x,y,a,b,color=blue,width=3,dash='')=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${color}" stroke-width="${width}" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
const text=(x,y,value,size=17,anchor='middle')=>`<text x="${x}" y="${y}" fill="currentColor" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
const rect=(x,y,w,h,caption)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${blue}" fill-opacity=".08" stroke="${blue}" stroke-width="2.5"/>${text(x+w/2,y+h/2+6,caption,20)}`;
const circle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${blue}" fill-opacity=".08" stroke="${blue}" stroke-width="2.5"/>`;
const caption='Esquema original de apoyo didáctico. No está a escala ni reproduce literalmente una figura del libro. Los valores y resultados se obtienen del enunciado y del cálculo, no del dibujo.';
const wrap=(body,label)=>`<figure class="exercise-figure conceptual-z"><svg class="exercise-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 310" role="img" aria-label="${esc(label)}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
const base=title=>text(380,35,title,19);

function digital(kind){
 if(/mux/i.test(kind)){
  const n=kind.includes('4')?4:2;
  let body=base(`Multiplexor ${n}:1 · símbolo funcional`)+rect(270,78,220,165,`MUX ${n}:1`);
  for(let i=0;i<n;i++){const y=103+i*(n===4?36:78);body+=line(120,y,270,y,teal)+text(105,y+5,`D${i}`,16,'end');}
  body+=line(490,158,630,158,amber)+text(637,163,'Y = ?',19,'start')+line(380,268,380,243,teal)+text(380,293,n===4?'S₁, S₀':'S',17);
  return wrap(body,'Bloque multiplexor con entradas y selectores. La salida queda por determinar.');
 }
 if(/bcd|segment/i.test(kind)){
  let body=base('BCD 8421 · decodificación de siete segmentos')+rect(65,102,190,115,'4 bits BCD')+rect(350,102,200,115,'DEC 7 SEG');
  body+=line(255,160,350,160,teal)+line(550,160,650,160,amber)+text(663,164,'a…g',18,'start');
  for(let i=0;i<4;i++)body+=text(92+i*42,249,['8','4','2','1'][i],15);
  return wrap(body,'Cuatro bits BCD con pesos 8421 conectados a un decodificador de siete segmentos.');
 }
 if(/rs|biestable/i.test(kind)){
  let body=base('Biestable RS · entradas y estado')+rect(270,95,220,125,'RS');
  body+=line(125,130,270,130,teal)+text(111,134,'S',20,'end')+line(125,190,270,190,teal)+text(111,195,'R',20,'end')+line(490,130,620,130,amber)+text(638,134,'Q',19,'start')+line(490,190,620,190,amber)+text(638,195,'Q̅',19,'start');
  return wrap(body,'Símbolo de un biestable RS. El estado, la polaridad y la condición prohibida dependen del enunciado.');
 }
 if(/sum|contador|crono|comp/i.test(kind)){
  let title=/contador|crono/.test(kind)?'Reloj y estado digital':/comp/.test(kind)?'Comparador de palabras binarias':'Operación binaria y acarreo';
  let body=base(title)+rect(267,89,220,144,/contador|crono/.test(kind)?'REGISTRO':/comp/.test(kind)?'COMPARA':'SUM / RESTA');
  body+=line(113,131,267,131,teal)+text(105,135,/contador|crono/.test(kind)?'CLK':'A',18,'end');
  body+=line(113,201,267,201,teal)+text(105,205,/contador|crono/.test(kind)?'D / Q₀':'B',18,'end');
  body+=line(487,162,634,162,amber)+text(645,166,'?',20,'start');
  return wrap(body,'Diagrama de bloques digital con entradas y salida no resuelta.');
 }
 return wrap(base('Electrónica digital · entradas y salida')+rect(250,105,260,115,'CIRCUITO')+line(110,162,250,162,teal)+line(510,162,640,162,amber)+text(658,168,'?',19,'start'),'Circuito digital con entradas y salida por calcular.');
}
function motor(kind){
 const long=/raiz13|e13|eta13|par13/.test(kind);
 let body=base('Motor de corriente continua · modelo equivalente');
 body+=line(58,126,150,126,teal)+rect(150,92,155,68,'Rₐ + Rₛ')+line(305,126,365,126)+rect(365,92,155,68,'E')+line(520,126,691,126,amber);
 body+=text(75,109,'U',18)+text(585,110,'Iₐ →',17);
 if(long){body+=line(305,126,305,211,teal)+rect(233,211,144,65,'Rᵈ')+line(377,243,540,243,teal)+text(480,269,'Rama de excitación',14);}
 else{body+=line(130,236,230,236,teal)+text(256,242,'P abs',15,'start')+line(325,236,435,236,amber)+text(471,242,'P eje',15,'start');}
 body+=text(380,298,'La polaridad, las pérdidas y la conexión dependen del caso.',14);
 return wrap(body,'Circuito equivalente conceptual de un motor de corriente continua con resistencia y fuerza contraelectromotriz.');
}
function generic(kind,block){
 let body='';let label='Esquema conceptual original del bloque.';
 if(block===1){body=base('Representación y álgebra digital')+rect(95,102,180,118,'ENTRADAS')+line(275,161,450,161,teal)+rect(450,102,200,118,'LÓGICA')+text(682,165,'?',19,'start');label='Bloques de entradas y función lógica con salida desconocida.';}
 if(block===3){body=base('Circuito de corriente continua · ley de Ohm y Kirchhoff')+rect(150,111,170,112,'FUENTE U')+line(320,168,432,168,teal)+rect(432,111,170,112,'RED R')+text(380,258,'Ramas y sentidos según el enunciado',15);label='Fuente de tensión conectada a una red resistiva con sentidos que fija cada problema.';}
 if(block===5){body=base('Interpolación entre dos valores tabulados')+line(115,248,660,248)+line(115,248,115,67)+line(180,195,580,105,teal,3)+line(380,248,380,150,amber,2,'5 5')+text(190,182,'(x₁, y₁)',15)+text(576,90,'(x₂, y₂)',15)+text(380,270,'x buscada',14);label='Ejes cartesianos con dos datos y una interpolación lineal de ejemplo, no a escala.';}
 if(block===6){body=base('Transformación isotérmica · TTT conceptual')+line(125,260,640,260)+line(125,260,125,63)+line(130,110,580,110,teal,2,'6 5')+line(350,110,350,260,amber,2,'5 5')+text(180,92,'T de mantenimiento',15)+text(380,287,'Tiempo (s), normalmente eje logarítmico',14);label='Ejes de temperatura y tiempo con línea de permanencia isotérmica cualitativa; no representa curvas del material.';}
 if(block===7){body=base('Transmisión mecánica · relación cinemática')+circle(255,160,56)+circle(413,160,85)+line(311,160,328,160,teal)+text(255,164,'1',22)+text(413,164,'2',22)+text(205,273,'n₁, D₁ o z₁',16)+text(455,273,'n₂, D₂ o z₂',16);label='Dos elementos rotativos esquemáticos con tamaños sin escala; la geometría real depende del problema.';}
 if(block===8){body=base('Presión, fluido y actuador')+rect(108,105,195,112,'P, V, T')+line(303,160,440,160,teal)+rect(440,105,200,112,'ACTUADOR')+text(535,255,'F y recorrido dependen del modelo',15);label='Bloques abstractos de alimentación fluida y actuador, sin conexiones reales de seguridad.';}
 if(block===9){body=base('Ensayo de tracción · tramo elástico ideal')+line(132,254,625,254)+line(132,254,132,62)+line(132,254,440,83,teal)+text(121,54,'σ',20)+text(635,265,'ε',20)+text(490,114,'Límite no fijado',15);label='Representación esquemática de la región lineal de tensión deformación, sin suponer valor de límite elástico.';}
 if(block===10){body=base('Instalación eléctrica · origen y carga')+rect(90,107,195,112,'RED U')+line(285,161,455,161,teal)+rect(455,107,220,112,'RECEPTOR')+text(380,259,'Pérdidas y protecciones requieren datos',15);label='Alimentación y receptor conectados conceptualmente; no es un plano reglamentario de instalación.';}
 if(block===11){body=base('Sistema de control realimentado')+rect(128,101,175,96,'COMPARA')+line(303,150,390,150,teal)+rect(390,101,170,96,'PLANTA')+line(560,150,672,150,amber)+line(630,150,630,244,amber)+line(630,244,206,244,amber)+line(206,244,206,197,amber)+text(680,137,'y',18,'start');label='Comparador, planta y lazo de realimentación genéricos con salida y.';}
 if(block===12){body=base('Primera ley · energía en un sistema')+rect(281,100,206,112,'SISTEMA')+line(120,155,281,155,teal)+text(107,159,'Q',18,'end')+line(487,155,647,155,amber)+text(659,159,'W',18,'start')+text(380,261,'Signos de calor y trabajo: fijar convención',16);label='Sistema termodinámico con calor y trabajo externos, sentidos orientativos.';}
 if(block===13){body=base('Corriente alterna · senoide cualitativa')+line(105,186,663,186)+line(105,255,105,72)+`<path d="${Array.from({length:101},(_,i)=>`${i?'L':'M'}${105+i*5.45} ${186-68*Math.sin(i/100*4*Math.PI)}`).join(' ')}" fill="none" stroke="${teal}" stroke-width="3"/>`+text(670,205,'t',18,'start')+text(94,71,'u(t)',17,'end');label='Onda sinusoidal didáctica sin escalas ni valores RMS identificados.';}
 return body?wrap(body,label):'';
}
export function renderConceptDiagramZ(ex){
 if(!ex||typeof ex.kind!=='string')return '';
 const kind=ex.kind, block=Number(ex.block)||0;
 if(block===2||/^libro-(mux|suma|sumador|bcd|segmentos|rs-)/.test(kind)||['bcd2','mux2','suma2','comp2','biestable2','contador2','crono2'].includes(kind))return digital(kind);
 if(block===4||kind.startsWith('libro-d-')||['motorcc4','arranque4','rendimiento4'].includes(kind))return motor(kind);
 const blockByName={bases:1,karnaugh:1,redes:1,ohm3:3,mallas3:3,diagrama5:5,estancia6:6,tratamientos6:6,engranajes:7,potencia:7,trenes:7,gas8:8,valvulas8:8,traccion9:9,dimension9:9,consumo10:10,caida10:10,lazo11:11,routh11:11,primera12:12,carnot12:12,onda13:13,asincrono13:13};
 return generic(kind,block||blockByName[kind]|| (kind==='libro-not'||kind==='libro-xnor'?1:0));
}
