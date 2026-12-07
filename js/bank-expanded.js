/* Ampliación didáctica TECHCALC. Casos NUEVOS generados por modelo.
 * No son transcripciones ni ejercicios documentales de los libros escaneados.
 * 32 familias x 7 situaciones = 224 fichas independientes de práctica.
 * Cada familia declara sus dos datos, ecuación, sustitución y verificación.
 */
const fmt=n=>Number(n.toPrecision(10)).toLocaleString('es-ES',{maximumFractionDigits:7});
const define=(block,title,xName,yName,xUnit,yUnit,x0,dx,y0,dy,unit,formula,expr,solve,back,level='Intermedio')=>
 ({block,title,xName,yName,xUnit,yUnit,x0,dx,y0,dy,unit,formula,expr,solve,back,level});
const F=[
 define(1,'Número de unos de una palabra binaria','Palabra de cuatro bits (valor decimal)','Longitud de palabra','sin unidad','bits',3,2,4,0,'bits','Peso de Hamming = suma de bits a 1','popcount({x})',x=>{let k=x%16,c=0;while(k){c+=k&1;k>>=1;}return c;},(x,y,r)=>r>=0&&r<=y),
 define(2,'Capacidad de un contador binario','Número de biestables','Estados reservados','bits','estados',3,1,1,0,'estados','Estados útiles = 2^n − reservados','2^{x} − {y}',(x,y)=>2**x-y,(x,y,r)=>r+y===2**x),
 define(3,'Resistencia total en serie','Resistencia R1','Resistencia R2','Ω','Ω',12,4,20,3,'Ω','Req = R1 + R2','{x} + {y}',(x,y)=>x+y,(x,y,r)=>r-x===y),
 define(3,'Equivalente de dos resistencias en paralelo','Resistencia R1','Resistencia R2','Ω','Ω',10,5,20,4,'Ω','Req = R1·R2/(R1+R2)','{x}·{y}/({x}+{y})',(x,y)=>x*y/(x+y),(x,y,r)=>Math.abs(1/r-1/x-1/y)<1e-8),
 define(3,'Potencia disipada por una resistencia','Intensidad','Resistencia','A','Ω',2,0.5,12,2,'W','P = I²·R','{x}² · {y}',(x,y)=>x*x*y,(x,y,r)=>Math.abs(r/(x*x)-y)<1e-8),
 define(3,'Carga eléctrica transportada','Intensidad','Tiempo','A','s',1.5,0.5,120,30,'C','Q = I·t','{x}·{y}',(x,y)=>x*y,(x,y,r)=>Math.abs(r/x-y)<1e-8),
 define(4,'Fuerza contraelectromotriz de motor CC','Tensión aplicada','Caída óhmica interna','V','V',90,15,3,1,'V','E = U − I·Ra','{x} − {y}',(x,y)=>x-y,(x,y,r)=>Math.abs(r+y-x)<1e-8),
 define(4,'Pérdida por efecto Joule en inducido','Corriente inducido','Resistencia del inducido','A','Ω',5,1.5,0.8,0.1,'W','Pcu = I²·Ra','{x}²·{y}',(x,y)=>x*x*y,(x,y,r)=>Math.abs(r/(x*x)-y)<1e-8),
 define(4,'Rendimiento energético de motor','Potencia útil','Potencia absorbida','W','W',350,50,500,75,'%','η = (Pútil/Pabs)·100','100·{x}/{y}',(x,y)=>100*x/y,(x,y,r)=>Math.abs(r*y/100-x)<1e-8),
 define(5,'Regla de la palanca: fracción de fase beta','Composición global C0','Composición de fase beta Cβ','%','%',30,3,80,1,'%','fβ = C0/Cβ · 100 (si Cα=0)','100·{x}/{y}',(x,y)=>100*x/y,(x,y,r)=>Math.abs(r*y/100-x)<1e-8),
 define(5,'Masa de elemento en aleación','Masa de aleación','Porcentaje en masa','kg','%',20,5,2,1,'kg','m_elemento = m_total·(%masa/100)','{x}·{y}/100',(x,y)=>x*y/100,(x,y,r)=>Math.abs(r*100/x-y)<1e-8),
 define(6,'Velocidad media de enfriamiento','Temperatura inicial','Temperatura final','°C','°C',850,15,450,10,'°C/min','Velocidad = (Ti−Tf)/20 min, en este caso','({x}−{y})/20',(x,y)=>(x-y)/20,(x,y,r)=>Math.abs(20*r+y-x)<1e-8),
 define(7,'Relación de transmisión de engranajes','Dientes rueda motriz','Dientes rueda conducida','dientes','dientes',16,2,48,3,'sin unidad','i = Zconducida/Zmotriz','{y}/{x}',(x,y)=>y/x,(x,y,r)=>Math.abs(r*x-y)<1e-8),
 define(7,'Velocidad angular a partir de rpm','Velocidad de giro','Segundos por minuto','rpm','s/min',600,150,60,0,'rad/s','ω = 2πn/60','2π·{x}/{y}',(x,y)=>2*Math.PI*x/y,(x,y,r)=>Math.abs(r*y/(2*Math.PI)-x)<1e-8),
 define(7,'Par de un eje a partir de potencia','Potencia transmitida','Velocidad angular','W','rad/s',900,150,30,4,'N·m','M = P/ω','{x}/{y}',(x,y)=>x/y,(x,y,r)=>Math.abs(r*y-x)<1e-8),
 define(7,'Velocidad lineal de una correa','Diámetro polea','Revoluciones por minuto','m','rpm',0.10,0.02,600,100,'m/s','v = π·D·n/60','π·{x}·{y}/60',(x,y)=>Math.PI*x*y/60,(x,y,r)=>Math.abs(r*60/(Math.PI*x)-y)<1e-8),
 define(8,'Fuerza de avance de cilindro hidráulico','Presión','Sección efectiva','bar','cm²',20,5,10,2,'N','F = 10·p(bar)·A(cm²)','10·{x}·{y}',(x,y)=>10*x*y,(x,y,r)=>Math.abs(r/(10*x)-y)<1e-8),
 define(8,'Caudal volumétrico','Volumen desplazado','Tiempo','L','s',12,3,10,2,'L/s','Q = V/t','{x}/{y}',(x,y)=>x/y,(x,y,r)=>Math.abs(r*y-x)<1e-8),
 define(8,'Potencia hidráulica ideal','Presión','Caudal','bar','L/min',50,10,12,3,'W','P = p(bar)·Q(L/min)·100/60','{x}·{y}·100/60',(x,y)=>x*y*100/60,(x,y,r)=>Math.abs(r*60/(100*x)-y)<1e-8),
 define(9,'Tensión normal de tracción','Fuerza axial','Sección','N','mm²',12000,1500,100,10,'MPa','σ = F/A; 1 N/mm²=1 MPa','{x}/{y}',(x,y)=>x/y,(x,y,r)=>Math.abs(r*y-x)<1e-8),
 define(9,'Deformación unitaria de probeta','Alargamiento','Longitud inicial','mm','mm',0.6,0.1,100,10,'%','ε(%) = ΔL/L0·100','100·{x}/{y}',(x,y)=>100*x/y,(x,y,r)=>Math.abs(r*y/100-x)<1e-8),
 define(9,'Módulo de Young experimental','Tensión normal','Deformación unitaria','MPa','sin unidad',100,20,0.001,0.0002,'MPa','E = σ/ε','{x}/{y}',(x,y)=>x/y,(x,y,r)=>Math.abs(r*y-x)<1e-8),
 define(10,'Energía consumida por receptor','Potencia','Tiempo de funcionamiento','kW','h',0.8,0.2,2,0.5,'kWh','E = P·t','{x}·{y}',(x,y)=>x*y,(x,y,r)=>Math.abs(r/x-y)<1e-8),
 define(10,'Coste variable de electricidad','Consumo','Precio unitario','kWh','€/kWh',120,25,0.14,0.01,'€','Coste = E·precio (sin impuestos ni fijos)','{x}·{y}',(x,y)=>x*y,(x,y,r)=>Math.abs(r/x-y)<1e-8),
 define(10,'Intensidad monofásica resistiva','Potencia activa','Tensión eficaz','W','V',1200,300,230,0,'A','I = P/U (cosφ=1)','{x}/{y}',(x,y)=>x/y,(x,y,r)=>Math.abs(r*y-x)<1e-8),
 define(11,'Ganancia en realimentación negativa','Ganancia directa K','Ganancia de retorno H','sin unidad','sin unidad',5,1,0.2,0.05,'sin unidad','T = K/(1+K·H)','{x}/(1+{x}·{y})',(x,y)=>x/(1+x*y),(x,y,r)=>Math.abs(r*(1+x*y)-x)<1e-8),
 define(11,'Error estacionario de posición tipo 0','Constante de posición Kp','Amplitud escalón','sin unidad','sin unidad',2,0.75,1,0,'sin unidad','e_ss = A/(1+Kp)','{y}/(1+{x})',(x,y)=>y/(1+x),(x,y,r)=>Math.abs(r*(1+x)-y)<1e-8),
 define(12,'Rendimiento térmico de máquina','Trabajo útil','Calor absorbido','kJ','kJ',250,30,500,40,'%','η = W/Qentrada ·100','100·{x}/{y}',(x,y)=>100*x/y,(x,y,r)=>Math.abs(r*y/100-x)<1e-8),
 define(12,'Calor sensible en calentamiento','Masa','Incremento de temperatura','kg','K',1.5,0.3,25,5,'kJ','Q=m·c·ΔT, con c=4,18 kJ/(kg·K)','{x}·4,18·{y}',(x,y)=>x*4.18*y,(x,y,r)=>Math.abs(r/(4.18*x)-y)<1e-8),
 define(12,'COP de máquina frigorífica','Calor retirado del foco frío','Trabajo suministrado','kJ','kJ',600,100,200,25,'sin unidad','COP = Qfrío/W','{x}/{y}',(x,y)=>x/y,(x,y,r)=>Math.abs(r*y-x)<1e-8),
 define(13,'Impedancia de circuito RL serie','Resistencia','Reactancia inductiva','Ω','Ω',12,3,5,2,'Ω','Z = √(R²+XL²)','√({x}²+{y}²)',(x,y)=>Math.hypot(x,y),(x,y,r)=>Math.abs(r*r-x*x-y*y)<1e-7),
 define(13,'Factor de potencia en RL serie','Resistencia','Reactancia inductiva','Ω','Ω',15,3,8,2,'sin unidad','cosφ = R/√(R²+XL²)','{x}/√({x}²+{y}²)',(x,y)=>x/Math.hypot(x,y),(x,y,r)=>Math.abs(r*Math.hypot(x,y)-x)<1e-8),
 define(13,'Velocidad síncrona de motor CA','Frecuencia eléctrica','Número de polos','Hz','polos',50,0,2,2,'rpm','ns = 120·f/P','120·{x}/{y}',(x,y)=>120*x/y,(x,y,r)=>Math.abs(r*y/120-x)<1e-8),
 define(13,'Deslizamiento porcentual del motor','Velocidad síncrona','Velocidad real','rpm','rpm',1500,0,1440,-7,'%','s(%) = (ns−n)/ns·100','100·({x}−{y})/{x}',(x,y)=>100*(x-y)/x,(x,y,r)=>Math.abs(x*(1-r/100)-y)<1e-8)
];
const rounds=7;
export const EXPANDED_CASES=Object.freeze(F.flatMap((f,k)=>Array.from({length:rounds},(_,i)=>{
 const x=Number((f.x0+i*f.dx).toPrecision(12)),y=Number((f.y0+i*f.dy).toPrecision(12));
 const answer=f.solve(x,y);
 if(!Number.isFinite(answer)||!f.back(x,y,answer))throw Error('Modelo no consistente: '+f.title+' caso '+i);
 const id='TC-NUEVO-'+String(k+1).padStart(2,'0')+'-'+String(i+1).padStart(2,'0');
 const subst=f.expr.replaceAll('{x}',fmt(x)).replaceAll('{y}',fmt(y));
 return Object.freeze({
  id,slug:'caso/'+id,kind:'verified-case',block:f.block,
  subject:f.title,title:f.title+' · situación '+(i+1),level:f.level,
  provenance:'CREACION_PROPIA',sourceType:'GENERADO_COMPROBADO',
  sourcePage:'Ampliación TECHCALC 2026 · modelo propio · familia '+(k+1),
  keywords:[f.title,'modelo propio','resuelto','fórmula','procedimiento','ejercicio'],
  statement:'En el contexto de '+f.title.toLowerCase()+', se conocen '+f.xName+' = '+fmt(x)+' '+f.xUnit+' y '+f.yName+' = '+fmt(y)+' '+f.yUnit+'. Calcula '+f.title.toLowerCase()+' y expresa el resultado en '+f.unit+'. Aplica exactamente la fórmula de esta ficha, incluidas sus constantes e hipótesis; justifica el procedimiento.',
  assumptions:['Modelo ideal especificado en la ficha. Las constantes, simplificaciones y condiciones adicionales quedan fijadas en la fórmula general.','Se emplean las unidades declaradas y no se extrapola a dimensionamiento real sin más datos.'],
  hints:['Identifica los dos valores y comprueba las unidades.','Escribe la relación física o matemática antes de sustituir.','Sustituye ambos valores sin redondear prematuramente.'],
  steps:[
   {title:'Identificar datos e incógnita',formula:f.xName+' = '+fmt(x)+' '+f.xUnit+'; '+f.yName+' = '+fmt(y)+' '+f.yUnit,description:'Se toman los valores suministrados en el enunciado y se comprueba su escala.'},
   {title:'Fórmula general',formula:f.formula,description:'Es el modelo adoptado en esta ficha y define la relación entre magnitudes.'},
   {title:'Sustituir los datos',formula:f.formula,substitution:subst,description:'Se reemplazan los símbolos por los valores y se conservan las unidades coherentes.'},
   {title:'Resolver',formula:subst,substitution:fmt(answer)+' '+f.unit,description:'Se desarrolla la operación aritmética indicada y se obtiene la magnitud buscada.'},
   {title:'Comprobación independiente de la sustitución',formula:'Relación inversa o identidad de conservación',substitution:'Comprobación numérica satisfactoria con los datos del enunciado.',description:'El resultado vuelve a satisfacer la identidad o relación inversa del modelo.'}
  ],
  answer,unit:f.unit,question:'Resultado de '+f.title.toLowerCase()+' ('+f.unit+')',
  tolerance:Math.max(1e-5,Math.abs(answer)*1e-4)
 });
})));
export const EXPANDED_FAMILIES=F.map((f,i)=>({id:i+1,block:f.block,title:f.title,count:rounds}));
export const EXPANDED_TOTAL=EXPANDED_CASES.length;
