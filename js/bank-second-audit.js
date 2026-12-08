/* Segunda auditoría: casos de fuentes originales del ZIP, contrastados con
 * PDFs que contienen texto y diagramas. Enunciados reformulados.
 * Datos de los documentos se mantienen; las erratas impresas se señalan.
 */
const PI=Math.PI, e=Math.exp, rad=d=>d*PI/180, fmt=n=>Number(n.toPrecision(10)).toLocaleString('es-ES',{maximumFractionDigits:7});
const P=2200,omega=2*PI*3000/60,r=.125,mu=.75,a=rad(145),b=rad(235);
const F=P/(omega*r),T0=F/2*(e(mu*a)+1)/(e(mu*a)-1);
const beltMore=2*T0*(e(mu*b)-1)/(e(mu*b)+1)*omega*r;
const Egen=100*24, Euse=(90+15+60)*8, exported=Egen-Euse;
const fuel=Egen*3600/(.25*12400*.9);
const profit=Euse*60*14-fuel*60*40+exported*60*3.5;
const cop=293/(293-268),heatCost=1.5e6/3600/cop*18;
const specs=[
 [1,7,'Correa con deslizamiento: diámetro de polea conducida',
 '0 Examenes de oposición/examenes_ opo_tecno/examen galicia 99.PDF','PDF p. 1 · problema 1a',
 'Una polea de 250 mm gira a 3000 rpm y se desea obtener 6000 rpm reales en la conducida; la relación entre velocidad real y teórica es 0,98. Calcula el diámetro de la polea conducida.',
 'D2=D1·n1·(1−s)/n2','D2=250·3000·0,98/6000',250*3000*.98/6000,'mm',
 x=>Math.abs(x*6000-250*3000*.98)<1e-8,'s=0,02 de pérdida de velocidad, no deslizamiento del 98 %; error terminológico de la fuente'],
 [2,7,'Correa sobre polea: relación de tensiones de Euler-Eytelwein',
 '0 Examenes de oposición/examenes_ opo_tecno/examen galicia 99.PDF','PDF p. 1 · problema 1b',
 'Una correa de cuero abraza una polea un ángulo de 145° y presenta coeficiente de rozamiento 0,75. Calcula la relación límite Ttensa/Tfloja.',
 'Ttensa/Tfloja=exp(μθ), θ en radianes','Ttensa/Tfloja=exp(0,75·145π/180)',e(mu*a),'adimensional',
 x=>Math.abs(Math.log(x)-mu*a)<1e-11,'Se comprueba ln(Ttensa/Tfloja)=μθ'],
 [3,7,'Transmisión por correa: tensión inicial necesaria',
 '0 Examenes de oposición/examenes_ opo_tecno/examen galicia 99.PDF','PDF pp. 1–2 · problema 1b',
 'La polea motriz de diámetro 250 mm gira a 3000 rpm y transmite 2,2 kW. La correa tiene μ=0,75 y abraza 145°. Calcula la tensión inicial T0, definida como la media de las tensiones de sus ramales.',
 'ΔT=P/(ωr); q=exp(μθ); T0=(ΔT/2)(q+1)/(q−1)',
 'ΔT=2200/[(2π·3000/60)·0,125]; T0=ΔT/2·[exp(0,75·145π/180)+1]/[exp(0,75·145π/180)−1]',T0,'N',
 x=>Math.abs((2*x*(e(mu*a)-1)/(e(mu*a)+1))*omega*r-P)<1e-7,'El documento calcula P con radio de 61,25 mm aunque la polea motriz tiene 125 mm; aquí se aplica el radio motriz correcto'],
 [4,7,'Transmisión por correa cruzada: potencia con nuevo ángulo de contacto',
 '0 Examenes de oposición/examenes_ opo_tecno/examen galicia 99.PDF','PDF pp. 1–2 · problema 1c',
 'Manteniendo la tensión inicial del caso con 2,2 kW, diámetro motriz de 250 mm, 3000 rpm, μ=0,75 y contacto 145°, se cruza la correa y el contacto pasa a 235°. Halla la nueva potencia máxima transmisible sin cambiar T0.',
 'P2=2T0·[exp(μθ2)−1]/[exp(μθ2)+1]·ωr',
 'P2=2·T0·[exp(0,75·235π/180)−1]/[exp(0,75·235π/180)+1]·(2π·3000/60)·0,125',beltMore,'W',
 x=>Math.abs(x/(omega*r)-2*T0*(e(mu*b)-1)/(e(mu*b)+1))<1e-10,'El radio se mantiene coherente en ambos casos; potencia aproximada 2,713 kW'],
 [5,13,'Arranque estrella-triángulo: corriente de línea de arranque',
 'Teoría problemas temario.com/problemas de motores de corriente alterna.PDF','PDF p. 4 · problema 5c',
 'Un motor asíncrono que funciona en triángulo absorbe 40 A nominales y en arranque directo toma seis veces esa intensidad. Con un arrancador estrella-triángulo ideal, calcula la corriente de línea absorbida en el arranque en estrella.',
 'IYD=ID/3; ID=6·In','IYD=(6·40)/3',6*40/3,'A',
 x=>Math.abs(3*x-240)<1e-10,'Arranque al mismo voltaje de línea, impedancia de fase constante; no confundir intensidad de fase y línea'],
 [6,13,'Arranque estrella-triángulo: reducción de par motor',
 'Teoría problemas temario.com/problemas de motores de corriente alterna.PDF','PDF p. 4 · problema 5c',
 'El par de arranque en triángulo de un motor es de 90 N·m. Si se emplea arrancador estrella-triángulo al mismo voltaje de línea, determina el par teórico de arranque en estrella.',
 'MY=MΔ/3','MY=90/3',90/3,'N·m',
 x=>Math.abs(x*3-90)<1e-10,'El par es proporcional al cuadrado de la tensión por fase; simplificación para impedancia equivalente constante'],
 [7,10,'Cogeneración: excedente eléctrico diario vendido',
 '0 Examenes de oposición/examenes_ opo_tecno/examen galicia 99.PDF','PDF p. 6 · problema 4',
 'Una instalación produce 100 kW durante 24 horas. El edificio consume 90 kW ocho horas, 15 kW ocho horas y 60 kW las ocho horas restantes. Determina el excedente neto de energía eléctrica diario.',
 'Eexcedente=Pg·24−Σ(Pi·ti)','Eexcedente=100·24−(90·8+15·8+60·8)',exported,'kWh/día',
 x=>Math.abs(x+Euse-Egen)<1e-10,'Se asume balance neto de energía diario, sin almacenamiento ni limitación de exportación'],
 [8,12,'Cogeneración: consumo diario volumétrico de combustible',
 '0 Examenes de oposición/examenes_ opo_tecno/examen galicia 99.PDF','PDF pp. 6–7 · problema 4d',
 'Una instalación de cogeneración produce 100 kW eléctricos durante 24 h con rendimiento eléctrico 25 %. El combustible tiene poder calorífico 12400 kJ/kg y densidad 0,9 kg/litro. Halla los litros consumidos por día.',
 'V=P·t·3600/(η·PCI·ρ)','V=100·24·3600/(0,25·12400·0,9)',fuel,'litros/día',
 x=>Math.abs(x*.25*12400*.9-Egen*3600)<1e-6,'Se señalan unidades consistentes: kW·h se convierten en 3600 kJ; la fuente cambia por error 3096,8 por 30968,8 en una línea'],
 [9,10,'Cogeneración: balance económico bimestral',
 '0 Examenes de oposición/examenes_ opo_tecno/examen galicia 99.PDF','PDF pp. 6–7 · problema 4e',
 'Durante 60 días, un edificio consumiría 1320 kWh/día a 14 pts/kWh. La cogeneración genera 2400 kWh/día, vende el excedente a 3,5 pts/kWh y consume combustible valorado a 40 pts/litro, a razón de unos 3096,77 litros/día. Calcula el ahorro neto bimestral en pesetas.',
 'Ahorro=Coste_sin−Coste_combustible+Ingresos_venta',
 'Ahorro=1320·60·14−[2400·3600/(0,25·12400·0,9)]·60·40+(2400−1320)·60·3,5',profit,'pts',
 x=>Math.abs(x-(Euse*60*14-fuel*60*40+exported*60*3.5))<1e-6,'El signo negativo indica sobrecoste; la fuente contiene una errata al escribir 30968,8 L/día en lugar de 3096,8'],
 [10,12,'Bomba de calor Carnot: consumo eléctrico y coste diario',
 'Teoría problemas temario.com/problemas de maquinas termicas.PDF','PDF pp. 4–5 · problema 5',
 'Una vivienda demanda 1,5·10⁶ kJ de calor por día, se mantiene a 20 °C y el exterior está a −5 °C. Suponiendo bomba de calor reversible y precio 18 pts/kWh, calcula el coste mínimo de electricidad al día.',
 'COPcalor=Th/(Th−Tc); Coste=Qcalor/(3600·COP)·precio',
 'COP=293/(293−268)=11,72; Coste=(1500000/3600/11,72)·18',heatCost,'pts/día',
 x=>Math.abs(x/18*3600*cop-1.5e6)<1e-6,'Kelvin y COP de calefacción, no el COP frigorífico; diferencia teórica frente a resistencias'],
 [11,1,'Control de potencia: función lógica de segundo generador',
 'Electrónica digital. Problemas resueltos II.pdf','PDF pp. 3–5 · problema 3',
 'Tres motores eléctricos consumen 5, 10 y 15 kW y un primer generador soporta 15 kW. Cada motor puede estar apagado (0) o encendido (1). Un segundo generador se conecta cuando la suma de potencias supera 15 kW. Halla cuántas de las ocho combinaciones hacen G=1.',
 'G=A·C+B·C=C·(A+B); Σm(3,5,7) bajo el orden de entradas usado',
 'Combinaciones con C=1 y (A=1 o B=1): (1,0,1),(0,1,1),(1,1,1)',3,'combinaciones',
 x=>x===3,'Salida G=1 solo en tres combinaciones; no se necesita el segundo generador para A+B=15 kW']
];
export const SECOND_AUDIT_CASES=Object.freeze(specs.map(([n,block,title,file,loc,statement,formula,substitution,answer,unit,verify,note])=>{
 if(!Number.isFinite(answer)||!verify(answer))throw Error('Control fallido '+title);
 const id='TC-SEG-'+String(n).padStart(3,'0');
 return Object.freeze({id,slug:'caso/'+id,kind:'verified-case',block,subject:title,title,level:'Avanzado',
 provenance:'REFERENCIA_DOCUMENTAL',sourceType:'ORIGINAL_REFORMULADO',
 sourcePage:'ZIP ++EJERCICIOS · '+file+' · '+loc,keywords:[title,file,'auditoría de modelos','fuente documental'],
 statement,assumptions:[note,'Datos de la fuente original; enunciado reformulado y comprobación recalculada.'],
 hints:['Identifica las condiciones, magnitudes y conversiones de unidades.','Escribe la fórmula general y comprueba su dominio físico.','Sustituye los valores sin redondear prematuramente.'],
 steps:[
 {title:'Datos e incógnita',formula:'Enunciado y modelo físico',description:statement},
 {title:'Fórmula general',formula,description:'Modelo extraído y contrastado con el documento indicado.'},
 {title:'Sustitución',formula,substitution,description:'Uso coherente de unidades y constantes.'},
 {title:'Resultado numérico',formula:substitution,substitution:fmt(answer)+' '+unit,description:'Cálculo con precisión interna suficiente.'},
 {title:'Comprobación de coherencia',formula:note,substitution:'Identidad de control comprobada',description:'Revisión física y de las erratas de la fuente.'}
 ],answer,unit,question:title+' ('+unit+')',tolerance:Math.max(1e-5,Math.abs(answer)*1e-4)});
}));
export const SECOND_AUDIT_COUNT=SECOND_AUDIT_CASES.length;
