import {esc,icon} from './view.js';
import {LATER_DEFAULTS,LATER_IDS,laterForm,laterCalculate} from './blocks8to13-ui.js';
import {dcOhm,dcResistors,dcNodes,dcMeshes,dcEquivalent} from './electric3.js';
import {motorElectrical,motorStart,motorPower,motorEquilibrium,motorQuadratic} from './motors4.js';
import {leverRule,phaseDiagram,steelEutectoid,cooling,DIAGRAM_DEFAULT} from './phases5.js';
import {tttChart,tttHold,treatmentGuide,timeLog,SAMPLE_TTT} from './heat6.js';
export const ADVANCED_DEFAULTS={
 ...LATER_DEFAULTS,
 'ohm3':{unknown:'I',U:'24',I:'3',R:'8',time:'60'},
 'resistencias3':{mode:'serie',values:'10; 20; 30',U:'24'},
 'nudos3':{circuit:'R 1 0 10\nR 2 0 5\nR 1 2 20\nI 0 1 2'},
 'mallas3':{R1:'10',R2:'15',Rc:'5',E1:'12',E2:'6'},
 'equivalentes3':{mode:'estrella',a:'3',b:'6',c:'9',Vth:'12',Rth:'3',Rload:'6'},
 'motorcc4':{kind:'derivacion',U:'230',I:'20',Ra:'0.6',Rs:'0.2',Rf:'230',If:'1',brush:'2'},
 'arranque4':{U:'230',R:'0.6',maxI:'50',brush:'2'},
 'rendimiento4':{U:'230',I:'20',M:'20',n:'1200',Pfield:'0'},
 'equilibrio4':{M0:'80',km:'0.03',L0:'20',kl:'0.01'},
 'raices4':{a:'0.3',b:'-150',c:'2400',minI:'0',maxI:'100'},
 'palanca5':{a:'20',c:'40',b:'70',mass:'10'},
 'diagrama5':{table:DIAGRAM_DEFAULT,composition:'10',temperature:'1160'},
 'hierro5':{C:'0.4'},
 'enfriamiento5':{table:'0;900\n10;820\n20;740\n30;740\n50;600'},
 'ttt6':{table:SAMPLE_TTT},
 'estancia6':{table:SAMPLE_TTT,temperature:'600',time:'100'},
 'tratamientos6':{type:'temple',temperature:'850',time:'1800'},
 'tiempo6':{mode:'tiempo',time:'199.5',log:'2.3'}
};
export const ADVANCED_IDS=Object.keys(ADVANCED_DEFAULTS);
const options=(values,selected)=>values.map(item=>{let [v,label]=Array.isArray(item)?item:[item,item];return `<option value="${esc(v)}" ${String(v)===String(selected)?'selected':''}>${esc(label)}</option>`;}).join('');
const field=(name,label,val,config={})=>{
 let input=config.choices?`<select id="adv-${name}" data-field="${name}">${options(config.choices,val)}</select>`:`<input id="adv-${name}" data-field="${name}" value="${esc(val)}" inputmode="decimal" ${config.disabled?'disabled':''}/>`;
 return `<div class="field"><label for="adv-${name}">${esc(label)}</label>${input}${config.note?`<p class="small subtle">${esc(config.note)}</p>`:''}</div>`;
};
const multiline=(name,label,val,note='')=>`<div class="field"><label for="adv-${name}">${esc(label)}</label><textarea id="adv-${name}" data-field="${name}" rows="7" spellcheck="false" class="network-editor">${esc(val)}</textarea>${note?`<p class="small subtle">${esc(note)}</p>`:''}</div>`;
const form=(content,notice)=>`<form id="calculator-form" novalidate><div class="advanced-fields">${content}</div><div class="info">${esc(notice)}</div><div class="form-actions"><button type="submit" class="btn btn-primary">${icon('calculator',16)} Calcular y explicar</button><button type="button" data-action="reset-tool" class="btn btn-outline">Restablecer</button></div></form>`;
export function advancedForm(id,f){
 switch(id){
 case 'ohm3':return form(field('unknown','Magnitud que quieres calcular',f.unknown,{choices:[['I','Intensidad I (A)'],['U','Tensión U (V)'],['R','Resistencia R (Ω)']]})+['U','I','R'].map(k=>field(k,{U:'Tensión U (V)',I:'Intensidad I (A)',R:'Resistencia R (Ω)'}[k],f[k],{disabled:f.unknown===k})).join('')+field('time','Tiempo para calcular la energía (s)',f.time),'Modelo resistivo en corriente continua. No se calculan componentes no óhmicos.');
 case 'resistencias3':return form(field('mode','Tipo de asociación',f.mode,{choices:[['serie','Serie'],['paralelo','Paralelo']]})+multiline('values','Resistencias en Ω, separadas por ;',f.values,'Ejemplo: 10; 20; 30. Hasta 30 resistencias.')+field('U','Tensión total aplicada (V)',f.U),'Se muestra la resistencia equivalente y las corrientes, tensiones y potencias por rama.');
 case 'nudos3':return form(multiline('circuit','Red de resistencias y fuentes (una por línea)',f.circuit,'R nodo1 nodo2 resistencia Ω · I origen destino corriente A · V nodo tensión respecto a tierra 0. Hasta 6 nudos. Ejemplo: R 1 0 10'),'Nudo 0 = tierra. Las fuentes V fijan una tensión de nudo; las I se orientan origen→destino. No simula fuentes ideales entre dos nodos no referidos.');
 case 'mallas3':return form([['R1','Resistencia exclusiva de malla 1 (Ω)'],['R2','Resistencia exclusiva de malla 2 (Ω)'],['Rc','Resistencia común (Ω)'],['E1','FEM firmada de malla 1 (V)'],['E2','FEM firmada de malla 2 (V)']].map(([k,l])=>field(k,l,f[k])).join(''),'Dos mallas horarias con resistencia común; la rama común lleva I₁−I₂. Fuentes con signo algebraico.');
 case 'equivalentes3':return form(field('mode','Operación',f.mode,{choices:[['estrella','Estrella → triángulo'],['triangulo','Triángulo → estrella'],['thevenin','Cargar equivalente Thévenin conocido']]})+(f.mode==='thevenin'?[['Vth','Tensión Thévenin conocida (V)'],['Rth','Resistencia Thévenin (Ω)'],['Rload','Resistencia de carga (Ω)']].map(([k,l])=>field(k,l,f[k])).join(''):[['a',f.mode==='estrella'?'R_A (Ω)':'R_AB (Ω)'],['b',f.mode==='estrella'?'R_B (Ω)':'R_BC (Ω)'],['c',f.mode==='estrella'?'R_C (Ω)':'R_CA (Ω)']].map(([k,l])=>field(k,l,f[k])).join('')),'Thévenin requiere V_th y R_th ya determinados. No se deduce automáticamente el equivalente de una red arbitraria.');
 case 'motorcc4':return form(field('kind','Tipo de excitación',f.kind,{choices:[['derivacion','Derivación'],['serie','Serie'],['independiente','Independiente']]})+[['U','Tensión de armadura (V)'],['I','Corriente de línea / armadura (A)'],['Ra','Resistencia de inducido (Ω)'],...(f.kind==='derivacion'?[['Rf','Resistencia de campo en paralelo (Ω)']]:f.kind==='serie'?[['Rs','Resistencia de excitación en serie (Ω)']]:[['If','Intensidad del campo independiente (A)']]),['brush','Caída TOTAL en escobillas (V; suma de ambas)']].map(([k,l])=>field(k,l,f[k])).join(''),'Motor CC en régimen, sin cálculo de flujo ni velocidad. La potencia electromagnética E·I_a no es aún la potencia de eje.');
 case 'arranque4':return form([['U','Tensión de arranque (V)'],['R','Resistencia interna total (Ω)'],['maxI','Límite de corriente de arranque (A)'],['brush','Caída TOTAL en escobillas (V; suma de ambas)']].map(([k,l])=>field(k,l,f[k])).join(''),'Arranque ideal con fuerza contraelectromotriz E≈0. Introduce la caída TOTAL: dos escobillas de 1 V suman 2 V. No dimensiona la capacidad térmica del reóstato.');
 case 'rendimiento4':return form([['U','Tensión de alimentación (V)'],['I','Corriente absorbida (A)'],['M','Par útil de eje (N·m)'],['n','Velocidad (rpm)'],['Pfield','Potencia de campo externo adicional (W)']].map(([k,l])=>field(k,l,f[k])).join(''),'Se calcula rendimiento global con la potencia útil del eje; las pérdidas individuales no pueden deducirse sin mediciones.');
 case 'equilibrio4':return form([['M0','Par motor en reposo (N·m)'],['km','Coeficiente k del motor: M = M₀−k·n (N·m/rpm)'],['L0','Par resistente en reposo (N·m)'],['kl','Coeficiente k de carga: Mr = Mr₀+k·n (N·m/rpm)']].map(([k,l])=>field(k,l,f[k])).join(''),'Modelo lineal de par frente a rpm. Estabilidad local y capacidad de arrancar se calculan por separado.');
 case 'raices4':return form([['a','Coeficiente a de I²'],['b','Coeficiente b de I'],['c','Término independiente c'],['minI','Intensidad física mínima (A)'],['maxI','Intensidad física máxima (A)']].map(([k,l])=>field(k,l,f[k])).join(''),'Se muestran las dos raíces reales y su admisibilidad respecto al intervalo; el modelo físico necesita comprobación adicional.');
 case 'palanca5':return form([['a','Composición de α, Cα (%)'],['c','Composición global C₀ (%)'],['b','Composición de β, Cβ (%)'],['mass','Masa de la aleación (kg)']].map(([k,l])=>field(k,l,f[k])).join(''),'Regla de la palanca sobre una isoterma en zona de dos fases. Fases no es lo mismo que microconstituyentes.');
 case 'diagrama5':return form(multiline('table','Puntos: composición A (%);líquidus (°C);sólidus (°C)',f.table,'La tabla inicial adapta el problema 4 del volumen I. Reemplázala para estudiar otro diagrama.')+field('composition','Composición consultada de A (%)',f.composition)+field('temperature','Temperatura consultada (°C)',f.temperature),'Interpolación lineal por tramos dentro de los puntos. Un cálculo a partir de la tabla puede diferir de una lectura aproximada del dibujo.');
 case 'hierro5':return form(field('model','Convención de composición para el cálculo',f.model||'tradicional',{choices:[['tradicional','Modelo previo TECHCALC: Ce 0,76 %, Cα 0,022 %'],['libro','Volumen I, problemas 20–21: Ce 0,77 %, Cα 0,02 %']]})+field('C','Carbono en masa (%), entre 0,02 y 2,11 según modelo',f.C),'Diferencia fases (ferrita/cementita) de microconstituyentes (perlita/proeutectoide). Las dos convenciones aproximadas NO son equivalentes numéricamente.');
 case 'enfriamiento5':return form(multiline('table','Puntos: tiempo en s;temperatura °C',f.table,'Ejemplo: 0;900 (salto de línea) 10;820.'),'Se trazan los puntos y pendientes declarados. No se asignan fases sin un diagrama adicional.');
 case 'ttt6':return form(multiline('table','Isotermas TTT: temperatura °C;inicio s;fin s',f.table,'Puedes cargar la tabla original del problema 2 (Vol. I, pp. 172–173). Las curvas trazadas entre puntos son interpolación visual.')+'<button type="button" data-action="load-ttt-reference" class="btn btn-outline">Cargar tabla original del libro · problema 2</button>','Diagrama de transformación isotérmica. Eje temporal logarítmico, tiempos siempre positivos.');
 case 'estancia6':return form(multiline('table','Isotermas TTT: temperatura °C;inicio s;fin s',f.table)+'<button type="button" data-action="load-ttt-reference" class="btn btn-outline">Cargar tabla original del libro · problema 2</button>'+field('temperature','Temperatura de permanencia (°C)',f.temperature)+field('time','Tiempo de permanencia (s)',f.time),'Se interpola en el dominio tabulado. No se asignan porcentajes transformados sin cinética adicional.');
 case 'tratamientos6':return form(field('type','Tratamiento a estudiar',f.type,{choices:[['recocido','Recocido'],['normalizado','Normalizado'],['temple','Temple'],['revenido','Revenido']]})+field('temperature','Temperatura propuesta (°C)',f.temperature)+field('time','Tiempo propuesto (s)',f.time),'Ficha descriptiva y condiciones. No predice composición, dureza o porcentaje de fases.');
 case 'tiempo6':return form(field('mode','Operación',f.mode,{choices:[['tiempo','Tiempo → coordenada log₁₀'],['log','Coordenada log₁₀ → tiempo']]})+(f.mode==='tiempo'?field('time','Tiempo t (s)',f.time):field('log','Coordenada log₁₀(t/1s)',f.log)),'Conversión numérica reversible del eje temporal de diagramas TTT.');
 default:if(LATER_IDS.includes(id))return laterForm(id,f);throw Error('Herramienta no implementada.');
 }
}
const handlers={
 ohm3:dcOhm,resistencias3:dcResistors,nudos3:dcNodes,mallas3:dcMeshes,equivalentes3:dcEquivalent,
 motorcc4:motorElectrical,arranque4:motorStart,rendimiento4:motorPower,equilibrio4:motorEquilibrium,raices4:motorQuadratic,
 palanca5:leverRule,diagrama5:phaseDiagram,hierro5:steelEutectoid,enfriamiento5:cooling,
 ttt6:tttChart,estancia6:tttHold,tratamientos6:treatmentGuide,tiempo6:timeLog
};
export const calculateAdvanced=(id,f,digits)=>LATER_IDS.includes(id)?laterCalculate(id,f,digits):handlers[id](f,digits);
