/* Nuevos MODELOS no presentes como familias específicas en la biblioteca
 * anterior. Fuente primaria: ZIP ++EJERCICIOS, colección "Teoría problemas
 * temario.com" y subcarpeta "16 Esfuerzos en vigas...". Enunciados
 * reformulados y cálculos independientes: no son transcripciones.
 */
const PI=Math.PI,ROOT=Math.sqrt;
const f=n=>Number(n.toPrecision(11)).toLocaleString('es-ES',{maximumFractionDigits:8});
const source=(file,page)=>'ZIP ++EJERCICIOS · '+file+' · PDF hoja '+page;
const R=[];
const add=(id,block,title,file,page,statement,formula,substitution,answer,unit,verify,assumptions=[],notes='')=>{
 if(!Number.isFinite(answer)||!verify(answer))throw Error('Control de modelo fallido '+id);
 R.push(Object.freeze({
 id:'TC-AUD-'+String(id).padStart(3,'0'),slug:'caso/TC-AUD-'+String(id).padStart(3,'0'),
 kind:'verified-case',block,subject:title,title,level:'Avanzado',
 provenance:'REFERENCIA_DOCUMENTAL',sourceType:'ORIGINAL_REFORMULADO',
 sourcePage:source(file,page),keywords:[title,'auditoría documental','tipo nuevo',file],
 statement,assumptions:[...assumptions,'Resultado recalculado a partir del modelo y datos indicados. Se respeta la escala de unidades.'],
 hints:['Identifica las condiciones, conexiones y magnitudes del problema.','Establece el modelo físico con las unidades apropiadas.','Sustituye y despeja antes de redondear.'],
 steps:[
 {title:'Datos e incógnita',formula:'Enunciado y modelo de referencia',description:statement},
 {title:'Fórmula general',formula,description:'Se usa la relación correspondiente al dispositivo o estructura.'},
 {title:'Sustitución',formula,substitution,description:'Sustitución de datos del caso sin redondeo prematuro.'},
 {title:'Cálculo',formula:substitution,substitution:f(answer)+' '+unit,description:'Resultado numérico con la unidad indicada.'},
 {title:'Verificación independiente',formula:notes||'Identidad física o cálculo inverso',substitution:'Comprobación numérica satisfactoria.',description:'El resultado satisface la relación de control declarada.'}
 ],answer,unit,question:title+' ('+unit+')',tolerance:Math.max(1e-5,Math.abs(answer)*0.0001)
 }));
};
const tran='Teoría problemas temario.com/problemas de transistores.PDF';
const rect='Teoría problemas temario.com/problemas de diodos y rectificacion.PDF';
const fit='Teoría problemas temario.com/problemas de tolerancias y ajustes.PDF';
const beam='16 Esfuerzos en vigas y dimensionado. Isostática/problemas de flexion de vigas.pdf';
const struc='Teoría problemas temario.com/problemas de estructuras.PDF';
const house='Teoría problemas temario.com/problemas de instalaciones electricas en lavivienda.PDF';
const phase='Teoría problemas temario.com/problemas de sistemas trifasicos.PDF';
const aut='Teoría problemas temario.com/problemas de sistemas automaticos.PDF';
const ens='Teoría problemas temario.com/problemas ensayos y propiedades tecnologicas.PDF';

add(1,3,'Transistor BJT: extremo de saturación de recta de carga',tran,1,
 'La alimentación colector-emisor es de 10 V y la resistencia de colector de 170 Ω. Determina el corte de la recta de carga con el eje de la corriente de colector suponiendo VCE=0.',
 'IC,sat=VCC/RC','IC,sat=10/170',10/170,'A',
 x=>Math.abs(x*170-10)<1e-10,['VCE en saturación ideal aproximada a cero.'],'VCC=RC·IC,sat');

add(2,3,'Transistor BJT: resistencia de base para saturación',tran,1,
 'Un transistor de ganancia β=200 se alimenta por la base con 5 V, UBE=0,7 V y requiere IC=60 mA. Calcula la resistencia de base correspondiente a IB=IC/β, como modelo simplificado.',
 'RB=(VBB−UBE)/(IC/β)','RB=(5−0,7)/(0,060/200)',(5-.7)/(.060/200),'Ω',
 x=>Math.abs((5-.7)/x-.060/200)<1e-12,['β constante en el modelo; se ignora el margen práctico de saturación.'],'IB=IC/β, y (VBB−UBE)=RB·IB');

add(3,3,'Transistor BJT: diagnóstico de corte o saturación',tran,2,
 'Con VCC=20 V, RC=10 kΩ, VBB=12 V, UBE=0,7 V, RB=80 kΩ y β=70, halla la razón IC,ideal/IC,sat. Si es superior a 1, el BJT saturará.',
 'r=[β(VBB−UBE)/RB]/(VCC/RC)','r=[70(12−0,7)/80000]/(20/10000)',(70*(12-.7)/80000)/(20/10000),'sin unidad',
 x=>x>1&&Math.abs(x*(20/10000)-(70*(12-.7)/80000))<1e-11,['Emisor común, UBE≈0,7 V; criterio de saturación simplificado.'],'Si r>1, el transistor trabaja en saturación');

add(4,3,'Transistor BJT: punto Q y tensión colector-emisor',tran,3,
 'Un BJT tiene VCC=12 V, VBB=12 V, UBE=0,7 V, RB=500 kΩ, RC=2,2 kΩ y β=200. En región activa calcula VCE a partir de IC=βIB. Verifica que resulta positivo.',
 'VCE=VCC−RC·β(VBB−UBE)/RB','VCE=12−2200·200·(12−0,7)/500000',12-2200*200*(12-.7)/500000,'V',
 x=>Math.abs(x+2200*200*(12-.7)/500000-12)<1e-10&&x>0,['El procedimiento del documento contiene redondeos inconsistentes; aquí se calcula 2,056 V sin reemplazar 22,6 µA por 26 µA.'],'VCE+RC·IC=VCC');

add(5,3,'Rectificador de media onda: tensión de pico',rect,1,
 'Un rectificador monofásico ideal de media onda proporciona 12 V de componente continua media. Calcula el valor de pico de la senoide rectificada.',
 'Vmedio=Vp/π ⇒ Vp=π·Vmedio','Vp=π·12',PI*12,'V',
 x=>Math.abs(x/PI-12)<1e-10,['Diodo ideal y señal senoidal sin filtrado.'],'Vp/π = 12 V');

add(6,3,'Puente rectificador: tensión de pico desde la media',rect,2,
 'Un puente rectificador ideal de onda completa entrega una tensión media de 25 V sobre una carga resistiva. Determina el pico sinusoidal correspondiente.',
 'Vmedio=2Vp/π ⇒ Vp=π·Vmedio/2','Vp=π·25/2',PI*25/2,'V',
 x=>Math.abs(2*x/PI-25)<1e-10,['Diodos ideales, sin condensador, onda completa senoidal.'],'2Vp/π = 25 V');

add(7,3,'Puente de diodos: corriente media por diodo',rect,2,
 'En un puente de onda completa con corriente media de carga de 0,20 A, estima la corriente media conducida por cada diodo, sabiendo que cada uno conduce un semiperíodo.',
 'Idiodo,media=Icarga,media/2','Idiodo=0,20/2',.2/2,'A',
 x=>Math.abs(2*x-.2)<1e-12,['Conducción simétrica ideal; el dato se refiere al promedio sobre el período completo.'],'2·Idiodo,media=Icarga,media');

add(8,3,'Filtro capacitivo: condensador mínimo por rizado',rect,3,
 'Un rectificador de media onda trabaja a 50 Hz y alimenta una carga con corriente media de 0,10 A. Si se permite un rizado pico a pico de 2 V, calcula la capacidad de filtro usando ΔV≈I/(fC).',
 'C≈I/(f·ΔV)','C≈0,10/(50·2)',.1/(50*2),'F',
 x=>Math.abs(x*50*2-.1)<1e-12,['Rizado supuesto explícitamente de 2 V. El documento confunde 2 % de 10 V con 2 V; un 2 % real correspondería a 0,2 V y exigiría diez veces más capacidad.','Aproximación para media onda; ΔV≈I/(fC).'],'C·f·ΔV≈I');

add(9,9,'Ajuste ISO: juego máximo en 40 H7/g6',fit,3,
 'Para un agujero 40 H7 con límites 40,000–40,025 mm y un eje 40 g6 con límites 39,975–39,991 mm, calcula el juego máximo.',
 'Jmax=Dagujero,max−Deje,min','Jmax=40,025−39,975',40.025-39.975,'mm',
 x=>Math.abs(x+39.975-40.025)<1e-11,['Límites dimensionales tomados del problema 6; no se consulta una tabla ISO externa.'],'Dagujero,max−Jmax=Deje,min');

add(10,9,'Ajuste ISO: juego mínimo en 40 H7/g6',fit,3,
 'En el mismo ajuste 40 H7/g6, el agujero mínimo mide 40,000 mm y el eje máximo 39,991 mm. Calcula el juego mínimo y decide si siempre existe holgura.',
 'Jmin=Dagujero,min−Deje,max','Jmin=40,000−39,991',40-39.991,'mm',
 x=>x>0&&Math.abs(x+39.991-40)<1e-11,['El signo positivo indica ajuste con juego en el peor caso.'],'Jmin>0 ⇒ siempre existe juego');

add(11,9,'Ajuste indeterminado: máximos de juego y apriete',fit,1,
 'Un eje de diámetro nominal 40 mm tiene límites 39,970 y 39,990 mm. El agujero tiene límites 39,970 y 40,020 mm. Determina el juego máximo posible.',
 'Jmax=Dagujero,max−Deje,min','Jmax=40,020−39,970',40.020-39.970,'mm',
 x=>Math.abs(x+39.97-40.02)<1e-11,['Como puede existir también apriete, la clasificación global del ajuste es indeterminado.'],'El apriete máximo independiente es 39,990−39,970=0,020 mm');

add(12,9,'Ajuste inverso: obtener el diámetro mínimo del eje',fit,4,
 'El diámetro máximo del agujero es 40,010 mm y el juego máximo requerido es 30 µm. Determina la dimensión mínima del eje que garantiza ese juego extremo.',
 'Deje,min=Dagujero,max−Jmax','Deje,min=40,010−0,030',40.010-.030,'mm',
 x=>Math.abs(x+.03-40.010)<1e-11,['Convertir 30 µm en 0,030 mm antes del despeje.'],'Juego=Dagujero,max−Deje,min');

add(13,9,'Ajuste inverso: obtener el diámetro máximo del eje',fit,4,
 'El diámetro mínimo del agujero es 40,000 mm y el juego mínimo exigido es 10 µm. Halla la dimensión máxima del eje que cumple esa especificación.',
 'Deje,max=Dagujero,min−Jmin','Deje,max=40,000−0,010',40-.010,'mm',
 x=>Math.abs(x+.010-40)<1e-11,['Convertir micrómetros a milímetros.'],'Juego=Dagujero,min−Deje,max');

add(14,9,'Flexión de viga: reacción por carga distribuida',beam,3,
 'Una viga biapoyada de 6 m recibe una carga uniforme q=50 kN/m aplicada entre x=1 m y x=3 m, medida desde A. Obtén la reacción vertical en A (la resultante de 100 kN actúa en x=2 m).',
 'RA=(q·2m)·(L−2m)/L','RA=100000·(6−2)/6',100000*4/6,'N',
 x=>Math.abs(x*6-400000)<1e-7,['Equilibrio estático; apoyo A en x=0 y B en x=6 m; cargas positivas hacia abajo.'],'Momento en B: RA·6=100000·4');

add(15,9,'Flexión de viga: reacción complementaria del apoyo B',beam,3,
 'En la misma viga de 6 m, una carga repartida de 50 kN/m durante 2 m equivale a 100 kN aplicada a 2 m desde A. Calcula la reacción en el apoyo B.',
 'RB=W·a/L','RB=100000·2/6',100000*2/6,'N',
 x=>Math.abs(x*6-200000)<1e-7,['El momento de la resultante se calcula respecto a A.'],'RA+RB=100000 N');

add(16,9,'Flexión de viga: sección de momento máximo',beam,4,
 'Para la viga del problema 2, en la zona bajo carga uniformemente repartida el cortante está dado por V(x)=350000/3−50000x, en N. Halla la abscisa donde el momento alcanza su máximo.',
 'V(x)=dM/dx=0 ⇒ x=(350000/3)/50000','x=(350000/3)/50000',(350000/3)/50000,'m',
 x=>Math.abs(350000/3-50000*x)<1e-8,['Se verifica 1<x<3, dentro del tramo cargado.'],'V(xmax)=0');

add(17,9,'Flexión de viga: momento máximo con carga distribuida',beam,4,
 'En la viga del problema 2 la función en el tramo cargado es M(x)=−25000x²+(350000/3)x−25000 N·m. Evalúa su máximo en x=7/3 m.',
 'Mmax=M(7/3)','Mmax=−25000(7/3)²+(350000/3)(7/3)−25000',-25000*(7/3)**2+(350000/3)*(7/3)-25000,'N·m',
 x=>Math.abs(x-1000000/9)<1e-7,['La derivada segunda es −50000 N/m, por tanto corresponde a un máximo.'],'Mmax=1000000/9 N·m');

add(18,7,'Cercha por secciones: tracción en barra CF',struc,2,
 'Una cercha se ha resuelto por el método de secciones. En el nudo de estudio se tienen TCD=−6 kN y TCB=−6 kN, ambas con inclinación de 30°, y una fuerza exterior de 2 kN hacia abajo. Halla TCF por equilibrio vertical.',
 'TCF=−2−TCB·sen30°−TCD·sen30°','TCF=−2−(−6)·0,5−(−6)·0,5',-2-(-6)*.5-(-6)*.5,'kN',
 x=>Math.abs(x+2+(-6)*.5+(-6)*.5)<1e-12,['Signo positivo: esfuerzo axial de tracción en la barra CF.'],'ΣFy=0');

add(19,10,'Instalación monofásica: caída de tensión por ida y vuelta',house,1,
 'Un receptor de 4000 W alimentado a 220 V se conecta con 10 m de cable de cobre por conductor, sección 6 mm² y resistividad ρ=0,017 Ω·mm²/m. Determina la caída de tensión considerando ida y retorno.',
 'ΔU=I·(2ρL/S), I=P/U','ΔU=(4000/220)·(2·0,017·10/6)',(4000/220)*(2*.017*10/6),'V',
 x=>Math.abs(x*6*220-4000*2*.017*10)<1e-8,['No se incluye reactancia ni factor de potencia diferente de 1.'],'Rlínea=2ρL/S; ΔU=IR');

add(20,10,'Instalación monofásica: sección mínima por caída',house,1,
 'Un calentador de 10 A está a 30 m del cuadro y recibe 220 V monofásicos. Se permite una caída del 1 % y se usa cobre con ρ=0,017 Ω·mm²/m. Calcula la sección teórica mínima considerando ida y vuelta.',
 'S=2ρLI/ΔU','S=2·0,017·30·10/(0,01·220)',2*.017*30*10/(.01*220),'mm²',
 x=>Math.abs(x*(.01*220)-2*.017*30*10)<1e-10,['La sección normalizada comercial superior puede ser 6 mm², sujeto a las otras condiciones reglamentarias.'],'ΔU=2ρLI/S');

add(21,10,'Instalación: sección trifásica con coseno y rendimiento',house,2,
 'Un motor trifásico de 10 CV, ULL=220 V, cosφ=0,8, rendimiento η=0,91, longitud 100 m y caída admisible del 4 % alimenta una línea de cobre (ρ=0,017 Ω·mm²/m). Calcula la sección aproximada de la línea.',
 'I=Pútil/(√3·U·cosφ·η); S=√3ρLI/ΔU','I=(10·736)/(√3·220·0,8·0,91); S=√3·0,017·100·I/(0,04·220)',Math.sqrt(3)*.017*100*((10*736)/(Math.sqrt(3)*220*.8*.91))/(.04*220),'mm²',
 x=>Math.abs(x*(.04*220)-Math.sqrt(3)*.017*100*((10*736)/(Math.sqrt(3)*220*.8*.91)))<1e-9,['Tensión entre líneas y modelo resistivo simplificado; la selección de sección comercial requiere comprobaciones de intensidad, protección y normativa.'],'ΔU=√3ρLI/S');

add(22,11,'Control: criterio de Routh de cúbica con ganancia',aut,1,
 'La ecuación característica de un lazo de control es 2s³+7s²+3s+18K=0. Por la condición de Routh 7·3>2·18K y K>0, calcula el límite superior estricto de K para estabilidad.',
 'K< (a₂a₁)/(a₃·18)=21/36','Klim=7·3/(2·18)',7*3/(2*18),'sin unidad',
 x=>Math.abs(36*x-21)<1e-10&&x>0,['Estabilidad asintótica cuando 0<K<7/12; el extremo no es estable asintóticamente.'],'0<K<7/12');

add(23,13,'Sistema trifásico en triángulo: corriente de línea',phase,1,
 'Carga equilibrada en triángulo con ULL=110 V e impedancia de módulo 5 Ω por rama. Calcula el módulo de la corriente de línea; no se pide el ángulo fasorial.',
 'Ifase=ULL/|Z|; Ilinea=√3·Ifase','Ilinea=√3·110/5',Math.sqrt(3)*110/5,'A',
 x=>Math.abs(x/Math.sqrt(3)-110/5)<1e-10,['Carga equilibrada en triángulo; la corriente de línea desfasa 30° respecto de la fase.'],'Ilinea/Ifase=√3');

add(24,9,'Tracción: diámetro mínimo por alargamiento límite',ens,1,
 'Una barra de acero de 400 mm debe soportar 8500 kp con E=2,1·10⁶ kp/cm². Se exige ΔL≤0,050 mm. Calcula el diámetro mínimo uniforme de sección circular; convierte longitud y alargamiento a cm.',
 'ΔL=FL/(EA), A=πd²/4 ⇒ d=√[4FL/(πEΔL)]','d=√[4·8500·40/(π·2,1·10⁶·0,005)]',Math.sqrt(4*8500*40/(Math.PI*2.1e6*.005)),'cm',
 x=>Math.abs((8500*40)/(2.1e6*(Math.PI*x*x/4))-.005)<1e-10,['Errata del documento: el enunciado indica 50 milésimas de milímetro (0,050 mm), pero la solución usa 0,5 mm; se prioriza el enunciado y se señala el conflicto.'],'ΔL=FL/(EA); ε=ΔL/L');

export const AUDIT_EXCLUDED_MODELS=Object.freeze({15:'Reacción en B: mismo equilibrio de la viga ya representado por la reacción A',19:'Caída de tensión monofásica existente en caida10',22:'Criterio Routh-Hurwitz existente en routh11 y libro-f-b11',24:'Dimensionamiento de barra existente en dimension9'});
export const AUDITED_CASES=Object.freeze(R.filter(x=>!Object.hasOwn(AUDIT_EXCLUDED_MODELS,Number(x.id.slice(-3)))));
export const AUDITED_CASE_COUNT=AUDITED_CASES.length;
export const AUDITED_FAMILY_COUNT=new Set(AUDITED_CASES.map(x=>x.title)).size;
