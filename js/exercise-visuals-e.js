/* Incremento E. SVG didácticos y accesibles: NO se calcula una respuesta leyendo
   longitudes del dibujo; las dimensiones de mecanismos no están a escala.
   Solo se interpolan datos cuando el problema declara explícitamente un modelo. */
const blue='#3979cc',teal='#0b9585',orange='#d39a43',txt='currentColor';
const fmt=v=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:4});
const valid=(...v)=>v.every(n=>typeof n==='number'&&Number.isFinite(n));
function wrap(body,caption,label,viewBox='0 0 760 340'){
 return `<figure class="exercise-figure reference-figure"><svg class="exercise-svg reference-svg" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
}
const text=(x,y,s,size=14,anchor='start')=>`<text x="${x}" y="${y}" fill="${txt}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
function belt(d){
 if(!valid(d.d1,d.d2,d.n1,d.eta)||Math.min(d.d1,d.d2,d.n1,d.eta)<=0||d.eta>1)return '';
 const title=text(22,28,'Transmisión por correa abierta — sin deslizamiento',19);
 const body=`${title}
 <path d="M145 76 L570 43 M145 184 L570 217" stroke="${orange}" stroke-width="4" stroke-linecap="round"/>
 <circle cx="145" cy="130" r="55" stroke="${blue}" stroke-width="4" fill="${blue}" fill-opacity=".08"/>
 <circle cx="570" cy="130" r="90" stroke="${blue}" stroke-width="4" fill="${blue}" fill-opacity=".08"/>
 <circle cx="145" cy="130" r="5" fill="${teal}"/><circle cx="570" cy="130" r="5" fill="${teal}"/>
 ${text(145,137,'Motriz',15,'middle')}${text(570,137,'Conducida',15,'middle')}
 ${text(145,213,d.unknown==='d1'?'Nuevo D₁ = ?':`D₁ = ${fmt(d.d1)} cm`,14,'middle')}${text(145,234,`n₁ = ${fmt(d.n1)} rpm`,14,'middle')}
 ${text(570,242,d.unknown==='d2'?'Nuevo D₂ = ?':`D₂ = ${fmt(d.d2)} cm`,14,'middle')}${text(570,265,d.unknown==='d1'?'Velocidad deseada':d.unknown==='d2'?'Par deseado':'n₂ = ?',14,'middle')}
 ${text(370,292,`Rendimiento global η = ${fmt(d.eta*100)} %`,14,'middle')}
 ${text(375,323,'Esquema didáctico: diámetros y tramos de correa no están a escala.',12,'middle')}`;
 return wrap(body,'El dibujo identifica las poleas y los datos del sistema; no muestra la velocidad, el par ni la potencia buscados. La correa se considera ideal en velocidad y η afecta al par y la potencia.','Polea motriz y polea conducida unidas por correa abierta, con diámetros, entrada en rpm y rendimiento; esquema no a escala.');
}
function planetary(d){
 if(!valid(d.ring,d.sun,d.sat,d.drive)||![d.ring,d.sun,d.sat].every(n=>Number.isInteger(n)&&n>0))return '';
 const body=`${text(22,27,'Tren epicicloidal — solar inmóvil',19)}
 <circle cx="280" cy="162" r="119" stroke="${blue}" stroke-width="5" fill="${blue}" fill-opacity=".04"/>
 <circle cx="280" cy="162" r="45" stroke="${teal}" stroke-width="4" fill="${teal}" fill-opacity=".08"/>
 <path d="M280 162 L356 110 M280 162 L204 110 M280 162 L280 245" stroke="${orange}" stroke-width="5"/>
 <circle cx="356" cy="110" r="25" stroke="${orange}" stroke-width="3" fill="none"/>
 <circle cx="204" cy="110" r="25" stroke="${orange}" stroke-width="3" fill="none"/>
 <circle cx="280" cy="245" r="25" stroke="${orange}" stroke-width="3" fill="none"/>
 <circle cx="280" cy="162" r="6" fill="${teal}"/>
 ${text(430,83,`Corona: ${d.ring} dientes`,15)}${text(430,111,`Solar fijo: ${d.sun} dientes`,15)}
 ${text(430,139,`Cada satélite: ${d.sat} dientes`,15)}${text(430,171,`Eje alimentado: ${fmt(d.drive)} rpm`,15)}
 ${text(430,208,'Aplicar la ecuación de Willis',14)}${text(430,231,'con n_solar = 0.',14)}
 ${text(380,310,d.geometryStandard?'Geometría coaxial de dientes compatible.':'ATENCIÓN: dientes incompatibles con montaje coaxial estándar.',13,'middle')}`;
 return wrap(body,'Diagrama topológico de Willis, NO una geometría de engrane ni un plano de fabricación. Para los datos originales de 42/21/12 dientes, la relación cinemática se calcula matemáticamente, pero no es un conjunto coaxial estándar ensamblable.','Esquema de tren planetario: corona exterior, solar central y tres satélites en porta-satélites; no representa dientes a escala.');
}
function cylinder(d){
 if(!valid(d.diam,d.rod,d.stroke,d.pressure,d.cycles,d.spring)||d.diam<=0||d.rod<0||d.rod>=d.diam||d.stroke<=0||d.pressure<=0||d.cycles<=0)return '';
 const double=Boolean(d.double);
 let body=`${text(23,28,`Cilindro neumático de ${double?'doble':'simple'} efecto`,19)}
 <rect x="95" y="72" width="455" height="157" rx="8" fill="${blue}" fill-opacity=".06" stroke="${blue}" stroke-width="4"/>
 <rect x="289" y="78" width="23" height="145" fill="${teal}" fill-opacity=".45" stroke="${teal}" stroke-width="2"/>
 <rect x="312" y="140" width="315" height="22" fill="${orange}" fill-opacity=".45" stroke="${orange}" stroke-width="3"/>
 <path d="M179 229 V262 M469 229 V262 M179 262 H469" stroke="currentColor" stroke-width="2" fill="none"/>
 ${text(321,282,`Carrera = ${fmt(d.stroke)} mm`,14,'middle')}
 ${text(96,61,`D = ${fmt(d.diam)} mm`,14)}${text(421,128,double?`d = ${fmt(d.rod)} mm`:'Vástago',14)}
 ${text(96,307,`p_man = ${fmt(d.pressure)} bar; ${fmt(d.cycles)} ciclos/min`,14)}`;
 if(double){body+=`<path d="M135 230 V248 M508 230 V248" stroke="${blue}" stroke-width="4"/>${text(110,323,'Avance y retroceso: superficies efectivas diferentes.',12)}`;}
 else{body+=`<path d="M118 160 l16 -35 16 70 16 -70 16 70 16 -35" fill="none" stroke="${orange}" stroke-width="3"/>${text(364,58,`Muelle = ${fmt(d.spring)} N`,14)}`;}
 return wrap(body,`Modelo de ${double?'doble':'simple'} efecto con presión manométrica; para el consumo referido a aire atmosférico debe convertirse a presión ABSOLUTA. La imagen indica superficies y geometría, sin mostrar fuerzas ni caudales calculados.`,`Sección longitudinal conceptual de cilindro ${double?'doble':'simple'} efecto, émbolo, vástago, carrera y presión; no está a escala.`,'0 0 760 345');
}
function tensile(d){
 if(!valid(d.diam,d.L,d.force,d.prop,d.stress)||Math.min(d.diam,d.L,d.force,d.prop)<=0)return '';
 return wrap(`${text(22,29,'Probeta cilíndrica bajo tracción uniaxial',19)}
 <rect x="165" y="96" width="400" height="86" rx="8" fill="${blue}" fill-opacity=".1" stroke="${blue}" stroke-width="3"/>
 <path d="M165 139 H70 M70 139 l25 -15 M70 139 l25 15 M565 139 H665 M665 139 l-25 -15 M665 139 l-25 15" fill="none" stroke="${orange}" stroke-width="5"/>
 ${text(73,116,'F',19)}${text(653,116,'F',19)}${text(365,143,`L₀ = ${fmt(d.L)} mm`,17,'middle')}
 <path d="M166 201 H565 M166 194 V208 M565 194 V208" fill="none" stroke="currentColor" stroke-width="2"/>
 ${text(363,224,`Diámetro inicial = ${fmt(d.diam)} mm`,14,'middle')}
 ${text(365,260,`Carga aplicada = ${fmt(d.force)} N`,15,'middle')}
 ${text(365,292,'Usar ley de Hooke solo dentro del tramo proporcional.',13,'middle')}`,
 'Esquema de probeta antes de deformarse, con carga y dimensiones originales. Los cambios de sección, tensión y longitud deben calcularse; no se representan a escala.',
 'Barra cilíndrica horizontal traccionada por fuerzas opuestas, con longitud y diámetro originales.');
}
function curve(d){
 if(!valid(d.epsQ,d.sigQ,d.maxSigma,d.convYield,d.d0)||d.epsQ<=0||d.sigQ<=0||d.maxSigma<=d.sigQ)return '';
 const L=100,R=680,T=52,B=275,epsmax=d.epsQ*1.65, sigmax=d.maxSigma*1.12;
 const x=e=>L+e/epsmax*(R-L),y=s=>B-s/sigmax*(B-T);
 const qx=x(d.epsQ),qy=y(d.sigQ);
 const body=`${text(22,28,'Ensayo de tracción — datos experimentales conocidos',18)}
 <path d="M${L} ${T} V${B} H${R}" fill="none" stroke="currentColor" stroke-width="2"/>
 ${[0,50,100,150].map(s=>`<path d="M${L} ${y(s)} H${R}" stroke="currentColor" opacity=".15" stroke-dasharray="3 6"/>${text(L-12,y(s)+5,String(s),12,'end')}`).join('')}
 ${[0,.005,.01,.015].filter(v=>v<=epsmax).map(e=>`<path d="M${x(e)} ${B} V${B+6}" stroke="currentColor" stroke-width="1.5"/><text x="${x(e)}" y="${B+22}" font-size="12" text-anchor="middle" fill="currentColor">${fmt(e)}</text>`).join('')}
 <path d="M${L} ${B} L${qx} ${qy}" stroke="${blue}" stroke-width="4" fill="none"/>
 <circle cx="${qx}" cy="${qy}" r="7" fill="${teal}" stroke="white" stroke-width="2"/>
 ${text(qx+12,qy-12,`Q (ε=${fmt(d.epsQ)}; σ=${fmt(d.sigQ)} MPa)`,13)}
 ${text(390,337,'ε (deformación unitaria)',14,'middle')}${text(24,70,'σ (MPa)',13)}
 ${text(440,102,'Después de Q no se inventa',13)}${text(440,122,'una curva plástica sin datos.',13)}`;
 return wrap(body,'Gráfico original basado únicamente en el origen y el punto tabulado Q de la figura del problema 6 (Vol. II, p. 102). El resto de la curva NO se ha reconstruido con puntos supuestos; los datos de rotura y límite convencional se facilitan en el enunciado.','Ejes de tensión frente a deformación, tramo lineal desde el origen al punto experimental Q. Zona plástica no trazada por falta de datos precisos.','0 0 760 350');
}
export function renderRepositoryEIllustration(d){if(!d)return '';
 if(d.kind==='belt-e')return belt(d);
 if(d.kind==='epicyclic-e')return planetary(d);
 if(d.kind==='cylinder-e')return cylinder(d);
 if(d.kind==='tensile-e')return tensile(d);
 if(d.kind==='stress-strain-e')return curve(d);
 return '';
}
