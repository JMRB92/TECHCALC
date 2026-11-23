import {esc,icon} from './view.js';
import {NEW_CALCULATORS} from './blocks8to13.js';
export const LATER_DEFAULTS={
 gas8:{pm:'8',atm:'1',V1:'10',T1:'293.15',P2:'4',T2:'293.15'},
 cilindro8:{D:'30',d:'10',stroke:'50',bar:'8',back:'0',spring:'50',eta:'0.85'},
 caudal8:{Q:'12',area:'100',pressure:'5',eta:'0.8'},
 valvulas8:{mode:'OR',A:'1',B:'0'},
 secuencia8:{steps:'A+ B+ B- A-'},
 traccion9:{F:'111.33',L:'300',d:'45',E:'207',limit:'250'},
 dimension9:{F:'10',L:'1000',E:'200',delta:'0.05',stress:'150'},
 dureza9:{mode:'brinell',F:'2942',D:'10',d:'4',energy:'60',section:'0.8'},
 curva9:{table:'0;0\n0.0005;100\n0.001;200\n0.0015;280\n0.002;300\n0.005;350'},
 consumo10:{U:'230',P:'3680',fp:'1',hours:'2',days:'1'},
 caida10:{U:'220',L:'10',I:'18.1818181818',S:'6',rho:'0.017'},
 seccion10:{U:'230',L:'30',I:'10',rho:'0.017',limit:'1'},
 interruptores10:{mode:'conmutada',A:'1',B:'0'},
 bloques11:{mode:'mixto',G1:'2',G2:'3',G3:'4'},
 lazo11:{sign:'negativa',G:'3',H:'0.2'},
 routh11:{mode:'cubico',a:'2',b:'7',c:'3',d:'1.8'},
 error11:{K:'4',H:'1'},
 primera12:{Q:'2600',W:'900'},
 carnot12:{Th:'298.15',Tc:'263.15'},
 frigorifica12:{Qh:'2600',COP:'1.87964'},
 motor12:{cylinders:'4',D:'80',stroke:'90',rpm:'3000',strokes:'4',eta:'1',pm:'8'},
 onda13:{V:'220',f:'50',phase:'0',time:'5'},
 rlc13:{U:'230',f:'50',R:'20',L:'100',C:'0'},
 trifasica13:{U:'380',I:'11.3123',fp:'0.83',kind:'estrella'},
 asincrono13:{f:'50',poles:'2',rpm:'2850',P:'5.5',eta:'0.89'},
 transformador13:{U1:'230',N1:'1000',N2:'100',P:'1000',eta:'0.95'}
};
export const LATER_IDS=Object.keys(LATER_DEFAULTS);
const sel=(items,value)=>items.map(item=>{const [key,name]=Array.isArray(item)?item:[item,item];return `<option value="${esc(key)}" ${String(key)===String(value)?'selected':''}>${esc(name)}</option>`;}).join('');
const input=(k,label,f,choices=null)=>`<div class="field"><label for="new-${k}">${esc(label)}</label>${choices?`<select id="new-${k}" data-field="${k}">${sel(choices,f[k])}</select>`:`<input id="new-${k}" data-field="${k}" value="${esc(f[k])}" inputmode="decimal" />`}</div>`;
const text=(k,label,f,help='')=>`<div class="field"><label for="new-${k}">${esc(label)}</label><textarea id="new-${k}" data-field="${k}" rows="5" spellcheck="false" class="network-editor">${esc(f[k])}</textarea>${help?`<p class="small subtle">${esc(help)}</p>`:''}</div>`;
const fields=(f,list)=>list.map(([key,label,options])=>input(key,label,f,options)).join('');
const page=(id,html,desc)=>`<form id="calculator-form" novalidate><div class="advanced-fields">${html}</div><div class="info">${esc(desc)}</div><div class="form-actions"><button class="btn btn-primary" type="submit">${icon('calculator',16)} Calcular y explicar</button><button type="button" class="btn btn-outline" data-action="reset-tool">Restablecer</button></div></form>`;
export function laterForm(id,f){let inputs='',desc='';switch(id){
 case 'gas8': inputs=fields(f,[['pm','Presión inicial manométrica (bar)'],['atm','Presión ambiental absoluta (bar)'],['V1','Volumen inicial V₁ (L)'],['T1','Temperatura inicial T₁ (K)'],['P2','Presión final absoluta p₂ (bar)'],['T2','Temperatura final T₂ (K)']]);desc='Gas ideal cerrado. Presiones absolutas y temperaturas en kelvin. Ejercicio docente con gas de cantidad constante.';break;
 case 'cilindro8': inputs=fields(f,[['D','Diámetro de pistón (mm)'],['d','Diámetro del vástago (mm)'],['stroke','Carrera (mm)'],['bar','Presión de entrada manométrica (bar)'],['back','Contrapresión en retorno (bar)'],['spring','Resistencia del muelle o carga opuesta (N)'],['eta','Rendimiento global para fuerza (0–1)']]);desc='Modelo estático ideal; distingue área del pistón de área anular y fuerza de avance frente a retroceso.';break;
 case 'caudal8': inputs=fields(f,[['Q','Caudal (L/min)'],['area','Sección de paso (mm²)'],['pressure','Diferencia de presión (bar)'],['eta','Rendimiento (0–1)']]);desc='Caudal y potencia de presión en modelo incompresible; no confundir con potencia mecánica neta del actuador.';break;
 case 'valvulas8': inputs=fields(f,[['mode','Válvula lógica',[['OR','Selectora (OR)'],['AND','Simultaneidad (AND)']]],['A','Entrada A',[['0','0 – sin señal'],['1','1 – señal']]],['B','Entrada B',[['0','0 – sin señal'],['1','1 – señal']]]]);desc='Tabla de verdad de válvulas lógicas neumáticas ideales, no esquema real con vías/retardos.';break;
 case 'secuencia8': inputs=text('steps','Secuencia de actuadores',f,'Ejemplo: A+ B+ B- A-. Ambos cilindros comienzan retraídos.');desc='Diagrama espacio-fase de dos cilindros (A y B); no simula sensores ni distribución real de aire.';break;
 case 'traccion9':inputs=fields(f,[['F','Fuerza axial F (kN)'],['L','Longitud inicial L₀ (mm)'],['d','Diámetro inicial d (mm)'],['E','Módulo de Young E (GPa)'],['limit','Límite elástico del material (MPa)']]);desc='Tensión y deformación ingenieriles. Hooke solo es válido bajo el límite elástico.';break;
 case 'dimension9':inputs=fields(f,[['F','Fuerza F (kN)'],['L','Longitud L₀ (mm)'],['E','Módulo E (GPa)'],['delta','Alargamiento máximo ΔL (mm)'],['stress','Tensión máxima admisible σ (MPa)']]);desc='Dimensionamiento de barra circular a tracción por tensión admisible y alargamiento, sin otros factores geométricos.';break;
 case 'dureza9':inputs=input('mode','Tipo de ensayo',f,[['brinell','Brinell (HBW)'],['vickers','Vickers (HV)'],['charpy','Charpy (resiliencia)']])+(f.mode==='charpy'?fields(f,[['energy','Energía absorbida (J)'],['section','Sección bajo entalla (cm²)']]):f.mode==='vickers'?fields(f,[['F','Carga de ensayo (N)'],['d','Diagonal media (mm)']]):fields(f,[['F','Carga de ensayo (N)'],['D','Diámetro de bola (mm)'],['d','Diámetro de huella (mm)']]));desc='Fórmulas normalizadas aproximadas y unidades declaradas; no reemplaza el ensayo oficial.';break;
 case 'curva9':inputs=text('table','Puntos: deformación unitaria; tensión en MPa',f,'Cada línea: 0.0005;100. La pendiente inicial estima E solo en tramo lineal.');desc='Grafica la curva y calcula la pendiente de los dos primeros puntos con deformación creciente.';break;
 case 'consumo10':inputs=fields(f,[['U','Tensión de línea U (V)'],['P','Potencia activa total (W)'],['fp','Factor de potencia cosφ (0–1)'],['hours','Horas de uso al día'],['days','Número de días']]);desc='Estimación monofásica del consumo. No selecciona automáticamente secciones ni protecciones.';break;
 case 'caida10':inputs=fields(f,[['U','Tensión nominal (V)'],['L','Longitud del conductor, solo ida (m)'],['I','Corriente (A)'],['S','Sección de conductor (mm²)'],['rho','Resistividad ρ (Ω·mm²/m)']]);desc='Caída de tensión aproximada monofásica resistiva (ida y vuelta). No equivale a certificación de instalación.';break;
 case 'seccion10':inputs=fields(f,[['U','Tensión nominal (V)'],['L','Longitud, solo ida (m)'],['I','Corriente de cálculo (A)'],['rho','Resistividad ρ (Ω·mm²/m)'],['limit','Caída máxima admisible (%)']]);desc='Sección mínima TEÓRICA por caída: verificar además intensidad admisible, protecciones y requisitos REBT.';break;
 case 'interruptores10':inputs=fields(f,[['mode','Circuito lógico',[['simple','Interruptor simple'],['conmutada','Dos conmutadores ideales (XOR)']]],['A','Posición A',[['0','0'],['1','1']]],['B','Posición B',[['0','0'],['1','1']]]]);desc='Simulación educativa de estado de lámpara, sin esquemas de conexión a red ni instrucciones de instalación.';break;
 case 'bloques11':inputs=fields(f,[['mode','Configuración',[['serie','Tres bloques en serie'],['mixto','G₁ y G₂ en serie, más G₃ en paralelo']]],['G1','Ganancia G₁'],['G2','Ganancia G₂'],['G3','Ganancia G₃']]);desc='Reducción de bloques de ganancia estática. Una función racional de s requiere cálculo polinómico.';break;
 case 'lazo11':inputs=fields(f,[['sign','Realimentación',[['negativa','Negativa'],['positiva','Positiva']]],['G','Ganancia directa G'],['H','Ganancia de retorno H']]);desc='Lazo cerrado estático T=G/(1±GH). No implica estabilidad de un sistema dinámico.';break;
 case 'routh11':inputs=input('mode','Grado del polinomio característico',f,[['cuadratico','Segundo grado'],['cubico','Tercer grado']])+fields(f,[['a','Coeficiente principal a (>0)'],['b','Coeficiente b'],['c','Coeficiente c'],...(f.mode==='cubico'?[['d','Término independiente d']]:[])]);desc='Criterio Routh-Hurwitz en orden 2 y 3, con casos singulares claramente identificados.';break;
 case 'error11':inputs=fields(f,[['K','Ganancia directa estática K'],['H','Ganancia del sensor H']]);desc='Error estacionario relativo de escalón, modelo de tipo cero realimentado negativamente, presuponiendo estabilidad.';break;
 case 'primera12':inputs=fields(f,[['Q','Calor firmado Q (J)'],['W','Trabajo firmado W (J)']]);desc='Primer principio ΔU=Q−W: el trabajo hecho POR el sistema se considera positivo.';break;
 case 'carnot12':inputs=fields(f,[['Th','Temperatura foco caliente (K)'],['Tc','Temperatura foco frío (K)']]);desc='Límites termodinámicos reversibles. Las temperaturas deben expresarse en kelvin.';break;
 case 'frigorifica12':inputs=fields(f,[['Qh','Calor cedido al foco caliente (J)'],['COP','COP frigorífico real conocido']]);desc='Balance de una máquina frigorífica a partir de COP y calor caliente.';break;
 case 'motor12':inputs=fields(f,[['cylinders','Número de cilindros'],['D','Diámetro de cilindro (mm)'],['stroke','Carrera del pistón (mm)'],['rpm','Régimen (rpm)'],['strokes','Tipo de motor',[['2','2 tiempos'],['4','4 tiempos']]],['eta','Factor de pérdidas adicional (0–1)'],['pm','Presión media del ciclo (bar)']]);desc='Cilindrada total, frecuencia de ciclos, potencia y par. Aclara si la presión media declarada ya incorpora pérdidas.';break;
 case 'onda13':inputs=fields(f,[['V','Tensión eficaz (V)'],['f','Frecuencia (Hz)'],['phase','Fase inicial (grados)'],['time','Instante t (ms)']]);desc='Senoide ideal v(t), valor eficaz, valor máximo y medias algebraica/rectificada.';break;
 case 'rlc13':inputs=fields(f,[['U','Tensión eficaz (V)'],['f','Frecuencia (Hz)'],['R','Resistencia R (Ω)'],['L','Inductancia L (mH)'],['C','Capacidad C (µF); 0=sin condensador']]);desc='Circuito RLC SERIE ideal. Una capacidad cero significa que ese componente NO se incluye en el circuito.';break;
 case 'trifasica13':inputs=fields(f,[['kind','Conexión de la carga',[['estrella','Estrella (Y)'],['triangulo','Triángulo (Δ)']]],['U','Tensión de línea (V)'],['I','Intensidad de línea (A)'],['fp','Factor de potencia cosφ']]);desc='Solo sistema trifásico equilibrado. El signo de Q depende del carácter inductivo/capacitivo de la carga.';break;
 case 'asincrono13':inputs=fields(f,[['f','Frecuencia (Hz)'],['poles','Número de polos (par)'],['rpm','Velocidad del rotor (rpm)'],['P','Potencia útil de eje (kW)'],['eta','Rendimiento global (0–1)']]);desc='Motor asíncrono: velocidad síncrona, deslizamiento y par útil. No modela régimen generador.';break;
 case 'transformador13':inputs=fields(f,[['U1','Tensión primaria eficaz (V)'],['N1','Vueltas primario'],['N2','Vueltas secundario'],['P','Potencia activa de entrada (W)'],['eta','Rendimiento (0–1)']]);desc='Transformador ideal de relación de espiras y factor de pérdidas. Carga con factor de potencia unidad.';break;
 default:throw Error('Herramienta todavía no implementada.');
 }return page(id,inputs,desc);
}
export function laterCalculate(id,f,digits){
 const result=NEW_CALCULATORS[id](f);
 if(typeof result.raw==='number'&&Number.isFinite(result.raw)){
  const places=Number.isInteger(digits)?Math.max(0,Math.min(8,digits)):4;
  result.value=new Intl.NumberFormat('es-ES',{maximumFractionDigits:places}).format(result.raw);
 }
 return result;
}
