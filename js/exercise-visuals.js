import {renderReferenceIllustration} from './exercise-visuals-d.js';
import {renderRepositoryEIllustration} from './exercise-visuals-e.js';
import {renderRepositoryFIllustration} from './exercise-visuals-f.js';
import {renderConceptDiagramZ} from './exercise-visuals-z.js';
// TECHCALC v1.15 — Esquemas originales vinculados a ejercicios.
// Solo recibe metadatos numéricos/enum predefinidos por los generadores locales.
const colors={blue:'#3b70ce',amber:'#c48b37',green:'#218c83'};
const label=n=>Number(n).toLocaleString('es-ES',{maximumFractionDigits:4});
function figure(body,description,viewBox='0 0 640 205'){
 return `<figure class="exercise-figure"><svg class="exercise-svg" viewBox="${viewBox}" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg">${body}</svg><figcaption>${description}</figcaption></figure>`;
}
function lever({a,b,c}){
 if(![a,b,c].every(Number.isFinite)||a>=b||c<a||c>b)return '';
 const scale=x=>75+(x-a)/(b-a)*490;
 return figure(`<text x="24" y="28" fill="currentColor" font-size="15" font-weight="700">Regla de la palanca · misma línea de equilibrio</text>
 <path d="M75 100 H565" stroke="currentColor" stroke-width="3"/>
 <path d="M75 100 H${scale(c)}" stroke="${colors.blue}" stroke-width="9" opacity=".8"/>
 <path d="M${scale(c)} 100 H565" stroke="${colors.amber}" stroke-width="9" opacity=".8"/>
 ${[[a,'Cα',colors.blue],[c,'C₀',colors.green],[b,'Cβ',colors.amber]].map(([v,name,col])=>`<circle cx="${scale(v)}" cy="100" r="8" fill="${col}"/><text x="${scale(v)}" y="80" text-anchor="middle" fill="currentColor" font-size="14">${name}</text><text x="${scale(v)}" y="132" text-anchor="middle" fill="currentColor" font-size="13">${label(v)} %</text>`).join('')}
 <text x="320" y="180" text-anchor="middle" fill="currentColor" font-size="12">Cada fracción se calcula con el segmento opuesto.</text>`, 'Esquema de composiciones para aplicar la regla de la palanca; no sustituye al diagrama completo.');
}
function ironCarbon({c,ca,ce}){
 if(![c,ca,ce].every(Number.isFinite)||c<ca||c>ce)return '';
 // Un corte cuantitativo de la regla de palanca a temperatura próxima a la eutectoide.
 // No muestra una curva de A3 fabricada ni presenta coordenadas T inexactas.
 return figure(`<text x="24" y="28" fill="currentColor" font-size="15" font-weight="700">Sistema Fe–Fe₃C · corte próximo al eutectoide</text>
 <rect x="75" y="50" width="490" height="84" rx="8" fill="${colors.blue}" opacity=".10"/>
 <line x1="75" y1="96" x2="565" y2="96" stroke="currentColor" stroke-width="2"/>
 <line x1="75" y1="96" x2="${75+490*(c-ca)/(ce-ca)}" y2="96" stroke="${colors.blue}" stroke-width="8"/>
 <line x1="${75+490*(c-ca)/(ce-ca)}" y1="96" x2="565" y2="96" stroke="${colors.amber}" stroke-width="8"/>
 ${[[75,`Ferrita α: ${label(ca)} % C`,colors.blue],[75+490*(c-ca)/(ce-ca),`Acero: ${label(c)} % C`,colors.green],[565,`Eutectoide: ${label(ce)} % C`,colors.amber]].map(([x,s,col],i)=>`<line x1="${x}" y1="68" x2="${x}" y2="119" stroke="${col}" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${x}" cy="96" r="6" fill="${col}"/><text x="${x}" y="${i===1?150:52}" text-anchor="${i===0?'start':i===2?'end':'middle'}" font-size="12" fill="currentColor">${s}</text>`).join('')}
 <text x="320" y="188" text-anchor="middle" fill="currentColor" font-size="12">Tramo horizontal simplificado: los segmentos opuestos dan las fracciones.</text>`, 'Corte esquemático del equilibrio hierro-carbono para un acero hipoeutectoide; no es un diagrama Fe–C completo.', '0 0 640 210');
}
function resistors({mode,r1,r2}){
 if(!['serie','paralelo'].includes(mode)||![r1,r2].every(n=>Number.isFinite(n)&&n>0))return '';
 const resistor=(x,y,n)=>`<rect x="${x}" y="${y}" width="105" height="32" fill="${colors.blue}" fill-opacity=".12" stroke="currentColor" stroke-width="2"/><text x="${x+52.5}" y="${y+21}" text-anchor="middle" fill="currentColor" font-size="14">${label(n)} Ω</text>`;
 let body='';
 if(mode==='serie')body=`<path d="M60 106 H160 M265 106 H350 M455 106 H575" fill="none" stroke="currentColor" stroke-width="3"/>${resistor(160,90,r1)}${resistor(350,90,r2)}<text x="212" y="78" text-anchor="middle" fill="currentColor" font-size="14">R₁</text><text x="402" y="78" text-anchor="middle" fill="currentColor" font-size="14">R₂</text>`;
 else body=`<path d="M60 106 H120 M120 60 V150 M120 60 H245 M350 60 H520 M120 150 H245 M350 150 H520 M520 60 V150 M520 106 H575" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="120" cy="106" r="5" fill="currentColor"/><circle cx="520" cy="106" r="5" fill="currentColor"/>${resistor(245,44,r1)}${resistor(245,134,r2)}<text x="225" y="45" text-anchor="end" font-size="14" fill="currentColor">R₁</text><text x="225" y="135" text-anchor="end" font-size="14" fill="currentColor">R₂</text>`;
 return figure(`<text x="24" y="27" fill="currentColor" font-size="15" font-weight="700">Resistencias en ${mode}</text>${body}<text x="320" y="192" text-anchor="middle" fill="currentColor" font-size="12">Encuentra R equivalente sin mezclar las dos conexiones.</text>`,`Esquema de dos resistencias de ${label(r1)} y ${label(r2)} ohmios conectadas en ${mode}, sin mostrar la resistencia equivalente.`);
}
function pulley({d1,d2,n1}){
 if(![d1,d2,n1].every(v=>Number.isFinite(v)&&v>0)||d1>=d2)return '';
 return figure(`<text x="24" y="29" fill="currentColor" font-size="15" font-weight="700">Transmisión por correa abierta · sin deslizamiento</text>
 <path d="M148 70 L458 43 L458 187 L148 154 Z" stroke="${colors.amber}" stroke-width="3" stroke-linejoin="round" fill="none"/>
 <circle cx="148" cy="112" r="42" stroke="${colors.blue}" fill="${colors.blue}" fill-opacity=".12" stroke-width="3"/>
 <circle cx="458" cy="115" r="72" stroke="${colors.blue}" fill="${colors.blue}" fill-opacity=".12" stroke-width="3"/>
 <circle cx="148" cy="112" r="5" fill="currentColor"/><circle cx="458" cy="115" r="5" fill="currentColor"/>
 <text x="148" y="121" text-anchor="middle" fill="currentColor" font-size="16">Motriz</text>
 <text x="458" y="121" text-anchor="middle" fill="currentColor" font-size="16">Conducida</text>
 <text x="148" y="204" text-anchor="middle" fill="currentColor" font-size="13">D₁=${label(d1)} mm · n₁=${label(n1)} rpm</text>
 <text x="458" y="204" text-anchor="middle" fill="currentColor" font-size="13">D₂=${label(d2)} mm · n₂=?</text>
 <text x="320" y="230" text-anchor="middle" fill="currentColor" font-size="11">Dibujo didáctico: diámetros no representados a escala.</text>`,`Esquema de dos poleas unidas por correa abierta: motriz de ${label(d1)} milímetros y ${label(n1)} rpm, conducida de ${label(d2)} milímetros y velocidad por calcular. Diámetros no a escala.`,'0 0 640 242');
}
function logTime({t}){
 if(!Number.isFinite(t)||t<1||t>1e4)return '';
 const x=90+500*Math.log10(t)/4;
 const ticks=[1,10,100,1000,10000];
 return figure(`<text x="24" y="28" fill="currentColor" font-size="15" font-weight="700">Escala logarítmica usada en diagramas TTT</text>
 <path d="M90 105 H590" fill="none" stroke="currentColor" stroke-width="3"/>
 ${ticks.map((v,i)=>{const xx=90+i*125;return `<path d="M${xx} 96 V114" stroke="currentColor" stroke-width="2"/><text x="${xx}" y="134" text-anchor="middle" fill="currentColor" font-size="14">${v}</text>`;}).join('')}
 <path d="M${x} 60 V105" fill="none" stroke="${colors.amber}" stroke-width="3" stroke-dasharray="5 4"/><circle cx="${x}" cy="105" r="8" fill="${colors.green}"/>
 <text x="${x}" y="50" text-anchor="middle" fill="currentColor" font-size="14">t=${label(t)} s</text>
 <text x="340" y="174" text-anchor="middle" fill="currentColor" font-size="14">Tiempo t (segundos) · eje logarítmico</text>
 <text x="320" y="199" text-anchor="middle" fill="currentColor" font-size="12">Cada salto entre marcas corresponde a un factor de 10.</text>`,`Eje de tiempos logarítmico desde 1 hasta 10000 segundos. El tiempo seleccionado es ${label(t)} segundos. No representa las curvas de transformación de una aleación.`,'0 0 640 215');
}
function gate({gate,a,b}){
 if(!['Y','O','XOR','NAND','NOR'].includes(gate)||![a,b].every(v=>v===0||v===1))return '';
 // Símbolos funcionales rectangulares IEC: &: Y, ≥1: O, =1: XOR de dos entradas.
 // La burbuja sobre la salida indica inversión en NAND y NOR.
 const inverse=['NAND','NOR'].includes(gate);
 const mark={Y:'&',O:'≥1',XOR:'=1',NAND:'&',NOR:'≥1'}[gate];
 const outputStart=inverse?438:420;
 return figure(`<text x="24" y="28" fill="currentColor" font-size="15" font-weight="700">Puerta ${gate} · símbolo lógico rectangular</text>
 <path d="M110 72 H240 M110 125 H240 M${outputStart} 99 H545" fill="none" stroke="currentColor" stroke-width="3"/>
 <rect x="240" y="52" width="180" height="94" rx="3" fill="${colors.blue}" fill-opacity=".12" stroke="${colors.blue}" stroke-width="3"/>
 ${inverse?'<circle cx="429" cy="99" r="9" fill="none" stroke="#3b70ce" stroke-width="3"/>':''}
 <text x="330" y="107" text-anchor="middle" fill="currentColor" font-size="30" font-weight="700">${mark}</text>
 <text x="60" y="77" fill="currentColor" font-size="17">A=${a}</text>
 <text x="60" y="130" fill="currentColor" font-size="17">B=${b}</text>
 <text x="549" y="105" fill="currentColor" font-size="17">F=?</text>
 <text x="320" y="184" text-anchor="middle" fill="currentColor" font-size="12">Símbolo funcional IEC; la burbuja indica negación. Calcula F.</text>`, `Símbolo lógico rectangular de una puerta ${gate}: entradas A=${a}, B=${b} y salida F por resolver.`);
}
// Esquemas originales de los tres circuitos del volumen I: se dibujan todos los elementos.
function repositoryCircuit({mode,resistances,voltage}){
 const n={serie:3,paralelo:3,mixto:4}[mode];
 if(!n||!Array.isArray(resistances)||resistances.length!==n||
   ![...resistances,voltage].every(v=>Number.isFinite(v)&&v>0))return '';
 const R=(x,y,i)=>`<rect x="${x}" y="${y}" width="82" height="30" rx="4" stroke="currentColor" stroke-width="2" fill="${colors.blue}" fill-opacity=".12"/><text x="${x+41}" y="${y+20}" font-size="13" text-anchor="middle" fill="currentColor">${label(resistances[i])} Ω</text><text x="${x+41}" y="${y-8}" font-size="12" text-anchor="middle" fill="currentColor">R${i+1}</text>`;
 let content='';
 if(mode==='serie')content=`<path d="M45 115 H80 M162 115 H240 M322 115 H400 M482 115 H585" fill="none" stroke="currentColor" stroke-width="3"/>${R(80,100,0)}${R(240,100,1)}${R(400,100,2)}`;
 if(mode==='paralelo')content=`<path d="M45 115 H105 M105 55 V195 M105 55 H180 M262 55 H530 M105 125 H180 M262 125 H530 M105 195 H180 M262 195 H530 M530 55 V195 M530 115 H585" fill="none" stroke="currentColor" stroke-width="3"/>${R(180,40,0)}${R(180,110,1)}${R(180,180,2)}`;
 if(mode==='mixto')content=`<path d="M35 116 H70 M152 116 H174 M174 75 V157 M174 75 H220 M302 75 H348 M174 157 H220 M302 157 H348 M348 75 V157 M348 116 H385 M467 116 H575" fill="none" stroke="currentColor" stroke-width="3"/>${R(70,101,0)}${R(220,60,1)}${R(220,142,2)}${R(385,101,3)}`;
 return figure(`<text x="24" y="27" font-size="15" font-weight="700" fill="currentColor">Circuito ${mode} · problema de referencia</text>${content}<text x="315" y="230" text-anchor="middle" fill="currentColor" font-size="13">U=${label(voltage)} V · resistencias ideales · resultado por determinar</text>`,`Esquema de circuito ${mode} con ${n} resistencias y fuente de ${label(voltage)} voltios. Los valores figuran en cada resistencia; el resultado no se revela.`,'0 0 640 248');
}
export function renderExerciseVisual(ex){
 const d=ex?.diagram;
 if(!d)return renderConceptDiagramZ(ex);
 if(['fe-c-full','ttt-reference','binary-reference'].includes(d.kind))return renderReferenceIllustration(d);
 if(d.kind.endsWith('-f'))return renderRepositoryFIllustration(d);
 if(d.kind.endsWith('-e'))return renderRepositoryEIllustration(d);
 if(d.kind==='lever')return lever(d);
 if(d.kind==='fe-c')return ironCarbon(d);
 if(d.kind==='gate')return gate(d);
 if(d.kind==='repo-circuit')return repositoryCircuit(d);
 if(d.kind==='resistors')return resistors(d);
 if(d.kind==='pulley')return pulley(d);
 if(d.kind==='time-log')return logTime(d);
 return '';
}
