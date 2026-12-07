// Resolución por magnitudes conocidas: no sustituye los modelos avanzados originales.
import {esc} from './view.js';
import {multiplyExplanation,balanceExplanation,buildTeachingStep,renderTeaching} from './pedagogy.js';
import {EXAMPLE_DATA} from './problem-examples.js';
import {parseBoolean,evalAst,truthTable,canonical,parseIndices,minimizeBoolean} from './logic.js';
import {compileNetwork,evaluateNetwork,tableNetwork} from './network.js';
import {simulateWave} from './digital2.js';
import {dcNodes} from './electric3.js';


const eq=(a,b,c, forward, inverseA, inverseB)=>[
  {out:c,need:[a,b],fn:([x,y])=>forward(x,y)},
  {out:a,need:[c,b],fn:([z,y])=>inverseA(z,y)},
  {out:b,need:[c,a],fn:([z,x])=>inverseB(z,x)},
];
const mul=(a,b,c)=>eq(a,b,c,(x,y)=>x*y,(z,y)=>y===0?null:z/y,(z,x)=>x===0?null:z/x).map((rule,i)=>({...rule,edu:multiplyExplanation(a,b,c)[i].edu}));
// Relación general: producto(izquierda) = factor × producto(derecha).
const balance=(left,right,factor=1)=>{
 const product=(values)=>values.reduce((p,v)=>p*v,1);
 const education=balanceExplanation(left,right,factor);
 return [...left.map(key=>({out:key,edu:education.find(e=>e.out===key)?.edu,need:[...left.filter(k=>k!==key),...right],fn:(values)=>{
  const leftOthers=product(values.slice(0,left.length-1));
  return leftOthers===0?null:factor*product(values.slice(left.length-1))/leftOthers;
 }})),...right.map(key=>({out:key,edu:education.find(e=>e.out===key)?.edu,need:[...left,...right.filter(k=>k!==key)],fn:(values)=>{
  const others=product(values.slice(left.length));
  return others===0?null:product(values.slice(0,left.length))/(factor*others);
 }}))];
};
const PI=Math.PI;
const SCHEMAS={

 raices4:{
  title:'Ecuación cuadrática y raíces reales',
  vars:{a:['Coeficiente cuadrático a','adimensional'],b:['Coeficiente lineal b','adimensional'],c:['Término independiente c','adimensional'],D:['Discriminante','adimensional'],x1:['Raíz real menor','adimensional'],x2:['Raíz real mayor','adimensional']},
  rules:[
   {out:'D',need:['a','b','c'],fn:([a,b,c])=>b*b-4*a*c},
   {out:'b',need:['a','x1','x2'],fn:([a,x,y])=>-a*(x+y)},
   {out:'c',need:['a','x1','x2'],fn:([a,x,y])=>a*x*y},
   {out:'a',need:['b','x1','x2'],fn:([b,x,y])=>x+y===0?null:-b/(x+y)},
   {out:'a',need:['c','x1','x2'],fn:([c,x,y])=>x*y===0?null:c/(x*y)},
   {out:'c',need:['a','b','x1'],fn:([a,b,x])=>-a*x*x-b*x},
   {out:'c',need:['a','b','x2'],fn:([a,b,x])=>-a*x*x-b*x},
   {out:'b',need:['a','c','x1'],fn:([a,c,x])=>x===0?null:-(a*x*x+c)/x},
   {out:'b',need:['a','c','x2'],fn:([a,c,x])=>x===0?null:-(a*x*x+c)/x},
   {out:'a',need:['b','c','x1'],fn:([b,c,x])=>x===0?null:-(b*x+c)/(x*x)},
   {out:'a',need:['b','c','x2'],fn:([b,c,x])=>x===0?null:-(b*x+c)/(x*x)},
   {out:'x1',need:['a','b','D'],fn:([a,b,d])=>a===0||d<0?null:Math.min((-b-Math.sqrt(d))/(2*a),(-b+Math.sqrt(d))/(2*a))},
   {out:'x2',need:['a','b','D'],fn:([a,b,d])=>a===0||d<0?null:Math.max((-b-Math.sqrt(d))/(2*a),(-b+Math.sqrt(d))/(2*a))}],
  note:'Ecuación a·x²+b·x+c=0 con a≠0. D<0 no permite raíces reales; una raíz aislada no siempre determina los coeficientes.'
 },
 rlc13:{
  title:'Circuito RLC serie ideal',
  variants:{
   RLC:{
    title:'RLC serie con bobina y condensador',
    vars:{U:['Tensión eficaz','V'],I:['Intensidad eficaz','A'],R:['Resistencia','Ω'],f:['Frecuencia','Hz'],L:['Inductancia','mH'],C:['Capacidad','µF'],XL:['Reactancia inductiva','Ω'],XC:['Reactancia capacitiva','Ω'],X:['Reactancia neta firmada','Ω'],Z:['Módulo de impedancia','Ω'],phi:['Ángulo de fase','rad'],P:['Potencia activa','W'],Q:['Potencia reactiva firmada','var'],S:['Potencia aparente','VA']},
    rules:[
     ...eq('f','L','XL',(f,l)=>2*PI*f*l/1000,(x,l)=>l===0?null:x*1000/(2*PI*l),(x,f)=>f===0?null:x*1000/(2*PI*f)),
     {out:'XC',need:['f','C'],fn:([f,c])=>f*c===0?null:1e6/(2*PI*f*c)},
     {out:'f',need:['XC','C'],fn:([x,c])=>x*c===0?null:1e6/(2*PI*x*c)},
     {out:'C',need:['XC','f'],fn:([x,f])=>x*f===0?null:1e6/(2*PI*x*f)},
     {out:'X',need:['XL','XC'],fn:([l,c])=>l-c},
     {out:'XL',need:['X','XC'],fn:([x,c])=>x+c},
     {out:'XC',need:['XL','X'],fn:([l,x])=>l-x},
     {out:'Z',need:['R','X'],fn:([r,x])=>Math.hypot(r,x)},
     {out:'R',need:['Z','X'],fn:([z,x])=>z*z>=x*x?Math.sqrt(z*z-x*x):null},
     {out:'phi',need:['R','X'],fn:([r,x])=>Math.atan2(x,r)},
     {out:'X',need:['R','phi'],fn:([r,p])=>r*Math.tan(p)},
     ...mul('Z','I','U'),...mul('I','I','I2'),...mul('I2','R','P'),...mul('I2','X','Q'),...mul('U','I','S')],
    hidden:['I2'],positive:['R','f','L','C','XL','XC','Z'],nonnegative:['I','U','S','P'],
    note:'Serie con bobina y condensador presentes y C>0; Q firmada, Z=√(R²+X²). No tratar C=0 como condensador cortocircuitado.'
   },
   RL:{
    title:'RL serie sin condensador',
    vars:{U:['Tensión eficaz','V'],I:['Intensidad eficaz','A'],R:['Resistencia','Ω'],f:['Frecuencia','Hz'],L:['Inductancia','mH'],XL:['Reactancia inductiva','Ω'],Z:['Módulo de impedancia','Ω'],phi:['Ángulo de fase','rad'],P:['Potencia activa','W'],Q:['Potencia reactiva','var'],S:['Potencia aparente','VA']},
    rules:[
     ...eq('f','L','XL',(f,l)=>2*PI*f*l/1000,(x,l)=>l===0?null:x*1000/(2*PI*l),(x,f)=>f===0?null:x*1000/(2*PI*f)),
     {out:'Z',need:['R','XL'],fn:([r,x])=>Math.hypot(r,x)},
     {out:'R',need:['Z','XL'],fn:([z,x])=>z*z>=x*x?Math.sqrt(z*z-x*x):null},
     {out:'XL',need:['Z','R'],fn:([z,r])=>z*z>=r*r?Math.sqrt(z*z-r*r):null},
     {out:'phi',need:['R','XL'],fn:([r,x])=>Math.atan2(x,r)},
     {out:'XL',need:['R','phi'],fn:([r,p])=>r*Math.tan(p)},
     ...mul('Z','I','U'),{out:'P',need:['I','R'],fn:([i,r])=>i*i*r},{out:'R',need:['P','I'],fn:([p,i])=>i===0?null:p/(i*i)},
     {out:'Q',need:['I','XL'],fn:([i,x])=>i*i*x},{out:'XL',need:['Q','I'],fn:([q,i])=>i===0?null:q/(i*i)},
     ...mul('U','I','S')],
    positive:['R','f','L','Z'],nonnegative:['XL','I','U','S','P','Q'],
    note:'RL serie ideal: impedancia R+jXL, sin componente capacitiva.'
   },
   RC:{
    title:'RC serie sin bobina',
    vars:{U:['Tensión eficaz','V'],I:['Intensidad eficaz','A'],R:['Resistencia','Ω'],f:['Frecuencia','Hz'],C:['Capacidad','µF'],XC:['Reactancia capacitiva','Ω'],Z:['Módulo de impedancia','Ω'],phi:['Ángulo de fase','rad'],P:['Potencia activa','W'],Q:['Potencia reactiva firmada','var'],S:['Potencia aparente','VA']},
    rules:[
     {out:'XC',need:['f','C'],fn:([f,c])=>f*c===0?null:1e6/(2*PI*f*c)},
     {out:'f',need:['XC','C'],fn:([x,c])=>x*c===0?null:1e6/(2*PI*x*c)},
     {out:'C',need:['XC','f'],fn:([x,f])=>x*f===0?null:1e6/(2*PI*x*f)},
     {out:'Z',need:['R','XC'],fn:([r,x])=>Math.hypot(r,x)},
     {out:'R',need:['Z','XC'],fn:([z,x])=>z*z>=x*x?Math.sqrt(z*z-x*x):null},
     {out:'XC',need:['Z','R'],fn:([z,r])=>z*z>=r*r?Math.sqrt(z*z-r*r):null},
     {out:'phi',need:['R','XC'],fn:([r,x])=>-Math.atan2(x,r)},
     {out:'XC',need:['R','phi'],fn:([r,p])=>-r*Math.tan(p)},
     ...mul('Z','I','U'),{out:'P',need:['I','R'],fn:([i,r])=>i*i*r},
     {out:'R',need:['P','I'],fn:([p,i])=>i===0?null:p/(i*i)},
     {out:'Q',need:['I','XC'],fn:([i,x])=>-i*i*x},
     {out:'XC',need:['Q','I'],fn:([q,i])=>i===0?null:-q/(i*i)},
     ...mul('U','I','S')],
    positive:['R','f','C','XC','Z'],nonnegative:['I','U','S','P'],
    note:'RC serie ideal: impedancia R−jXC, Q<0. C=0 no representa un condensador presente.'
   }
  },defaultVariant:'RLC'
 },

 resistencias3:{
  title:'Asociación de resistencias y potencia',
  variants:{
   serie:{
    title:'Tres resistencias en serie',
    vars:{R1:['Resistencia 1','Ω'],R2:['Resistencia 2','Ω'],R3:['Resistencia 3','Ω'],Req:['Resistencia equivalente','Ω'],U:['Tensión total','V'],I:['Intensidad común','A'],P:['Potencia total','W']},
    rules:[
     {out:'Req',need:['R1','R2','R3'],fn:([a,b,c])=>a+b+c},
     {out:'R1',need:['Req','R2','R3'],fn:([r,b,c])=>r-b-c},
     {out:'R2',need:['Req','R1','R3'],fn:([r,a,c])=>r-a-c},
     {out:'R3',need:['Req','R1','R2'],fn:([r,a,b])=>r-a-b},
     ...mul('Req','I','U'),...mul('U','I','P')],
    positive:['R1','R2','R3','Req'],nonnegative:['I','U','P'],
    note:'Tres resistencias idealmente en serie; pueden combinarse otros grupos con una resistencia equivalente conocida.'
   },
   paralelo:{
    title:'Tres resistencias en paralelo',
    vars:{R1:['Resistencia 1','Ω'],R2:['Resistencia 2','Ω'],R3:['Resistencia 3','Ω'],Req:['Resistencia equivalente','Ω'],U:['Tensión común','V'],I:['Intensidad total','A'],P:['Potencia total','W']},
    rules:[
     {out:'Req',need:['R1','R2','R3'],fn:([a,b,c])=>1/(1/a+1/b+1/c)},
     {out:'R1',need:['Req','R2','R3'],fn:([r,b,c])=>1/r-1/b-1/c>0?1/(1/r-1/b-1/c):null},
     {out:'R2',need:['Req','R1','R3'],fn:([r,a,c])=>1/r-1/a-1/c>0?1/(1/r-1/a-1/c):null},
     {out:'R3',need:['Req','R1','R2'],fn:([r,a,b])=>1/r-1/a-1/b>0?1/(1/r-1/a-1/b):null},
     ...mul('Req','I','U'),...mul('U','I','P')],
    positive:['R1','R2','R3','Req'],nonnegative:['I','U','P'],
    note:'Tres resistencias en paralelo. Se asumen resistencias positivas y alimentación ideal.'
   }
  },defaultVariant:'serie'
 },
 mallas3:{
  title:'Dos mallas acopladas con resistencia común',
  vars:{R1:['Resistencia propia malla 1','Ω'],R2:['Resistencia propia malla 2','Ω'],Rc:['Resistencia común','Ω'],E1:['FEM firmada malla 1','V'],E2:['FEM firmada malla 2','V'],I1:['Intensidad malla 1','A'],I2:['Intensidad malla 2','A'],Ic:['Intensidad rama común','A']},
  rules:[
   {out:'I1',need:['R1','R2','Rc','E1','E2'],fn:([r,s,c,e,f])=>{const det=(r+c)*(s+c)-c*c;return det===0?null:(e*(s+c)+c*f)/det}},
   {out:'I2',need:['R1','R2','Rc','E1','E2'],fn:([r,s,c,e,f])=>{const det=(r+c)*(s+c)-c*c;return det===0?null:(f*(r+c)+c*e)/det}},
   {out:'E1',need:['R1','Rc','I1','I2'],fn:([r,c,i,j])=>(r+c)*i-c*j},
   {out:'E2',need:['R2','Rc','I1','I2'],fn:([r,c,i,j])=>(r+c)*j-c*i},
   {out:'R1',need:['E1','Rc','I1','I2'],fn:([e,c,i,j])=>i===0?null:(e-c*(i-j))/i},
   {out:'R2',need:['E2','Rc','I1','I2'],fn:([e,c,i,j])=>j===0?null:(e-c*(j-i))/j},
   {out:'Rc',need:['E1','R1','I1','I2'],fn:([e,r,i,j])=>i===j?null:(e-r*i)/(i-j)},
   {out:'Rc',need:['E2','R2','I1','I2'],fn:([e,r,i,j])=>j===i?null:(e-r*j)/(j-i)},
   {out:'Ic',need:['I1','I2'],fn:([i,j])=>i-j},
   {out:'I1',need:['Ic','I2'],fn:([c,i])=>c+i},
   {out:'I2',need:['Ic','I1'],fn:([c,i])=>i-c}],
  nonnegative:['R1','R2','Rc'],
  note:'Mallas horarias: (R1+Rc)I1−RcI2=E1 y (R2+Rc)I2−RcI1=E2. FEM y corrientes son firmadas.'
 },
 equivalentes3:{
  title:'Redes estrella-triángulo y Thévenin',
  variants:{
   estrella:{
    title:'Estrella (Y) → triángulo (Δ)',
    vars:{Ra:['Brazo estrella A','Ω'],Rb:['Brazo estrella B','Ω'],Rc:['Brazo estrella C','Ω'],Rab:['Lado triángulo AB','Ω'],Rbc:['Lado triángulo BC','Ω'],Rca:['Lado triángulo CA','Ω']},
    rules:[
     {out:'Rab',need:['Ra','Rb','Rc'],fn:([a,b,c])=>a+b+a*b/c},
     {out:'Rbc',need:['Ra','Rb','Rc'],fn:([a,b,c])=>b+c+b*c/a},
     {out:'Rca',need:['Ra','Rb','Rc'],fn:([a,b,c])=>c+a+c*a/b},
     ...[
       {out:'Ra',need:['Rab','Rbc','Rca'],fn:([a,b,c])=>a*c/(a+b+c)},
       {out:'Rb',need:['Rab','Rbc','Rca'],fn:([a,b,c])=>a*b/(a+b+c)},
       {out:'Rc',need:['Rab','Rbc','Rca'],fn:([a,b,c])=>b*c/(a+b+c)}
     ]],
    positive:['Ra','Rb','Rc','Rab','Rbc','Rca'],
    note:'Transformación exacta de red resistiva con tres nodos A, B y C.'
   },
   triangulo:{
    title:'Triángulo (Δ) → estrella (Y)',
    vars:{Ra:['Brazo estrella A','Ω'],Rb:['Brazo estrella B','Ω'],Rc:['Brazo estrella C','Ω'],Rab:['Lado triángulo AB','Ω'],Rbc:['Lado triángulo BC','Ω'],Rca:['Lado triángulo CA','Ω']},
    rules:[
     {out:'Ra',need:['Rab','Rbc','Rca'],fn:([a,b,c])=>a*c/(a+b+c)},
     {out:'Rb',need:['Rab','Rbc','Rca'],fn:([a,b,c])=>a*b/(a+b+c)},
     {out:'Rc',need:['Rab','Rbc','Rca'],fn:([a,b,c])=>b*c/(a+b+c)},
     {out:'Rab',need:['Ra','Rb','Rc'],fn:([a,b,c])=>a+b+a*b/c},
     {out:'Rbc',need:['Ra','Rb','Rc'],fn:([a,b,c])=>b+c+b*c/a},
     {out:'Rca',need:['Ra','Rb','Rc'],fn:([a,b,c])=>c+a+c*a/b}],
    positive:['Ra','Rb','Rc','Rab','Rbc','Rca'],
    note:'Las tres resistencias del triángulo o estrella determinan unívocamente las otras tres.'
   },
   thevenin:{
    title:'Carga sobre equivalente Thévenin',
    vars:{Vth:['Tensión de Thévenin','V'],Rth:['Resistencia de Thévenin','Ω'],Rl:['Resistencia de carga','Ω'],I:['Corriente de carga','A'],Vload:['Tensión de carga','V'],Pload:['Potencia en carga','W']},
    rules:[
     {out:'Vth',need:['I','Rth','Rl'],fn:([i,r,l])=>i*(r+l)},
     {out:'I',need:['Vth','Rth','Rl'],fn:([v,r,l])=>r+l===0?null:v/(r+l)},
     {out:'Rth',need:['Vth','I','Rl'],fn:([v,i,l])=>i===0?null:v/i-l},
     {out:'Rl',need:['Vth','I','Rth'],fn:([v,i,r])=>i===0?null:v/i-r},
     ...mul('I','Rl','Vload'),...mul('I','Vload','Pload')],
    positive:['Rth','Rl'],nonnegative:['Vth','I','Vload','Pload'],
    note:'Solo una red previamente reducida a Thévenin, no un cálculo automático desde una red arbitraria.'
   }
  },defaultVariant:'thevenin'
 },

 cilindro8:{
  title:'Cilindro neumático o hidráulico de doble efecto',
  vars:{D:['Diámetro de pistón','mm'],d:['Diámetro de vástago','mm'],A:['Área de pistón','mm²'],Ar:['Área anular','mm²'],stroke:['Carrera','mm'],p:['Presión de alimentación','bar'],back:['Contrapresión','bar'],spring:['Fuerza opuesta de muelle','N'],eta:['Rendimiento','adimensional'],Fadv:['Fuerza neta de avance','N'],Fret:['Fuerza neta de retroceso','N'],Vadv:['Volumen de avance','cm³'],Vret:['Volumen de retroceso','cm³']},
  rules:[
   {out:'A',need:['D'],fn:([d])=>PI*d*d/4},
   {out:'D',need:['A'],fn:([a])=>a>=0?Math.sqrt(4*a/PI):null},
   {out:'Ar',need:['A','d'],fn:([a,d])=>a-PI*d*d/4},
   {out:'d',need:['A','Ar'],fn:([a,r])=>a>=r?Math.sqrt(4*(a-r)/PI):null},
   {out:'A',need:['Ar','d'],fn:([r,d])=>r+PI*d*d/4},
   ...eq('A','stroke','Vadv',(a,l)=>a*l/1000,(v,l)=>l===0?null:v*1000/l,(v,a)=>a===0?null:v*1000/a),
   ...eq('Ar','stroke','Vret',(a,l)=>a*l/1000,(v,l)=>l===0?null:v*1000/l,(v,a)=>a===0?null:v*1000/a),
   // Invertir el empuje sin exigir conocer primero el diámetro: área=A=πD²/4, área anular=A−πd²/4.
   {out:'A',need:['Fadv','p','back','d','spring','eta'],fn:([F,p,b,d,s,e])=>{
    const dif=p-b;return e===0||Math.abs(dif)<1e-12?null:(F/e+s-0.1*b*PI*d*d/4)/(0.1*dif);
   }},
   // Con contrapresión nula, el vástago no interviene en la fuerza de avance.
   {out:'A',need:['Fadv','p','back','spring','eta'],fn:([F,p,b,s,e])=>b===0&&p!==0&&e!==0?(F/e+s)/(0.1*p):null},
   {out:'Ar',need:['Fret','p','back','d','spring','eta'],fn:([F,p,b,d,s,e])=>{
    const dif=p-b;return e===0||Math.abs(dif)<1e-12?null:(F/e+s+0.1*b*PI*d*d/4)/(0.1*dif);
   }},
   {out:'A',need:['Fadv','p','back','Ar','spring','eta'],fn:([F,p,b,Ar,s,e])=>e===0||p===0?null:(F/e+0.1*b*Ar+s)/(0.1*p)},
   {out:'Ar',need:['Fadv','p','back','A','spring','eta'],fn:([F,p,b,A,s,e])=>e===0||b===0?null:(0.1*p*A-s-F/e)/(0.1*b)},
   {out:'A',need:['Fret','p','back','Ar','spring','eta'],fn:([F,p,b,Ar,s,e])=>e===0||b===0?null:(0.1*p*Ar-s-F/e)/(0.1*b)},
   {out:'Ar',need:['Fret','p','back','A','spring','eta'],fn:([F,p,b,A,s,e])=>e===0||p===0?null:(F/e+0.1*b*A+s)/(0.1*p)},
   {out:'Fadv',need:['p','A','back','Ar','spring','eta'],fn:([p,A,b,Ar,f,e])=>e*(.1*p*A-.1*b*Ar-f)},
   {out:'Fret',need:['p','A','back','Ar','spring','eta'],fn:([p,A,b,Ar,f,e])=>e*(.1*p*Ar-.1*b*A-f)},
   {out:'p',need:['Fadv','A','back','Ar','spring','eta'],fn:([F,A,b,Ar,f,e])=>A===0||e===0?null:(F/e+0.1*b*Ar+f)/(.1*A)},
   {out:'back',need:['Fadv','A','p','Ar','spring','eta'],fn:([F,A,p,Ar,f,e])=>Ar===0||e===0?null:(.1*p*A-f-F/e)/(.1*Ar)},
   {out:'spring',need:['Fadv','A','p','Ar','back','eta'],fn:([F,A,p,Ar,b,e])=>e===0?null:.1*p*A-.1*b*Ar-F/e},
   {out:'eta',need:['Fadv','A','p','Ar','back','spring'],fn:([F,A,p,Ar,b,f])=>.1*p*A-.1*b*Ar-f===0?null:F/(.1*p*A-.1*b*Ar-f)}
  ],positive:['D','A','Ar','stroke','eta'],nonnegative:['d','p','back','spring','Vadv','Vret'],fractions:['eta'],
  note:'Áreas circulares, presiones manométricas, eficacia aplicada a fuerza neta; exige diámetro vástago menor que pistón.'
 },
 motorcc4:{
  title:'Motor de corriente continua',
  variants:{
   serie:{
    title:'Excitación serie',
    vars:{U:['Tensión inducido','V'],Ia:['Corriente inducido y línea','A'],Ra:['Resistencia inducido','Ω'],Rs:['Resistencia serie','Ω'],Rt:['Resistencia total','Ω'],brush:['Caída en escobillas','V'],E:['F.c.e.m.','V'],Pconv:['Potencia convertida','W'],Pcu:['Pérdidas de cobre','W']},
    rules:[
     {out:'Rt',need:['Ra','Rs'],fn:([a,b])=>a+b},
     {out:'Ra',need:['Rt','Rs'],fn:([a,b])=>a-b},{out:'Rs',need:['Rt','Ra'],fn:([a,b])=>a-b},
     {out:'U',need:['E','brush','Ia','Rt'],fn:([e,b,i,r])=>e+b+i*r},
     {out:'E',need:['U','brush','Ia','Rt'],fn:([u,b,i,r])=>u-b-i*r},
     {out:'brush',need:['U','E','Ia','Rt'],fn:([u,e,i,r])=>u-e-i*r},
     {out:'Ia',need:['U','E','brush','Rt'],fn:([u,e,b,r])=>r===0?null:(u-e-b)/r},
     {out:'Rt',need:['U','E','brush','Ia'],fn:([u,e,b,i])=>i===0?null:(u-e-b)/i},
     ...mul('E','Ia','Pconv'),
     {out:'Pcu',need:['Ia','Rt'],fn:([i,r])=>i*i*r},
     {out:'Rt',need:['Ia','Pcu'],fn:([i,p])=>i===0?null:p/(i*i)}],
    positive:['Ra','Rs','Rt','U','E'],nonnegative:['Ia','brush','Pconv','Pcu'],
    note:'Modelo serie con E>0, pérdidas I²(Ra+Rs); no se infieren pérdidas mecánicas.'
   },
   derivacion:{
    title:'Excitación derivación',
    vars:{U:['Tensión alimentación','V'],I:['Intensidad línea','A'],Ia:['Intensidad inducido','A'],If:['Intensidad de campo','A'],Rf:['Resistencia de campo','Ω'],Ra:['Resistencia inducido','Ω'],brush:['Caída escobillas','V'],E:['F.c.e.m.','V'],Pconv:['Potencia convertida','W']},
    rules:[{out:'I',need:['Ia','If'],fn:([a,b])=>a+b},{out:'Ia',need:['I','If'],fn:([a,b])=>a-b},{out:'If',need:['I','Ia'],fn:([a,b])=>a-b},
     ...mul('If','Rf','U'),
     {out:'E',need:['U','brush','Ia','Ra'],fn:([u,b,i,r])=>u-b-i*r},
     {out:'U',need:['E','brush','Ia','Ra'],fn:([e,b,i,r])=>e+b+i*r},
     {out:'brush',need:['U','E','Ia','Ra'],fn:([u,e,i,r])=>u-e-i*r},
     {out:'Ia',need:['U','E','brush','Ra'],fn:([u,e,b,r])=>r===0?null:(u-e-b)/r},
     {out:'Ra',need:['U','E','brush','Ia'],fn:([u,e,b,i])=>i===0?null:(u-e-b)/i},...mul('E','Ia','Pconv')],
    positive:['U','Rf','Ra','E'],nonnegative:['I','Ia','If','brush','Pconv'],
    note:'Excitación en derivación If=U/Rf; Ia=I−If, E=U−escobillas−Ia Ra.'
   },
   independiente:{
    title:'Excitación independiente · armadura',
    vars:{U:['Tensión armadura','V'],Ia:['Intensidad armadura','A'],Ra:['Resistencia armadura','Ω'],brush:['Caída escobillas','V'],E:['F.c.e.m.','V'],Pconv:['Potencia convertida','W']},
    rules:[{out:'U',need:['E','Ia','Ra','brush'],fn:([e,i,r,b])=>e+i*r+b},
     {out:'E',need:['U','Ia','Ra','brush'],fn:([u,i,r,b])=>u-i*r-b},
     {out:'Ia',need:['U','E','Ra','brush'],fn:([u,e,r,b])=>r===0?null:(u-e-b)/r},
     {out:'Ra',need:['U','E','Ia','brush'],fn:([u,e,i,b])=>i===0?null:(u-e-b)/i},
     {out:'brush',need:['U','E','Ia','Ra'],fn:([u,e,i,r])=>u-e-i*r},
     ...mul('E','Ia','Pconv')],
    positive:['U','Ra','E'],nonnegative:['Ia','brush','Pconv'],
    note:'La alimentación independiente del campo no figura en el balance de armadura; requiere datos externos para rendimiento.'
   }
  },defaultVariant:'derivacion'
 },
 lazo11:{
  title:'Realimentación de ganancia estática',
  variants:{
   negativa:{title:'Realimentación negativa',vars:{G:['Ganancia directa G','adimensional'],H:['Ganancia de realimentación H','adimensional'],T:['Ganancia en lazo cerrado','adimensional']},
    rules:[{out:'T',need:['G','H'],fn:([g,h])=>1+g*h===0?null:g/(1+g*h)},
     {out:'G',need:['T','H'],fn:([t,h])=>1-t*h===0?null:t/(1-t*h)},
     {out:'H',need:['G','T'],fn:([g,t])=>g===0||t===0?null:(g/t-1)/g}],
    note:'T=G/(1+GH), ganancia estática. Se necesita estudiar polos para afirmar estabilidad.'},
   positiva:{title:'Realimentación positiva',vars:{G:['Ganancia directa G','adimensional'],H:['Ganancia de realimentación H','adimensional'],T:['Ganancia en lazo cerrado','adimensional']},
    rules:[{out:'T',need:['G','H'],fn:([g,h])=>1-g*h===0?null:g/(1-g*h)},
     {out:'G',need:['T','H'],fn:([t,h])=>1+t*h===0?null:t/(1+t*h)},
     {out:'H',need:['G','T'],fn:([g,t])=>g===0||t===0?null:(1-g/t)/g}],
    note:'T=G/(1−GH), ganancia estática. No implica estabilidad y puede tener singularidad en GH=1.'}
  },defaultVariant:'negativa'
 },

 palanca5:{
  title:'Regla de la palanca',
  vars:{a:['Composición de fase α','%'],b:['Composición de fase β','%'],c:['Composición global','%'],fa:['Fracción másica de α','adimensional'],fb:['Fracción másica de β','adimensional'],mass:['Masa de la aleación','kg'],ma:['Masa de fase α','kg'],mb:['Masa de fase β','kg']},
  rules:[
   {out:'c',need:['a','b','fa'],fn:([a,b,f])=>a*f+b*(1-f)},
   {out:'fa',need:['a','b','c'],fn:([a,b,cc])=>a===b?null:(b-cc)/(b-a)},
   {out:'a',need:['b','c','fa'],fn:([b,cc,f])=>f===0?null:(cc-b*(1-f))/f},
   {out:'b',need:['a','c','fa'],fn:([a,cc,f])=>f===1?null:(cc-a*f)/(1-f)},
   {out:'fb',need:['fa'],fn:([f])=>1-f},
   {out:'fa',need:['fb'],fn:([f])=>1-f},
   ...mul('fa','mass','ma'),...mul('fb','mass','mb'),
   {out:'mass',need:['ma','mb'],fn:([a,b])=>a+b},
   {out:'ma',need:['mass','mb'],fn:([s,b])=>s-b},
   {out:'mb',need:['mass','ma'],fn:([s,a])=>s-a}],
  positive:['mass'],nonnegative:['ma','mb'],fractions:['fa','fb'],
  note:'Equilibrio bifásico con línea de empate conocida: a < b, a ≤ c ≤ b. Las fracciones son másicas y suman 1.'
 },
 hierro5:{
  title:'Fracciones del acero en equilibrio Fe–Fe₃C',
  variants:{
   libro:{
    title:'Convención del libro (0,02–0,77 % C)',
    vars:{C:['Carbono global','%'],pearl:['Perlita','%'],ferrite:['Ferrita total','%'],cementite:['Cementita total','%']},
    rules:[
     {out:'pearl',need:['C'],fn:([C])=>C<=.77?100*(C-.02)/(.77-.02):100*(6.67-C)/(6.67-.77)},
     {out:'ferrite',need:['C'],fn:([C])=>100*(6.67-C)/(6.67-.02)},
     {out:'cementite',need:['C'],fn:([C])=>100*(C-.02)/(6.67-.02)},
     {out:'C',need:['ferrite'],fn:([f])=>6.67-(f/100)*(6.67-.02)},
     {out:'C',need:['cementite'],fn:([f])=>.02+(f/100)*(6.67-.02)},
     {out:'ferrite',need:['cementite'],fn:([f])=>100-f},
     {out:'cementite',need:['ferrite'],fn:([f])=>100-f}],
    nonnegative:['C','pearl','ferrite','cementite'],
    note:'Modelo por debajo de la temperatura eutectoide y en intervalo 0,02 ≤ C ≤ 2,11 %. La perlita no es fase independiente.'
   },
   tradicional:{
    title:'Convención anterior (0,022–0,76 % C)',
    vars:{C:['Carbono global','%'],pearl:['Perlita','%'],ferrite:['Ferrita total','%'],cementite:['Cementita total','%']},
    rules:[
     {out:'pearl',need:['C'],fn:([C])=>C<=.76?100*(C-.022)/(.76-.022):100*(6.67-C)/(6.67-.76)},
     {out:'ferrite',need:['C'],fn:([C])=>100*(6.67-C)/(6.67-.022)},
     {out:'cementite',need:['C'],fn:([C])=>100*(C-.022)/(6.67-.022)},
     {out:'C',need:['ferrite'],fn:([f])=>6.67-(f/100)*(6.67-.022)},
     {out:'C',need:['cementite'],fn:([f])=>.022+(f/100)*(6.67-.022)},
     {out:'ferrite',need:['cementite'],fn:([f])=>100-f},
     {out:'cementite',need:['ferrite'],fn:([f])=>100-f}],
    nonnegative:['C','pearl','ferrite','cementite'],
    note:'Convención educativa anterior de TECHCALC; no confundir con los valores del libro.'
   }
  },defaultVariant:'libro'
 },
 dureza9:{
  title:'Ensayos de dureza y resiliencia',
  variants:{
   charpy:{
    title:'Charpy · resiliencia',
    vars:{E:['Energía absorbida','J'],A:['Sección bajo entalla','cm²'],K:['Resiliencia','J/cm²']},
    rules:[...mul('K','A','E')],positive:['A'],nonnegative:['E','K'],
    note:'Energía absorbida por unidad de sección; depende de las condiciones del ensayo y la entalla.'
   },
   vickers:{
    title:'Vickers · dureza aproximada',
    vars:{F:['Carga','N'],d:['Diagonal media','mm'],HV:['Dureza Vickers','HV']},
    rules:[{out:'HV',need:['F','d'],fn:([f,d])=>d===0?null:.1891*f/d**2},
     {out:'F',need:['HV','d'],fn:([h,d])=>h*d*d/.1891},
     {out:'d',need:['F','HV'],fn:([f,h])=>h===0?null:Math.sqrt(.1891*f/h)}],
    positive:['F','d','HV'],note:'Fórmula docente aproximada con carga en N; validar condiciones normalizadas.'
   },
   brinell:{
    title:'Brinell · dureza aproximada',
    vars:{F:['Carga','N'],D:['Diámetro de la bola','mm'],d:['Diámetro de la huella','mm'],HB:['Dureza Brinell','HBW']},
    rules:[{out:'HB',need:['F','D','d'],fn:([f,D,d])=>d>=D?null:.204*f/(PI*D*(D-Math.sqrt(D*D-d*d)))},
     {out:'F',need:['HB','D','d'],fn:([h,D,d])=>d>=D?null:h*PI*D*(D-Math.sqrt(D*D-d*d))/.204},
     {out:'d',need:['HB','D','F'],fn:([h,D,f])=>h===0?null:(()=>{const z=.204*f/(PI*D*h);return z>0&&z<D?Math.sqrt(D*D-(D-z)**2):null})()}],
    positive:['F','D','d','HB'],note:'Bola de carburo y fórmula HBW aproximada; se exige diámetro de huella menor que bola.'
   }
  },defaultVariant:'brinell'
 },
 bloques11:{
  title:'Reducción de bloques',
  variants:{
   serie:{title:'Tres bloques en serie',vars:{G1:['Ganancia G1','adimensional'],G2:['Ganancia G2','adimensional'],G3:['Ganancia G3','adimensional'],T:['Ganancia total','adimensional']},rules:balance(['T'],['G1','G2','G3']),note:'Tres ganancias escalares multiplicadas. Los casos con ceros pueden no tener despeje único.'},
   mixto:{title:'Dos en serie, tercera rama en paralelo',vars:{G1:['Ganancia G1','adimensional'],G2:['Ganancia G2','adimensional'],G3:['Ganancia G3','adimensional'],T:['Ganancia total','adimensional']},
    rules:[{out:'T',need:['G1','G2','G3'],fn:([a,b,c])=>a*b+c},
     {out:'G1',need:['T','G2','G3'],fn:([t,b,c])=>b===0?null:(t-c)/b},
     {out:'G2',need:['T','G1','G3'],fn:([t,a,c])=>a===0?null:(t-c)/a},
     {out:'G3',need:['T','G1','G2'],fn:([t,a,b])=>t-a*b}],note:'T=G1·G2+G3, esquema mixto estático.'}
  },defaultVariant:'mixto'
 },
 routh11:{
  title:'Routh–Hurwitz · cálculo de coeficiente faltante',
  variants:{
   cuadratico:{title:'Orden 2: a·s²+b·s+c',
    vars:{a:['Coeficiente a','adimensional'],b:['Coeficiente b','adimensional'],c:['Coeficiente c','adimensional'],sum:['Suma de raíces','adimensional'],prod:['Producto de raíces','adimensional']},
    rules:[
     {out:'sum',need:['a','b'],fn:([a,b])=>a===0?null:-b/a},
     {out:'prod',need:['a','c'],fn:([a,c])=>a===0?null:c/a},
     {out:'b',need:['a','sum'],fn:([a,s])=>-a*s},
     {out:'a',need:['b','sum'],fn:([b,s])=>s===0?null:-b/s},
     {out:'c',need:['a','prod'],fn:([a,p])=>a*p},
     {out:'a',need:['c','prod'],fn:([c,p])=>p===0?null:c/p}],
    positive:['a'],note:'Viète para orden 2. Estabilidad requiere a>0, b>0 y c>0; el solver no infiere raíces reales cuando son complejas.'
   },
   cubico:{title:'Orden 3: a·s³+b·s²+c·s+d',
    vars:{a:['Coeficiente a','adimensional'],b:['Coeficiente b','adimensional'],c:['Coeficiente c','adimensional'],d:['Coeficiente d','adimensional'],k:['Primer término de fila s¹','adimensional']},
    rules:[
     {out:'k',need:['a','b','c','d'],fn:([a,b,c,d])=>b===0?null:(b*c-a*d)/b},
     {out:'c',need:['a','b','d','k'],fn:([a,b,d,k])=>b===0?null:k+a*d/b},
     {out:'d',need:['a','b','c','k'],fn:([a,b,c,k])=>a===0?null:b*(c-k)/a},
     {out:'a',need:['b','c','d','k'],fn:([b,c,d,k])=>d===0?null:b*(c-k)/d},
     {out:'b',need:['a','c','d','k'],fn:([a,c,d,k])=>{if(k===c)return null;return a*d/(c-k)}}],
    positive:['a'],note:'Routh para polinomio cúbico no singular. Estabilidad requiere primera columna positiva: a,b,k,d > 0.'
   }
  },defaultVariant:'cubico'
 },

 arranque4:{
  title:'Corriente y resistencia de arranque de motor CC',
  vars:{U:['Tensión de alimentación','V'],brush:['Caída total en escobillas','V'],I:['Intensidad de arranque','A'],R:['Resistencia propia','Ω'],Rs:['Resistencia adicional de arranque','Ω'],Rt:['Resistencia total','Ω']},
  rules:[{out:'Rt',need:['R','Rs'],fn:([r,s])=>r+s},
   {out:'R',need:['Rt','Rs'],fn:([r,s])=>r-s},{out:'Rs',need:['Rt','R'],fn:([r,s])=>r-s},
   {out:'U',need:['I','Rt','brush'],fn:([i,r,b])=>i*r+b},
   {out:'brush',need:['U','I','Rt'],fn:([u,i,r])=>u-i*r},
   {out:'I',need:['U','Rt','brush'],fn:([u,r,b])=>r===0?null:(u-b)/r},
   {out:'Rt',need:['U','I','brush'],fn:([u,i,b])=>i===0?null:(u-b)/i}],
  positive:['Rt'],nonnegative:['I','U','brush','R','Rs'],
  note:'E≈0 en el instante de arranque, U=I(R+Rs)+caída TOTAL de escobillas. No dimensiona el calentamiento del reóstato.'
 },
 rendimiento4:{
  title:'Rendimiento global del motor',
  vars:{U:['Tensión de alimentación','V'],I:['Corriente absorbida','A'],Pe:['Potencia eléctrica primaria','W'],Pfield:['Potencia de campo adicional','W'],Pin:['Potencia total de entrada','W'],M:['Par útil','N·m'],n:['Velocidad de eje','rpm'],Pout:['Potencia útil de eje','W'],eta:['Rendimiento global','adimensional'],loss:['Pérdidas totales','W']},
  rules:[...mul('U','I','Pe'),
   {out:'Pin',need:['Pe','Pfield'],fn:([a,b])=>a+b},
   {out:'Pe',need:['Pin','Pfield'],fn:([a,b])=>a-b},
   {out:'Pfield',need:['Pin','Pe'],fn:([a,b])=>a-b},
   ...eq('M','n','Pout',(m,n)=>m*n*2*PI/60,(p,n)=>n===0?null:p*60/(2*PI*n),(p,m)=>m===0?null:p*60/(2*PI*m)),
   ...mul('Pin','eta','Pout'),
   {out:'loss',need:['Pin','Pout'],fn:([a,b])=>a-b},
   {out:'Pin',need:['loss','Pout'],fn:([a,b])=>a+b},
   {out:'Pout',need:['Pin','loss'],fn:([a,b])=>a-b}],
  positive:['U','Pin'],nonnegative:['I','Pe','Pfield','M','n','Pout','loss'],fractions:['eta'],
  note:'La potencia de campo adicional es SOLO externa; no duplicar el consumo del campo alimentado desde la fuente primaria.'
 },
 equilibrio4:{
  title:'Equilibrio de par de motor y carga lineales',
  vars:{M0:['Par motor a n=0','N·m'],km:['Pendiente decreciente motor','N·m/rpm'],L0:['Par resistente a n=0','N·m'],kl:['Pendiente creciente carga','N·m/rpm'],n:['Velocidad de equilibrio','rpm']},
  rules:[
   {out:'n',need:['M0','km','L0','kl'],fn:([m,k,l,j])=>k+j===0?null:(m-l)/(k+j)},
   {out:'M0',need:['n','km','L0','kl'],fn:([n,k,l,j])=>l+(k+j)*n},
   {out:'L0',need:['M0','n','km','kl'],fn:([m,n,k,j])=>m-(k+j)*n},
   {out:'km',need:['M0','n','L0','kl'],fn:([m,n,l,j])=>n===0?null:(m-l)/n-j},
   {out:'kl',need:['M0','n','L0','km'],fn:([m,n,l,k])=>n===0?null:(m-l)/n-k}],
  nonnegative:['n','km','kl','M0','L0'],
  note:'Modelo estático Mmotor=M0−km·n; Mcarga=L0+kl·n. La estabilidad necesita análisis dinámico independiente.'
 },
 motor12:{
  title:'Cilindrada de motor de cilindros circulares',
  vars:{N:['Número de cilindros','cilindros'],D:['Diámetro interior','mm'],stroke:['Carrera','mm'],Vd:['Cilindrada total','cm³'],rpm:['Velocidad motor','rpm'],pm:['Presión media','bar'],eta:['Factor adicional de rendimiento','adimensional'],P:['Potencia útil aproximada','W'],M:['Par útil','N·m']},
  rules:[
   {out:'Vd',need:['N','D','stroke'],fn:([n,d,l])=>n*PI*d*d*l/4000},
   {out:'N',need:['Vd','D','stroke'],fn:([v,d,l])=>d===0||l===0?null:4000*v/(PI*d*d*l)},
   {out:'D',need:['Vd','N','stroke'],fn:([v,n,l])=>n===0||l===0?null:Math.sqrt(4000*v/(PI*n*l))},
   {out:'stroke',need:['Vd','N','D'],fn:([v,n,d])=>n===0||d===0?null:4000*v/(PI*n*d*d)},
   {out:'P',need:['Vd','rpm','pm','eta'],fn:([v,n,p,e])=>v*n*p*e/1200},
   {out:'Vd',need:['P','rpm','pm','eta'],fn:([P,n,p,e])=>n*p*e===0?null:1200*P/(n*p*e)},
   {out:'rpm',need:['P','Vd','pm','eta'],fn:([P,v,p,e])=>v*p*e===0?null:1200*P/(v*p*e)},
   {out:'pm',need:['P','Vd','rpm','eta'],fn:([P,v,n,e])=>v*n*e===0?null:1200*P/(v*n*e)},
   {out:'eta',need:['P','Vd','rpm','pm'],fn:([P,v,n,p])=>v*n*p===0?null:1200*P/(v*n*p)},
   ...eq('M','rpm','P',(M,n)=>M*2*PI*n/60,(P,n)=>n===0?null:60*P/(2*PI*n),(P,M)=>M===0?null:60*P/(2*PI*M))],
  positive:['N','D','stroke','Vd','rpm','pm'],nonnegative:['P','M'],fractions:['eta'],integers:['N'],
  note:'Modelo de MOTOR DE CUATRO TIEMPOS: p_media·cilindrada·rpm/(2·60)·η; la presión media no debe contar pérdidas duplicadas.'
 },

 gas8:{
  title:'Transformación de una masa fija de gas ideal',
  vars:{p1:['Presión inicial absoluta','bar'],pg:['Presión inicial manométrica','bar'],patm:['Presión atmosférica absoluta','bar'],V1:['Volumen inicial','L'],T1:['Temperatura inicial','K'],p2:['Presión final absoluta','bar'],V2:['Volumen final','L'],T2:['Temperatura final','K']},
  rules:[...balance(['p1','V1','T2'],['p2','V2','T1']),{out:'p1',need:['pg','patm'],fn:([g,a])=>g+a},{out:'pg',need:['p1','patm'],fn:([p,a])=>p-a},{out:'patm',need:['p1','pg'],fn:([p,g])=>p-g}],
  positive:['p1','patm','V1','T1','p2','V2','T2'],
  note:'p₁V₁/T₁=p₂V₂/T₂. Presiones ABSOLUTAS, temperaturas en kelvin y cantidad de gas constante.'
 },
 traccion9:{
  title:'Tracción elástica y deformación axial',
  vars:{F:['Fuerza axial','kN'],A:['Sección','mm²'],d:['Diámetro circular','mm'],sigma:['Tensión mecánica','MPa'],E:['Módulo de Young','GPa'],eps:['Deformación unitaria','adimensional'],L:['Longitud inicial','mm'],delta:['Alargamiento','mm']},
  rules:[...balance(['sigma','A'],['F'],1000),...balance(['sigma'],['E','eps'],1000),...mul('eps','L','delta'),
   {out:'A',need:['d'],fn:([d])=>PI*d*d/4},
   {out:'d',need:['A'],fn:([a])=>a>=0?Math.sqrt(4*a/PI):null}],
  positive:['A','d','E','L'],nonnegative:['F','sigma','eps','delta'],
  note:'Barra circular uniforme a tracción en régimen elástico lineal. F en kN, tensión en MPa y E en GPa; verificar siempre el límite elástico.'
 },
 dimension9:{
  title:'Dimensionamiento de barra circular en régimen elástico',
  vars:{F:['Fuerza axial','kN'],A:['Sección','mm²'],d:['Diámetro circular','mm'],sigma:['Tensión mecánica','MPa'],E:['Módulo de Young','GPa'],eps:['Deformación unitaria','adimensional'],L:['Longitud inicial','mm'],delta:['Alargamiento','mm']},
  rules:[...balance(['sigma','A'],['F'],1000),...balance(['sigma'],['E','eps'],1000),...mul('eps','L','delta'),
   {out:'A',need:['d'],fn:([d])=>PI*d*d/4},
   {out:'d',need:['A'],fn:([a])=>a>=0?Math.sqrt(4*a/PI):null}],
  positive:['A','d','E','L'],nonnegative:['F','sigma','eps','delta'],
  note:'Se calcula la geometría y deformación de una barra elástica; para diseño real se deben contrastar TODOS los límites admisibles.'
 },
 consumo10:{
  title:'Potencia, corriente y energía eléctrica',
  vars:{U:['Tensión eficaz','V'],I:['Intensidad eficaz','A'],fp:['Factor de potencia','adimensional'],P:['Potencia activa','W'],h:['Tiempo','h'],E:['Energía consumida','kWh']},
  rules:[...balance(['P'],['U','I','fp']),
   ...eq('P','h','E',(p,h)=>p*h/1000,(e,h)=>h===0?null:e*1000/h,(e,p)=>p===0?null:e*1000/p)],
  positive:['U'],nonnegative:['I','P','h','E'],fractions:['fp'],
  note:'Monofásica: P=U·I·cos φ; E=P·t/1000. Potencia activa y tiempo en horas.'
 },
 caida10:{
  title:'Caída de tensión monofásica resistiva',
  vars:{drop:['Caída de tensión','V'],rho:['Resistividad','Ω·mm²/m'],L:['Longitud de ida','m'],I:['Intensidad','A'],A:['Sección','mm²'],U:['Tensión de origen','V'],pct:['Caída porcentual','%']},
  rules:[...balance(['drop','A'],['rho','L','I'],2),
   ...eq('drop','U','pct',(d,u)=>u===0?null:d*100/u,(pct,u)=>pct*u/100,(pct,d)=>pct===0?null:d*100/pct)],
  positive:['A','rho','L','U'],nonnegative:['drop','I','pct'],
  note:'Circuito monofásico de ida y vuelta, resistivo; ΔU = 2ρLI/S. No contempla reactancia ni temperatura variable.'
 },
 seccion10:{
  title:'Sección por caída de tensión monofásica',
  vars:{drop:['Caída de tensión','V'],rho:['Resistividad','Ω·mm²/m'],L:['Longitud de ida','m'],I:['Intensidad','A'],A:['Sección','mm²'],U:['Tensión de origen','V'],pct:['Caída porcentual','%']},
  rules:[...balance(['drop','A'],['rho','L','I'],2),
   ...eq('drop','U','pct',(d,u)=>u===0?null:d*100/u,(pct,u)=>pct*u/100,(pct,d)=>pct===0?null:d*100/pct)],
  positive:['A','rho','L','U'],nonnegative:['drop','I','pct'],
  note:'Sección TEÓRICA por criterio resistivo; no sustituye selección de sección comercial, capacidad térmica ni protecciones.'
 },
 error11:{
  title:'Error estático de realimentación negativa',
  vars:{K:['Ganancia directa','adimensional'],H:['Ganancia de realimentación','adimensional'],e:['Error relativo ante escalón','adimensional']},
  rules:[{out:'e',need:['K','H'],fn:([k,h])=>1+k*h===0?null:1/(1+k*h)},
   {out:'K',need:['e','H'],fn:([e,h])=>h===0||e===0?null:(1/e-1)/h},
   {out:'H',need:['e','K'],fn:([e,k])=>k===0||e===0?null:(1/e-1)/k}],
  fractions:['e'],note:'Modelo de control estático con realimentación negativa, e = 1/(1+KH). Requiere que el sistema sea estable.'
 },
 frigorifica12:{
  title:'Máquina frigorífica y coeficiente de operación',
  vars:{Qh:['Calor entregado al foco caliente','J'],Qc:['Calor extraído del foco frío','J'],W:['Trabajo aportado','J'],COP:['COP frigorífico','adimensional'],COPb:['COP bomba de calor','adimensional']},
  rules:[{out:'Qh',need:['Qc','W'],fn:([q,w])=>q+w},
   {out:'Qc',need:['Qh','W'],fn:([q,w])=>q-w},
   {out:'W',need:['Qh','Qc'],fn:([qh,qc])=>qh-qc},
   ...eq('COP','W','Qc',(c,w)=>c*w,(q,w)=>w===0?null:q/w,(q,c)=>c===0?null:q/c),
   ...eq('COPb','W','Qh',(c,w)=>c*w,(q,w)=>w===0?null:q/w,(q,c)=>c===0?null:q/c)],
  positive:['W'],nonnegative:['Qh','Qc','COP','COPb'],
  note:'Balance energético Qh=Qc+W; COP frigorífico=Qc/W y COP de bomba=Qh/W. Es normal que COP sea mayor que 1.'
 },
 asincrono13:{
  title:'Velocidad y deslizamiento de motor asíncrono',
  vars:{f:['Frecuencia de red','Hz'],poles:['Número de polos','polos'],ns:['Velocidad síncrona','rpm'],n:['Velocidad del rotor','rpm'],s:['Deslizamiento','adimensional']},
  rules:[...eq('f','poles','ns',(f,p)=>p===0?null:120*f/p,(ns,p)=>ns*p/120,(ns,f)=>ns===0?null:120*f/ns),
   {out:'s',need:['ns','n'],fn:([ns,n])=>ns===0?null:(ns-n)/ns},
   {out:'n',need:['ns','s'],fn:([ns,s])=>ns*(1-s)},
   {out:'ns',need:['n','s'],fn:([n,s])=>s===1?null:n/(1-s)}],
  positive:['f','poles','ns'],integers:['poles'],nonnegative:['n'],fractions:['s'],
  note:'Régimen motor ideal con 0≤s≤1, número de polos entero positivo. No calcula potencia ni rendimiento a partir solo de velocidad.'
 },

 caudal8:{
  title:'Caudal, velocidad y potencia hidráulica',
  vars:{Q:['Caudal','L/min'],A:['Sección','mm²'],v:['Velocidad media','m/s'],dp:['Diferencia de presión','bar'],Ph:['Potencia hidráulica','W'],eta:['Rendimiento','adimensional'],Pu:['Potencia útil','W']},
  rules:[
   ...eq('Q','A','v',(Q,A)=>A===0?null:Q*1000/(60*A),(v,A)=>v*A*60/1000,(v,Q)=>v===0?null:Q*1000/(60*v)),
   ...eq('Q','dp','Ph',(Q,dp)=>Q*dp*(5/3),(Ph,dp)=>dp===0?null:Ph*3/(5*dp),(Ph,Q)=>Q===0?null:Ph*3/(5*Q)),
   ...mul('Ph','eta','Pu')],
  positive:['A'],nonnegative:['Q','v','dp','Ph','Pu'],fractions:['eta'],
  note:'Fluido incompresible, sección constante y Δp positiva. Q en L/min, área en mm².'
 },
 primera12:{
  title:'Primer principio de termodinámica',
  vars:{Q:['Calor absorbido','J'],W:['Trabajo realizado por el sistema','J'],dU:['Variación de energía interna','J']},
  rules:[{out:'Q',need:['W','dU'],fn:([w,u])=>w+u},{out:'W',need:['Q','dU'],fn:([q,u])=>q-u},{out:'dU',need:['Q','W'],fn:([q,w])=>q-w}],
  note:'Convención: Q > 0 entra en el sistema; W > 0 es trabajo realizado por el sistema. ΔU = Q − W.'
 },
 carnot12:{
  title:'Rendimiento máximo de Carnot',
  vars:{Th:['Temperatura del foco caliente','K'],Tc:['Temperatura del foco frío','K'],eta:['Rendimiento máximo','adimensional'],COPc:['COP frigorífico ideal','adimensional'],COPh:['COP bomba de calor ideal','adimensional']},
  rules:[{out:'eta',need:['Th','Tc'],fn:([th,tc])=>1-tc/th},{out:'Tc',need:['Th','eta'],fn:([th,e])=>th*(1-e)},{out:'Th',need:['Tc','eta'],fn:([tc,e])=>e===1?null:tc/(1-e)},
   {out:'COPc',need:['Th','Tc'],fn:([th,tc])=>th===tc?null:tc/(th-tc)},
   {out:'COPh',need:['Th','Tc'],fn:([th,tc])=>th===tc?null:th/(th-tc)},
   {out:'COPc',need:['eta'],fn:([e])=>e===0?null:(1-e)/e},
   {out:'COPh',need:['eta'],fn:([e])=>e===0?null:1/e},
   {out:'eta',need:['COPc'],fn:([c])=>1/(c+1)},
   {out:'eta',need:['COPh'],fn:([c])=>c===0?null:1/c},
   {out:'COPh',need:['COPc'],fn:([c])=>c+1},
   {out:'COPc',need:['COPh'],fn:([c])=>c-1}],
  positive:['Th','Tc','COPh'],nonnegative:['COPc'],fractions:['eta'],
  note:'Temperaturas absolutas en kelvin. Solo modelo de Carnot reversible, con foco caliente por encima del frío.'
 },
 onda13:{
  title:'Señal sinusoidal',
  vars:{f:['Frecuencia','Hz'],T:['Periodo','s'],omega:['Pulsación','rad/s'],Vmax:['Tensión máxima','V'],Vrms:['Tensión eficaz','V']},
  rules:[{out:'T',need:['f'],fn:([f])=>f===0?null:1/f},{out:'f',need:['T'],fn:([t])=>t===0?null:1/t},
   {out:'omega',need:['f'],fn:([f])=>2*PI*f},{out:'f',need:['omega'],fn:([w])=>w/(2*PI)},
   {out:'Vrms',need:['Vmax'],fn:([v])=>v/Math.sqrt(2)},{out:'Vmax',need:['Vrms'],fn:([v])=>v*Math.sqrt(2)}],
  positive:['T','f','omega'],nonnegative:['Vmax','Vrms'],
  note:'Senoide ideal sin componente continua. Valor eficaz = amplitud / √2.'
 },
 trifasica13:{
  title:'Potencia trifásica equilibrada',
  vars:{U:['Tensión de línea','V'],I:['Intensidad de línea','A'],fp:['Factor de potencia cos φ','adimensional'],S:['Potencia aparente','VA'],P:['Potencia activa','W'],Q:['Potencia reactiva en valor absoluto','var']},
  rules:[{out:'S',need:['U','I'],fn:([u,i])=>Math.sqrt(3)*u*i},
   {out:'U',need:['S','I'],fn:([s,i])=>i===0?null:s/(Math.sqrt(3)*i)},
   {out:'I',need:['S','U'],fn:([s,u])=>u===0?null:s/(Math.sqrt(3)*u)},...mul('S','fp','P'),
   {out:'Q',need:['S','P'],fn:([s,p])=>s>=p?Math.sqrt(s*s-p*p):null},
   {out:'S',need:['P','Q'],fn:([p,q])=>Math.hypot(p,q)},
   {out:'P',need:['S','Q'],fn:([s,q])=>s>=q?Math.sqrt(s*s-q*q):null}],
  positive:['U'],nonnegative:['I','S','P','Q'],fractions:['fp'],
  note:'Sistema trifásico equilibrado: S=√3·U_L·I_L, P=S·cos φ.'
 },
 transformador13:{
  title:'Transformador ideal y rendimiento',
  vars:{U1:['Tensión primaria','V'],U2:['Tensión secundaria','V'],N1:['Espiras primarias','espiras'],N2:['Espiras secundarias','espiras'],I1:['Intensidad primaria','A'],I2:['Intensidad secundaria','A'],P1:['Potencia de entrada','W'],P2:['Potencia de salida','W'],eta:['Rendimiento','adimensional']},
  rules:[...mul('U1','N2','ratio'),...mul('U2','N1','ratio'),...mul('P1','eta','P2'),...mul('U1','I1','P1'),...mul('U2','I2','P2')],
  hidden:['ratio'],positive:['N1','N2','U1','U2'],integers:['N1','N2'],nonnegative:['P1','P2','I1','I2'],fractions:['eta'],
  note:'Relación ideal de tensiones U1/U2=N1/N2. Rendimiento aplicado únicamente a potencias; no confundir con regulación real de tensión.'
 },
 ohm3:{
  title:'Ley de Ohm, potencia y energía',
  vars:{U:['Tensión','V'],I:['Intensidad','A'],R:['Resistencia','Ω'],P:['Potencia','W'],E:['Energía','J'],t:['Tiempo','s']},
  rules:[...mul('I','R','U'),...mul('U','I','P'),...mul('P','t','E'),
   {out:'I2',need:['I'],fn:([i])=>i*i},
   ...mul('I2','R','P')],
  hidden:['I2'],positive:['R'],nonnegative:['t','P','E'],
  note:'Modelo óhmico ideal con resistencia constante y potencia disipada. Se supone tiempo en segundos.'
 },
 poleas:{
  title:'Poleas y ruedas de fricción',
  vars:{n1:['Velocidad motriz','rpm'],D1:['Diámetro motriz','mm'],n2:['Velocidad conducida','rpm'],D2:['Diámetro conducido','mm']},
  rules:[...mul('n1','D1','v'),...mul('n2','D2','v')],hidden:['v'],positive:['D1','D2'],nonnegative:['n1','n2'],
  note:'Modelo ideal sin deslizamiento; se usan magnitudes de velocidad. El sentido de giro depende del montaje.'
 },
 engranajes:{
  title:'Engranajes exteriores',
  vars:{n1:['Velocidad motriz','rpm'],Z1:['Dientes motrices','dientes'],n2:['Velocidad conducida','rpm'],Z2:['Dientes conducidos','dientes']},
  rules:[...mul('n1','Z1','v'),...mul('n2','Z2','v')],hidden:['v'],positive:['Z1','Z2'],integers:['Z1','Z2'],nonnegative:['n1','n2'],
  note:'Dos engranajes exteriores: las velocidades tienen sentidos opuestos. Los dientes deben ser enteros positivos.'
 },
 potencia:{
  title:'Potencia, par y velocidad',
  vars:{P:['Potencia mecánica','W'],M:['Par','N·m'],n:['Velocidad','rpm']},
  rules:[...eq('M','n','P',(M,n)=>M*n*2*PI/60,(P,n)=>n===0?null:P*60/(2*PI*n),(P,M)=>M===0?null:P*60/(2*PI*M))],
  nonnegative:['n','P'],note:'P = M·ω, con ω=2πn/60. Los valores corresponden al mismo eje.'
 },
 tiempo6:{
  title:'Tiempo y escala logarítmica',
  vars:{t:['Tiempo','s'],log:['log₁₀(t/1 s)','adimensional']},
  rules:[{out:'log',need:['t'],fn:([t])=>t>0?Math.log10(t):null},{out:'t',need:['log'],fn:([x])=>10**x}],
  positive:['t'],note:'La escala logarítmica requiere t > 0.'
 }
};
// Tren compuesto: 1–8 etapas, dientes de cada rueda y velocidades de cada eje.
// nᵢ·Z_motrizᵢ = nᵢ₊₁·Z_conducidaᵢ. Los ejes consecutivos comparten velocidad.
const trainVariant=count=>{
 const vars={n0:['Velocidad entrada eje 0','rpm']},rules=[],positive=[],integers=[],nonnegative=['n0'];
 for(let i=1;i<=count;i++){
  const a='Za'+i,b='Zb'+i,n='n'+i,prev='n'+(i-1),link='link'+i;
  vars[a]=['Dientes motrices etapa '+i,'dientes'];
  vars[b]=['Dientes conducidos etapa '+i,'dientes'];
  vars[n]=['Velocidad salida etapa '+i,'rpm'];
  rules.push(...mul(prev,a,link),...mul(n,b,link));
  positive.push(a,b);integers.push(a,b);nonnegative.push(n);
 }
 return {title:count+' etapa'+(count===1?'':'s'),vars,rules,positive,integers,nonnegative,
  note:'Tren compuesto de '+count+' etapa(s) de engranajes exteriores con ejes intermedios solidarios. Las velocidades se representan en módulo; el sentido se invierte en cada engrane.'};
};
SCHEMAS.trenes={title:'Trenes de engranajes compuestos',defaultVariant:'2',
 variants:Object.fromEntries(Array.from({length:8},(_,i)=>[String(i+1),trainVariant(i+1)]))};
SCHEMAS.potencia={
 title:'Potencia, par y rendimiento',
 defaultVariant:'par',
 variants:{
  par:SCHEMAS.potencia,
  rendimiento:{
   title:'Rendimiento de transmisión',
   vars:{Pin:['Potencia absorbida','W'],Pout:['Potencia útil','W'],eta:['Rendimiento','adimensional'],loss:['Pérdidas','W']},
   rules:[...mul('Pin','eta','Pout'),
    {out:'loss',need:['Pin','Pout'],fn:([a,b])=>a-b},
    {out:'Pin',need:['Pout','loss'],fn:([p,l])=>p+l},
    {out:'Pout',need:['Pin','loss'],fn:([p,l])=>p-l}],
   positive:['Pin'],nonnegative:['Pout','loss'],fractions:['eta'],
   note:'η=Pútil/Pentrada, sin pérdidas negativas ni rendimientos superiores al 100 %.'
  }
 }
};
const fourStroke=SCHEMAS.motor12;
const twoStrokeRules=fourStroke.rules.map(rule=>{
 if(rule.out==='P'&&rule.need.join(',')==='Vd,rpm,pm,eta')return {...rule,fn:([v,n,p,e])=>v*n*p*e/600};
 if(rule.out==='Vd'&&rule.need.join(',')==='P,rpm,pm,eta')return {...rule,fn:([P,n,p,e])=>n*p*e===0?null:600*P/(n*p*e)};
 if(rule.out==='rpm'&&rule.need.join(',')==='P,Vd,pm,eta')return {...rule,fn:([P,v,p,e])=>v*p*e===0?null:600*P/(v*p*e)};
 if(rule.out==='pm'&&rule.need.join(',')==='P,Vd,rpm,eta')return {...rule,fn:([P,v,n,e])=>v*n*e===0?null:600*P/(v*n*e)};
 if(rule.out==='eta'&&rule.need.join(',')==='P,Vd,rpm,pm')return {...rule,fn:([P,v,n,p])=>v*n*p===0?null:600*P/(v*n*p)};
 return rule;
});
SCHEMAS.motor12={title:'Motor alternativo',defaultVariant:'4',variants:{
 '4':{...fourStroke,title:'Cuatro tiempos'},
 '2':{...fourStroke,title:'Dos tiempos',rules:twoStrokeRules,note:'Modelo de DOS tiempos: un ciclo por revolución. No duplicar pérdidas ya incluidas en la presión media efectiva.'}
}};
// Funciones lógicas con despeje únicamente cuando la preimagen es única.
const bitOp=(type,a,b)=>{
 if(![0,1].includes(a)||![0,1].includes(b))return null;
 const x=a&b,y=a|b,z=a^b;
 return ({AND:x,OR:y,XOR:z,NAND:1-x,NOR:1-y,XNOR:1-z})[type];
};
const logicVariant=(kind)=>{
 if(kind==='NOT')return {title:'Negación de una entrada',
   vars:{A:['Entrada A','bit'],Y:['Salida lógica','bit']},
   rules:[{out:'Y',need:['A'],fn:([a])=>1-a},{out:'A',need:['Y'],fn:([y])=>1-y}],
   bits:['A','Y'],note:'Salida Y=¬A; entrada y salida se determinan mutuamente.'};
 const inverse=(known,output)=>{const values=[0,1].filter(x=>bitOp(kind,x,known)===output);return values.length===1?values[0]:null};
 return {title:kind,vars:{A:['Entrada A','bit'],B:['Entrada B','bit'],Y:['Salida lógica','bit']},
  rules:[{out:'Y',need:['A','B'],fn:([a,b])=>bitOp(kind,a,b)},
   {out:'A',need:['B','Y'],fn:([b,y])=>inverse(b,y)},
   {out:'B',need:['A','Y'],fn:([a,y])=>inverse(a,y)}],
  bits:['A','B','Y'],
  note:'Despeje lógico por tabla de verdad. Si varios valores satisfacen el enunciado, NO se inventa una entrada única.'};
};
SCHEMAS.gates={title:'Puertas digitales: resolver entradas y salidas',defaultVariant:'AND',
 variants:Object.fromEntries(['AND','OR','XOR','NAND','NOR','NOT'].map(k=>[k,logicVariant(k)]))};
SCHEMAS.valvulas8={title:'Válvulas lógicas neumáticas',defaultVariant:'OR',
 variants:Object.fromEntries(['OR','AND'].map(k=>[k,logicVariant(k)]))};
SCHEMAS.interruptores10={title:'Interruptores y conmutadores lógicos',defaultVariant:'XOR',
 variants:{XOR:{...logicVariant('XOR'),title:'Dos conmutadores XOR'},
 simple:{...logicVariant('NOT'),title:'Interruptor simple (la salida sigue a A)',
  rules:[{out:'Y',need:['A'],fn:([a])=>a},{out:'A',need:['Y'],fn:([y])=>y}],
  note:'Modelo lógico sin indicar cableado físico a tensión de red.'}}};

SCHEMAS.comparadores={
 title:'Comparación binaria sin signo',
 vars:{A:['Operando A decimal','entero'],B:['Operando B decimal','entero'],width:['Anchura','bits'],gt:['A mayor que B','bit'],eq:['A igual a B','bit'],lt:['A menor que B','bit']},
 rules:[
  {out:'gt',need:['A','B'],fn:([a,b])=>Number(a>b)},
  {out:'eq',need:['A','B'],fn:([a,b])=>Number(a===b)},
  {out:'lt',need:['A','B'],fn:([a,b])=>Number(a<b)},
  {out:'B',need:['A','eq'],fn:([a,e])=>e===1?a:null},
  {out:'A',need:['B','eq'],fn:([b,e])=>e===1?b:null},
  {out:'gt',need:['eq','lt'],fn:([e,l])=>1-e-l},
  {out:'lt',need:['eq','gt'],fn:([e,g])=>1-e-g},
  {out:'eq',need:['gt','lt'],fn:([g,l])=>1-g-l}],
 bits:['gt','eq','lt'],integers:['A','B','width'],positive:['width'],nonnegative:['A','B'],bounds:{width:[1,8]},
 note:'Las comparaciones de números no permiten recuperar un operando único solo con A>B. La anchura se utiliza para validar rango.'
};
const selectorVariant=(mode,size)=>{
 const mux=mode==='mux';
 const vars={S:['Selector decimal','entero']},rules=[],bits=[],integers=['S'],bounds={S:[0,size-1]};
 if(mux){
  for(let j=0;j<size;j++){
   const k='I'+j;vars[k]=['Entrada '+k,'bit'];bits.push(k);
   rules.push({out:'Y',need:['S',k],fn:([s,x])=>s===j?x:null});
   rules.push({out:k,need:['S','Y'],fn:([s,y])=>s===j?y:null});
  }
  vars.Y=['Salida seleccionada','bit'];bits.push('Y');
 }else{
  vars.D=['Dato de entrada','bit'];bits.push('D');
  for(let j=0;j<size;j++){
   const k='Y'+j;vars[k]=['Salida '+k,'bit'];bits.push(k);
   rules.push({out:k,need:['S','D'],fn:([s,d])=>s===j?d:0});
   rules.push({out:'D',need:['S',k],fn:([s,y])=>s===j?y:null});
  }
 }
 return {title:(mux?'Multiplexor ':'Demultiplexor ')+size+':1',vars,rules,bits,integers,bounds,
  note:'Selector decimal (0 a '+(size-1)+'). Las entradas no seleccionadas en multiplexor NO se deducen de la salida; las salidas inactivas de demultiplexor sí valen cero.'};
};
SCHEMAS.selectores={title:'Multiplexores y demultiplexores',defaultVariant:'mux4',variants:{
 mux2:selectorVariant('mux',2),mux4:selectorVariant('mux',4),
 demux2:selectorVariant('demux',2),demux4:selectorVariant('demux',4)
}};
SCHEMAS.bcd={
 title:'Codificación BCD 8421',
 defaultVariant:'bcd',
 variants:{
  bcd:{
   title:'Decimal y código BCD',
   vars:{digit:['Dígito decimal','entero'],code:['Código BCD de cuatro bits','bits']},
   types:{code:'binary'},integers:['digit'],nonnegative:['digit'],bounds:{digit:[0,9]},
   rules:[{out:'code',need:['digit'],fn:([d])=>d.toString(2).padStart(4,'0')},
    {out:'digit',need:['code'],fn:([code])=>code.length===4&&parseInt(code,2)<=9?parseInt(code,2):null}],
   note:'BCD 8421 para UN dígito 0–9; 1010–1111 no son dígitos decimales válidos.'
  },
  display:{
   title:'BCD y display de siete segmentos convencional',
   vars:{digit:['Dígito decimal','entero'],code:['Código BCD','bits'],segments:['Segmentos iluminados abcdefg','bits']},
   types:{code:'binary',segments:'binary'},integers:['digit'],nonnegative:['digit'],bounds:{digit:[0,9]},
   rules:[{out:'code',need:['digit'],fn:([d])=>d.toString(2).padStart(4,'0')},
    {out:'digit',need:['code'],fn:([s])=>s.length===4&&parseInt(s,2)<=9?parseInt(s,2):null},
    {out:'segments',need:['digit'],fn:([d])=>['1111110','0110000','1101101','1111001','0110011','1011011','1011111','1110000','1111111','1111011'][d]},
    {out:'digit',need:['segments'],fn:([s])=>{const arr=['1111110','0110000','1101101','1111001','0110011','1011011','1011111','1110000','1111111','1111011'];const i=arr.indexOf(s);return i<0?null:i}}],
   note:'Orden abcdefg, segmentos encendidos a nivel alto. No confundir con variante gráfica del libro para dígitos 6/9.'
  },
  libro:{
   title:'BCD y display según representación del libro',
   vars:{digit:['Dígito decimal','entero'],code:['Código BCD','bits'],segments:['Segmentos iluminados abcdefg','bits']},
   types:{code:'binary',segments:'binary'},integers:['digit'],nonnegative:['digit'],bounds:{digit:[0,9]},
   rules:[{out:'code',need:['digit'],fn:([d])=>d.toString(2).padStart(4,'0')},
    {out:'digit',need:['code'],fn:([s])=>s.length===4&&parseInt(s,2)<=9?parseInt(s,2):null},
    {out:'segments',need:['digit'],fn:([d])=>['1111110','0110000','1101101','1111001','0110011','1011011','0011111','1110000','1111111','1110011'][d]},
    {out:'digit',need:['segments'],fn:([s])=>{const arr=['1111110','0110000','1101101','1111001','0110011','1011011','0011111','1110000','1111111','1110011'];const i=arr.indexOf(s);return i<0?null:i}}],
   note:'Secuencia de segmentos abcdefg según el libro; se mantiene separada de la representación convencional.'
  }
 }
};
const arithmeticVariant=(mode,full)=>{
 const sub=mode==='restar';const vars={A:['Bit A','bit'],B:['Bit B','bit'],S:['Bit de resultado','bit'],Cout:[sub?'Préstamo saliente':'Acarreo saliente','bit']};
 if(full)vars.Cin=[sub?'Préstamo entrante':'Acarreo entrante','bit'];
 const need=full?['A','B','Cin']:['A','B'];
 const carry=(a,b,c)=>sub?((1-a)&b)|((1-(a^b))&c):((a&b)|(a&c)|(b&c));
 return {title:(full?'Completo':'Medio')+' '+(sub?'restador':'sumador'),
  vars,rules:[
   {out:'S',need,fn:([a,b,z=0])=>a^b^z},
   {out:'Cout',need,fn:([a,b,z=0])=>carry(a,b,z)},
   {out:'A',need:full?['B','Cin','S']:['B','S'],fn:([b,z,s])=>full?(b^z^s):(b^z)},
   {out:'B',need:full?['A','Cin','S']:['A','S'],fn:([a,z,s])=>full?(a^z^s):(a^z)},
   ...(full?[{out:'Cin',need:['A','B','S'],fn:([a,b,s])=>a^b^s}]:[])
  ],bits:Object.keys(vars),
  note:'Lógica bit a bit. La suma o resta tiene salida y acarreo/préstamo separados; si los datos son contradictorios se rechazan.'};
};
const binaryArithmetic=(mode)=>{
 const sub=mode==='restar';return {title:sub?'Resta binaria sin signo':'Suma binaria sin signo',
 vars:{A:['Operando A (decimal)','entero'],B:['Operando B (decimal)','entero'],Cin:[sub?'Préstamo entrante':'Acarreo entrante','bit'],width:['Número de bits','bits'],Y:['Resultado exacto firmado','entero'],Ybits:['Resultado truncado al ancho','bits'],Cout:[sub?'Préstamo saliente':'Acarreo saliente','bit']},
 rules:[
  {out:'Y',need:['A','B','Cin'],fn:([a,b,c])=>sub?a-b-c:a+b+c},
  {out:'A',need:['Y','B','Cin'],fn:([y,b,c])=>sub?y+b+c:y-b-c},
  {out:'B',need:['A','Cin','Y'],fn:([a,c,y])=>sub?a-c-y:y-a-c},
  {out:'Ybits',need:['Y','width'],fn:([y,w])=>((y%(2**w)+2**w)%(2**w)).toString(2).padStart(w,'0')},
  {out:'Cout',need:['Y','width'],fn:([y,w])=>sub?Number(y<0):Number(y>=2**w)}
 ],bits:['Cin','Cout'],types:{Ybits:'binary'},integers:['A','B','width','Y'],nonnegative:['A','B'],positive:['width'],bounds:{width:[1,8]},
 note:'Operandos no negativos. Y exacto conserva acarreo o préstamo; Ybits usa anchura declarada y puede diferir en caso de desbordamiento.'};
};
SCHEMAS['aritmetica-digital']={title:'Aritmética digital y despeje de operandos',defaultVariant:'sumar',variants:{
 sumar:binaryArithmetic('sumar'),restar:binaryArithmetic('restar'),
 semisum:arithmeticVariant('sumar',false),sumador:arithmeticVariant('sumar',true),
 semiresta:arithmeticVariant('restar',false),restador:arithmeticVariant('restar',true)
}};

const sequentialValue=(kind,values)=>{
 const {Q,S,R,A,B,E}=values;
 if(['NOR','NAND'].includes(kind)){
  if(kind==='NOR'){
   if(S===1&&R===1)return null;
   return S===1?1:R===1?0:Q;
  }
  if(S===0&&R===0)return null;
  return S===0?1:R===0?0:Q;
 }
 if(E===0)return Q;
 if(kind==='D')return A;
 if(kind==='T')return Q^A;
 if(kind==='JK')return A===0&&B===0?Q:A===1&&B===0?1:A===0&&B===1?0:1-Q;
 return null;
};
const seqVariant=kind=>{
 const rs=['NOR','NAND'].includes(kind);
 const vars={Q:['Estado anterior Q','bit']};
 if(rs){vars.S=['Entrada de SET','bit'];vars.R=['Entrada de RESET','bit'];}
 else {vars.A=['Dato D/J/T','bit'];if(kind==='JK')vars.B=['Entrada K','bit'];vars.E=['Hay flanco activo','bit'];}
 vars.Y=['Estado siguiente Q+','bit'];
 const inputKeys=Object.keys(vars).filter(k=>k!=='Y'),rules=[];
 rules.push({out:'Y',need:inputKeys,fn:vals=>sequentialValue(kind,Object.fromEntries(inputKeys.map((k,i)=>[k,vals[i]])))});
 for(const key of inputKeys){
  const needs=[...inputKeys.filter(k=>k!==key),'Y'];
  rules.push({out:key,need:needs,fn:vals=>{
   const y=vals.at(-1),rest=Object.fromEntries(needs.slice(0,-1).map((k,i)=>[k,vals[i]]));
   const candidates=[0,1].filter(bit=>sequentialValue(kind,{...rest,[key]:bit})===y);
   return candidates.length===1?candidates[0]:null;
  }});
 }
 return {title:rs?'RS '+kind:'Biestable '+kind+' disparado',
  vars,rules,bits:Object.keys(vars),
  note:rs?'RS '+kind+' ideal: el estado prohibido no tiene solución determinista.':'E=1 significa flanco configurado detectado; E=0 mantiene Q. Las entradas no observables no se deducen si hay varias posibilidades.'};
};
SCHEMAS.biestables={title:'Biestables: invertir tabla de transición',defaultVariant:'D',variants:
 Object.fromEntries(['D','JK','T','NOR','NAND'].map(k=>[k,seqVariant(k)]))};
const counterVariant=direction=>{
 const dir=direction==='asc'?1:-1;
 return {title:direction==='asc'?'Contador ascendente':'Contador descendente',
  vars:{width:['Número de biestables','bits'],M:['Módulo de cuenta','entero'],Q0:['Estado inicial','entero'],steps:['Número de impulsos','impulsos'],Qf:['Estado final','entero']},
  rules:[
   {out:'Qf',need:['M','Q0','steps'],fn:([m,q,n])=>m>=2?((q+dir*n)%m+m)%m:null},
   {out:'Q0',need:['M','Qf','steps'],fn:([m,q,n])=>m>=2?((q-dir*n)%m+m)%m:null}],
  positive:['width','M'],nonnegative:['Q0','Qf','steps'],integers:['width','M','Q0','Qf','steps'],bounds:{width:[1,8],M:[2,256],steps:[0,100000]},
  note:'Cuenta módulo M y sentido definido; Qf=(Q0±impulsos) mod M. El número de impulsos NO se puede deducir de un estado final sin ambigüedad de vueltas.'
 };
};
const registerVariant=direction=>{
 const right=direction==='derecha';
 return {title:'Registro de desplazamiento hacia la '+(right?'derecha':'izquierda'),
  vars:{Q0:['Estado inicial','bits'],serial:['Secuencia de entrada','bits'],Qf:['Estado final','bits']},
  types:{Q0:'binary',serial:'binary',Qf:'binary'},
  rules:[{out:'Qf',need:['Q0','serial'],fn:([q,seq])=>{
   if(q.length<2||q.length>8||seq.length>32)return null;
   let state=q;for(const bit of seq)state=right?bit+state.slice(0,-1):state.slice(1)+bit;
   return state;
  }}],
  note:'Registro sin memoria de los bits expulsados; generalmente NO se puede recuperar el estado inicial de una secuencia larga.'
 };
};
SCHEMAS.contadores={title:'Contadores y registros',defaultVariant:'asc',variants:{
 asc:counterVariant('asc'),desc:counterVariant('desc'),
 derecha:registerVariant('derecha'),izquierda:registerVariant('izquierda')
}};
// Bases exactas con BigInt, sin redondeo en enteros grandes.
const parseBigBase=(v,b)=>{
 if(!Number.isInteger(b)||b<2||b>16)throw Error('La base debe estar entre 2 y 16.');
 const s=String(v).trim().toUpperCase(),negative=s.startsWith('-'),digits=negative?s.slice(1):s;
 if(!digits||digits.length>120||!/^[0-9A-F]+$/.test(digits))throw Error('Introduce un entero de hasta 120 dígitos en la base indicada.');
 let n=0n;for(const digit of digits){const val=parseInt(digit,16);if(val>=b)throw Error('Dígito no válido en base '+b+'.');n=n*BigInt(b)+BigInt(val);}
 return negative?-n:n;
};
SCHEMAS.bases={
 title:'Conversión exacta entre bases',
 vars:{number:['Número de partida','texto'],from:['Base de origen','entero'],to:['Base de destino','entero'],converted:['Resultado convertido','texto']},
 types:{number:'text',converted:'text'},integers:['from','to'],bounds:{from:[2,16],to:[2,16]},
 rules:[{out:'converted',need:['number','from','to'],fn:([s,b,t])=>parseBigBase(s,b).toString(t).toUpperCase()},
  {out:'number',need:['converted','to','from'],fn:([s,t,b])=>parseBigBase(s,t).toString(b).toUpperCase()}],
 note:'Representación de un número entero exacto entre bases 2 y 16. La base no se puede deducir de una cadena ambigua sin información adicional.'
};
SCHEMAS.boolean={
 title:'Álgebra de Boole · tabla y evaluación',
 vars:{expr:['Expresión booleana F','texto'],A:['Entrada A','bit'],B:['Entrada B','bit'],C:['Entrada C','bit'],D:['Entrada D','bit'],Y:['Salida para entradas conocidas','bit'],ones:['Índices donde F vale 1','texto'],canonical:['Forma canónica SOP','texto']},
 types:{expr:'text',ones:'text',canonical:'text'},bits:['A','B','C','D','Y'],
 rules:[
  {out:'Y',need:['expr'],fn:([expr],known)=>{
   const p=parseBoolean(expr);
   if(p.vars.some(v=>!Object.hasOwn(known,v)))return null;
   return evalAst(p.ast,known);
  }},
  {out:'ones',need:['expr'],fn:([expr])=>canonical(truthTable(expr)).ones.join(', ')||'ninguno'},
  {out:'canonical',need:['expr'],fn:([expr])=>canonical(truthTable(expr)).sum},
  ...['A','B','C','D'].map(key=>({out:key,need:['expr','Y'],fn:([expr,y],known)=>{
   const p=parseBoolean(expr);if(!p.vars.includes(key))return null;
   const unresolved=p.vars.filter(k=>k!==key&&!Object.hasOwn(known,k));
   const candidates=[0,1].filter(bit=>{
    const total=2**unresolved.length;
    return Array.from({length:total},(_,i)=>{
     const vals={...known,[key]:bit};
     unresolved.forEach((v,j)=>vals[v]=(i>>j)&1);
     return evalAst(p.ast,vals)===y;
    }).some(Boolean);
   });
   return candidates.length===1?candidates[0]:null;
  }}))],
 note:'Las variables no presentes en F no intervienen. Cuando la salida admite más de una combinación, se presentan incógnitas sin determinar.'
};
SCHEMAS.karnaugh={
 title:'Mapa de Karnaugh',
 defaultVariant:'sin-x',
 variants:{
  'sin-x':{
   title:'Minterminos sin estados indiferentes',
   vars:{n:['Número de variables','entero'],ones:['Índices con salida 1','texto'],min:['Expresión mínima','texto']},
   types:{ones:'text',min:'text'},integers:['n'],bounds:{n:[2,4]},
   rules:[{out:'min',need:['n','ones'],fn:([n,s])=>minimizeBoolean(n,parseIndices(s,n)).expression}],
   note:'Mapa de 2 a 4 variables sin estados X; se minimiza sin inventar estados adicionales.'
  },
  'con-x':{
   title:'Minterminos con estados indiferentes',
   vars:{n:['Número de variables','entero'],ones:['Índices con salida 1','texto'],dcs:['Índices indiferentes X','texto'],min:['Expresión mínima','texto']},
   types:{ones:'text',dcs:'text',min:'text'},integers:['n'],bounds:{n:[2,4]},
   rules:[{out:'min',need:['n','ones','dcs'],fn:([n,s,x])=>minimizeBoolean(n,parseIndices(s,n),parseIndices(x,n,'indiferentes')).expression}],
   note:'X solo para estados expresamente declarados indiferentes. Los índices se separan por coma.'
  }
 }
};
const netCandidate=(net,out,name,known)=>{
 const inputs=net.inputs,free=inputs.filter(k=>k!==name&&!Object.hasOwn(known,k)),candidate=[];
 for(const val of [0,1]){
  const exists=Array.from({length:2**free.length},(_,j)=>{
   const values={...known,[name]:val};free.forEach((k,i)=>values[k]=(j>>i)&1);
   return evaluateNetwork(net,values).value===out;
  }).some(Boolean);
  if(exists)candidate.push(val);
 }
 return candidate.length===1?candidate[0]:null;
};
SCHEMAS.redes={
 title:'Red de puertas combinacionales',
 vars:{script:['Definición de la red','texto'],A:['Entrada A','bit'],B:['Entrada B','bit'],C:['Entrada C','bit'],D:['Entrada D','bit'],F:['Salida F','bit'],ones:['Minterminos activos','texto'],min:['Expresión mínima','texto']},
 types:{script:'text',ones:'text',min:'text'},bits:['A','B','C','D','F'],
 rules:[
  {out:'F',need:['script'],fn:([text],known)=>{const net=compileNetwork(text);return net.inputs.every(k=>Object.hasOwn(known,k))?evaluateNetwork(net,known).value:null}},
  {out:'ones',need:['script'],fn:([text])=>tableNetwork(compileNetwork(text)).ones.join(', ')||'ninguno'},
  {out:'min',need:['script'],fn:([text])=>tableNetwork(compileNetwork(text)).minimum},
  ...['A','B','C','D'].map(name=>({out:name,need:['script','F'],fn:([script,y],known)=>{
   const net=compileNetwork(script);return net.inputs.includes(name)?netCandidate(net,y,name,known):null;
  }}))],
 note:'Redes combinacionales de hasta 12 puertas (A–D). Una salida no determina siempre todas las entradas: se enumeran combinaciones compatibles.'
};
SCHEMAS.nudos3={
 title:'Red de corriente continua por nudos',
 vars:{circuit:['Netlist de resistencias y fuentes','texto'],result:['Tensiones nodales resueltas','texto']},
 types:{circuit:'text',result:'text'},
 rules:[{out:'result',need:['circuit'],fn:([c])=>dcNodes({circuit:c}).value}],
 note:'El netlist permite resolver las tensiones de todos los nudos mediante Kirchhoff. Invertir valores de resistencias desde tensiones aisladas no es generalmente único; usa el modelo original para la tabla de corrientes y potencias.'
};

const chronologyVariant=(type,trigger='subida')=>{
 const rs=['NOR','NAND'].includes(type);
 const vars={Q0:['Estado inicial Q','bit']};
 if(rs){vars.S=['Secuencia S','bits'];vars.R=['Secuencia R','bits'];}
 else {
  vars.clock=['Secuencia de reloj CLK','bits'];
  vars.prevClock=['Nivel de reloj antes del primer punto','bit'];
  vars.A=['Entrada D/J/T','bits'];
  if(type==='JK')vars.B=['Entrada K','bits'];
 }
 vars.Qseq=['Secuencia de estados Q','texto'];vars.Qend=['Estado final Q','texto'];
 const need=Object.keys(vars).filter(k=>!['Qseq','Qend'].includes(k));
 const calculate=(vals)=>{
  const model=Object.fromEntries(need.map((k,i)=>[k,vals[i]]));
  const result=simulateWave({type,clock:model.clock,S:model.S,R:model.R,A:model.A,B:model.B,
    initialQ:model.Q0,previousClock:model.prevClock,trigger});
  return result;
 };
 return {title:rs?'Cronograma RS '+type:'Cronograma '+type+' flanco '+(trigger==='subida'?'↑':'↓'),
  vars,types:{...Object.fromEntries(need.filter(k=>['S','R','A','B','clock'].includes(k)).map(k=>[k,'binary'])),Qseq:'text',Qend:'text'},
  bits:['Q0',...(rs?[]:['prevClock'])],
  rules:[{out:'Qseq',need,fn:vals=>calculate(vals).rows.map(r=>r.q===null?'X':String(r.q)).join('')},
   {out:'Qend',need,fn:vals=>String(calculate(vals).finalQ??'X')}],
  note:'Cronograma de muestras discretas. El sentido inverso de una secuencia de estados no es generalmente único; se conservan los estados X prohibidos.'};
};
SCHEMAS.cronogramas={title:'Cronogramas secuenciales',defaultVariant:'D_up',variants:{
 D_up:chronologyVariant('D','subida'),D_down:chronologyVariant('D','bajada'),
 JK_up:chronologyVariant('JK','subida'),JK_down:chronologyVariant('JK','bajada'),
 T_up:chronologyVariant('T','subida'),T_down:chronologyVariant('T','bajada'),
 RS_NOR:chronologyVariant('NOR'),RS_NAND:chronologyVariant('NAND')
}};
const numericTable=(raw,columns,minRows=2,maxRows=40)=>{
 const lines=String(raw).trim().split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(lines.length<minRows||lines.length>maxRows)throw Error('La tabla necesita de '+minRows+' a '+maxRows+' filas.');
 return lines.map((row,i)=>{
  const parts=row.split(';').map(x=>x.trim());
  if(parts.length!==columns)throw Error('Fila '+(i+1)+': escribe '+columns+' columnas separadas por punto y coma.');
  const vals=parts.map(x=>Number(x.replace(',','.')));
  if(vals.some(x=>!Number.isFinite(x)||x===Infinity))throw Error('Fila '+(i+1)+': datos no numéricos.');
  return vals;
 });
};
const interpolateRows=(rows,x,which)=>{
 const sorted=[...rows].sort((a,b)=>a[0]-b[0]);
 if(sorted.some((row,i)=>i>0&&row[0]===sorted[i-1][0]))throw Error('Tabla con coordenadas repetidas.');
 if(x<sorted[0][0]||x>sorted.at(-1)[0])throw Error('El valor queda fuera de la tabla: no se permite extrapolar.');
 if(x===sorted.at(-1)[0])return sorted.at(-1)[which];
 for(let i=1;i<sorted.length;i++)if(x<=sorted[i][0]){
  const a=sorted[i-1],b=sorted[i];
  return a[which]+(b[which]-a[which])*(x-a[0])/(b[0]-a[0]);
 }
 return null;
};
SCHEMAS.diagrama5={
 title:'Diagrama binario tabulado',
 vars:{table:['Tabla composición;líquidus;sólidus','texto'],C:['Composición consultada','%'],T:['Temperatura de consulta','°C'],TL:['Temperatura de líquidus','°C'],TS:['Temperatura de sólidus','°C'],region:['Región del diagrama','texto']},
 types:{table:'text',region:'text'},
 rules:[
  {out:'TL',need:['table','C'],fn:([s,x])=>{
   const rows=numericTable(s,3);if(rows.some(r=>r[1]<r[2]||r[0]<0||r[0]>100))throw Error('Diagrama incompatible: líquidus inferior a sólidus o composición fuera de 0–100 %.');
   return interpolateRows(rows,x,1);
  }},
  {out:'TS',need:['table','C'],fn:([s,x])=>{
   const rows=numericTable(s,3);return interpolateRows(rows,x,2);
  }},
  {out:'region',need:['T','TL','TS'],fn:([t,l,s])=>t>l?'Líquido':t<s?'Sólido':t===l?'Límite líquidus':t===s?'Límite sólidus':'Región sólido + líquido'}
 ],bounds:{C:[0,100]},
 note:'Interpola datos explícitos, no extrapola y no deduce fracciones de fase sin las intersecciones de la isoterma.'
};
SCHEMAS.enfriamiento5={
 title:'Curva de enfriamiento tabulada',
 vars:{table:['Puntos tiempo(s);temperatura(°C)','texto'],Ti:['Temperatura inicial','°C'],Tf:['Temperatura final','°C'],duration:['Duración total','s'],dT:['Variación térmica firmada','°C'],rate:['Tasa térmica media','°C/s']},
 types:{table:'text'},
 rules:[
  {out:'Ti',need:['table'],fn:([s])=>numericTable(s,2)[0][1]},
  {out:'Tf',need:['table'],fn:([s])=>numericTable(s,2).at(-1)[1]},
  {out:'duration',need:['table'],fn:([s])=>{const r=numericTable(s,2);if(r.some((v,i)=>i&&v[0]<=r[i-1][0]))throw Error('Los tiempos deben aumentar estrictamente.');return r.at(-1)[0]-r[0][0]}},
  {out:'dT',need:['Ti','Tf'],fn:([a,b])=>b-a},
  {out:'Tf',need:['Ti','dT'],fn:([a,b])=>a+b},
  {out:'Ti',need:['Tf','dT'],fn:([b,d])=>b-d},
  {out:'rate',need:['dT','duration'],fn:([d,t])=>t===0?null:d/t},
  {out:'dT',need:['rate','duration'],fn:([r,t])=>r*t},
  {out:'duration',need:['dT','rate'],fn:([d,r])=>r===0?null:d/r}
 ],positive:['duration'],
 note:'Tasa media y variación a partir de la curva. Las mesetas no identifican una fase sin diagrama de equilibrio.'
};
SCHEMAS.curva9={
 title:'Curva de tracción',
 variants:{
  tabla:{
   title:'Pendiente inicial de tabla tensión-deformación',
   vars:{table:['Datos deformación;tensión(MPa)','texto'],E:['Módulo secante de primer tramo','GPa']},
   types:{table:'text'},positive:['E'],
   rules:[{out:'E',need:['table'],fn:([s])=>{const r=numericTable(s,2,2,30);
    if(r.some((v,i)=>i&&v[0]<=r[i-1][0]))throw Error('Las deformaciones deben crecer.');
    const d=r[1][0]-r[0][0];return d===0?null:(r[1][1]-r[0][1])/d/1000;}}],
   note:'La pendiente es E solo si el tramo inicial es verdaderamente elástico y lineal.'
  },
  hooke:{
   title:'Ley de Hooke en región elástica',
   vars:{sigma:['Tensión mecánica','MPa'],eps:['Deformación unitaria','adimensional'],E:['Módulo de Young','GPa']},
   rules:[...balance(['sigma'],['E','eps'],1000)],
   positive:['E'],nonnegative:['sigma','eps'],
   note:'σ=1000·E·ε; aplicable solo dentro del rango elástico lineal, no extrapolar hasta rotura.'
  }
 },defaultVariant:'tabla'
};
const tttRows=s=>{
 const rows=numericTable(s,3,2,32);
 if(rows.some(r=>r[1]<=0||r[2]<=r[1]))throw Error('Cada isoterma debe tener fin posterior al inicio y tiempos positivos.');
 return rows;
};
const tttRules=[
 {out:'tStart',need:['table','T'],fn:([s,t])=>10**interpolateRows(tttRows(s).map(r=>[r[0],Math.log10(r[1])]),t,1)},
 {out:'tEnd',need:['table','T'],fn:([s,t])=>10**interpolateRows(tttRows(s).map(r=>[r[0],Math.log10(r[2])]),t,1)},
 {out:'status',need:['tStart','tEnd','hold'],fn:([a,b,t])=>t<a?'Antes de inicio tabulado':t>=b?'Después del final tabulado':'Entre inicio y final tabulados'}
];
SCHEMAS.ttt6={
 title:'Diagrama TTT tabulado',
 vars:{table:['Isotermas T(°C);inicio(s);fin(s)','texto'],T:['Temperatura de consulta','°C'],tStart:['Tiempo interpolado de inicio','s'],tEnd:['Tiempo interpolado de fin','s']},
 types:{table:'text'},rules:tttRules.slice(0,2),positive:['tStart','tEnd'],
 note:'Interpolación lineal de log₁₀(t) por temperatura; no extrapolar y no deducir porcentajes transformados.'
};
SCHEMAS.estancia6={
 title:'Permanencia isotérmica TTT',
 vars:{table:['Isotermas T(°C);inicio(s);fin(s)','texto'],T:['Temperatura de permanencia','°C'],hold:['Tiempo de permanencia','s'],tStart:['Tiempo inicio estimado','s'],tEnd:['Tiempo fin estimado','s'],status:['Estado del proceso','texto']},
 types:{table:'text',status:'text'},rules:tttRules,positive:['hold','tStart','tEnd'],
 note:'Estado relativo a inicio y fin tabulados. Una permanencia intermedia no determina fracción transformada.'
};
SCHEMAS.secuencia8={
 title:'Secuencia neumática espacio-fase',
 vars:{sequence:['Secuencia A+ B+ B- A-','texto'],phases:['Número de fases','fases'],Afinal:['Estado final de A','bit'],Bfinal:['Estado final de B','bit'],history:['Evolución de A y B','texto']},
 types:{sequence:'text',history:'text'},bits:['Afinal','Bfinal'],
 rules:[
  ...['phases','Afinal','Bfinal','history'].map(out=>({out,need:['sequence'],fn:([s])=>{
   const moves=s.trim().toUpperCase().split(/[,;\s]+/).filter(Boolean);
   if(moves.length<2||moves.length>14)throw Error('Introduce de 2 a 14 maniobras.');
   const state={A:0,B:0},rows=[];
   for(const cmd of moves){
    if(!/^[AB][+-]$/.test(cmd))throw Error('Acción inválida '+cmd);
    const v=cmd.endsWith('+')?1:0,k=cmd[0];
    if(state[k]===v)throw Error('Movimiento repetido sin cambio de estado: '+cmd);
    state[k]=v;rows.push(cmd+': A='+state.A+' B='+state.B);
   }
   return {phases:moves.length,Afinal:state.A,Bfinal:state.B,history:rows.join(' | ')}[out];
  }}))
 ],note:'Secuencia didáctica ideal desde A=B=0. Los estados finales NO determinan una secuencia de maniobras única.'
};
SCHEMAS.tratamientos6={
 title:'Guía de tratamientos térmicos',
 defaultVariant:'temple',
 variants:Object.fromEntries([
  ['recocido','Recocido: enfriamiento generalmente lento; no se puede predecir la dureza sin material, ciclo y microestructura.'],
  ['normalizado','Normalizado: enfriamiento habitual al aire; estructura depende del material y proceso.'],
  ['temple','Temple: enfriamiento rápido; posible martensita según templabilidad, sección y medio.'],
  ['revenido','Revenido: ciclo tras temple para ajustar propiedades; requiere conocer microestructura previa.']
 ].map(([kind,info])=>[kind,{
  title:kind.charAt(0).toUpperCase()+kind.slice(1),
  vars:{T:['Temperatura prevista','°C'],time:['Tiempo de permanencia','s'],material:['Material y composición','texto'],guide:['Limitación y finalidad','texto']},
  types:{material:'text',guide:'text'},nonnegative:['time'],
  rules:[{out:'guide',need:['material','T','time'],fn:()=>info}],
  note:'Orientación cualitativa: no existe despeje físico de dureza, fases ni temperatura óptima sin información metalúrgica adicional.'}]))
};
// Magnitudes sinusoidales adicionales: el inverso de una senoide no da una fase única.
SCHEMAS.onda13.vars.phi=['Fase inicial','rad'];
SCHEMAS.onda13.vars.t=['Instante','s'];
SCHEMAS.onda13.vars.vInstant=['Tensión instantánea','V'];
SCHEMAS.onda13.rules.push(
 {out:'vInstant',need:['Vmax','omega','phi','t'],fn:([v,w,p,t])=>v*Math.sin(w*t+p)},
 {out:'Vmax',need:['vInstant','omega','phi','t'],fn:([v,w,p,t])=>{
   const s=Math.sin(w*t+p);return Math.abs(s)<1e-12?null:v/s;
 }}
);
SCHEMAS.onda13.note+=' La fase/instante no se despejan desde una sola muestra: hay infinitas soluciones periódicas.';
for(const variant of Object.values(SCHEMAS.rlc13.variants)){
 variant.hidden=[...(variant.hidden??[]),'I2'];
 variant.rules.push(
  {out:'I2',need:['I'],fn:([i])=>i*i},
  {out:'I2',need:['P','R'],fn:([p,r])=>r===0?null:p/r},
  {out:'I',need:['I2'],fn:([i2])=>i2>=0?Math.sqrt(i2):null}
 );
}
// Factor para pasar a la unidad canónica del modelo, salvo temperaturas afines.
const UNIT_CONVERSIONS={
 'V':{'V':1,'kV':1000,'mV':0.001},
 'A':{'A':1,'mA':0.001},
 'Ω':{'Ω':1,'kΩ':1000},
 'W':{'W':1,'kW':1000},
 'J':{'J':1,'kJ':1000},
 's':{'s':1,'min':60,'h':3600},
 'h':{'h':1,'min':1/60,'s':1/3600},
 'rpm':{'rpm':1,'rad/s':60/(2*PI)},
 'mm':{'mm':1,'cm':10,'m':1000},
 'm':{'m':1,'km':1000},
 'mm²':{'mm²':1,'cm²':100,'m²':1e6},
 'N·m':{'N·m':1,'N·cm':0.01},
 'bar':{'bar':1,'kPa':0.01,'Pa':1e-5},
 'L/min':{'L/min':1,'m³/s':60000},
 'm/s':{'m/s':1,'km/h':1/3.6},
 'kN':{'kN':1,'N':0.001},
 'GPa':{'GPa':1,'MPa':0.001},
 'MPa':{'MPa':1,'Pa':1e-6},
 'kWh':{'kWh':1,'Wh':0.001,'J':1/3.6e6},
 'Hz':{'Hz':1,'kHz':1000},
 'cm³':{'cm³':1,'L':1000},
 'K':{'K':1,'°C':null},
 'rad':{'rad':1,'°':Math.PI/180},
 'µF':{'µF':1,'mF':1000,'F':1e6},
 'mH':{'mH':1,'H':1000}
};
function toModelUnit(value,canonical,chosen){
 if(chosen===canonical||!chosen)return value;
 if(canonical==='K'&&chosen==='°C')return value+273.15;
 const factor=UNIT_CONVERSIONS[canonical]?.[chosen];
 if(!Number.isFinite(factor))throw Error('Unidad no admitida para '+canonical+'.');
 return value*factor;
}

const variantSchema=(id,form={})=>{
 const model=SCHEMAS[id];
 if(!model)return null;
 if(!model.variants)return model;
 const idVariant=String(form.__variant??model.defaultVariant??Object.keys(model.variants)[0]);
 const choice=model.variants[idVariant];
 if(!choice)throw Error('Variante del modelo desconocida.');
 return {...choice,title:model.title+' · '+(choice.title??idVariant),variantId:idVariant,variantOptions:Object.entries(model.variants).map(([v,obj])=>[v,obj.title??v])};
};
export const supportsProblemMode=id=>Object.hasOwn(SCHEMAS,id);
export function createProblemData(id){if(!supportsProblemMode(id))return null;const s=variantSchema(id);return {...Object.fromEntries(Object.keys(s.vars).map(k=>[k,''])),...(s.variantId?{__variant:s.variantId}:{})};}
export function createProblemExample(id){
 const sample=EXAMPLE_DATA[id];
 if(!sample||!supportsProblemMode(id))return null;
 const template=createProblemData(id);
 // El ejemplo conserva únicamente campos de la variante seleccionada.
 const variant=sample.__variant??template.__variant;
 const schema=variantSchema(id,{__variant:variant});
 return {...Object.fromEntries(Object.keys(schema.vars).map(k=>[k,String(sample[k]??'')])),...(variant?{__variant:variant}:{})};
}
// La validación verde comprueba un dato individual, NO la consistencia del problema completo.
export function checkProblemField(id,values,key){
 const schema=variantSchema(id,values);
 if(!schema?.vars?.[key])return false;
 const raw=String(values?.[key]??'').trim();
 if(!raw)return false;
 const type=schema.types?.[key]??'number';
 if(type==='binary')return /^[01]{1,256}$/.test(raw);
 if(type==='text')return raw.length<=2000;
 const parsed=Number(raw.replace(',','.'));
 if(!Number.isFinite(parsed))return false;
 let value;
 try{value=toModelUnit(parsed,schema.vars[key][1],values[key+'Unit']);}catch{return false;}
 if(!Number.isFinite(value))return false;
 if(schema.bits?.includes(key)&&value!==0&&value!==1)return false;
 if(schema.positive?.includes(key)&&value<=0)return false;
 if(schema.nonnegative?.includes(key)&&value<0)return false;
 if(schema.fractions?.includes(key)&&(value<0||value>1))return false;
 if(schema.integers?.includes(key)&&!Number.isInteger(value))return false;
 if(schema.bounds?.[key]&&(value<schema.bounds[key][0]||value>schema.bounds[key][1]))return false;
 return true;
}
// Validación cruzada de los datos proporcionados (sin deducir valores ausentes).
// Retorna claves de magnitudes a destacar y su explicación, nunca señala datos vacíos.
export function getProblemFieldErrors(id,values={}){
 const schema=variantSchema(id,values);
 if(!schema)return {};
 const errors={},known={};
 for(const [key,[label,unit]] of Object.entries(schema.vars)){
  const raw=String(values[key]??'').trim();
  if(!raw)continue;
  if(!checkProblemField(id,values,key)){
   errors[key]='Revisa '+label.toLowerCase()+': el dato o su unidad no es válido.';
   continue;
  }
  if((schema.types?.[key]??'number')==='number'){
   known[key]=toModelUnit(Number(raw.replace(',','.')),unit,values[key+'Unit']);
  }else known[key]=raw;
 }
 const has=(...keys)=>keys.every(k=>Object.hasOwn(known,k));
 const invalid=(keys,message)=>keys.filter(k=>has(k)).forEach(k=>{errors[k]??=message;});
 const near=(a,b)=>Math.abs(a-b)<=1e-7*Math.max(1,Math.abs(a),Math.abs(b));
 if(id==='cilindro8'){
  if(has('D','d')&&known.d>=known.D)invalid(['D','d'],'El vástago debe tener un diámetro menor que el pistón.');
  if(has('A','Ar')&&known.Ar>=known.A)invalid(['A','Ar'],'El área anular debe ser menor que el área del pistón.');
  if(has('D','A')&&!near(known.A,Math.PI*known.D**2/4))invalid(['D','A'],'El área del pistón no corresponde al diámetro indicado.');
  if(has('D','d','Ar')&&!near(known.Ar,Math.PI*(known.D**2-known.d**2)/4))invalid(['D','d','Ar'],'El área anular no corresponde a los diámetros indicados.');
 }
 if(id==='carnot12'&&has('Th','Tc')&&known.Tc>=known.Th)invalid(['Th','Tc'],'El foco caliente debe superar al frío.');
 if(id==='palanca5'){
  if(has('a','b')&&known.a>=known.b)invalid(['a','b'],'La composición α debe ser menor que β.');
  if(has('a','c')&&known.c<known.a)invalid(['a','c'],'La composición global no puede ser menor que α.');
  if(has('b','c')&&known.c>known.b)invalid(['b','c'],'La composición global no puede superar a β.');
  for(const key of ['a','b','c'])if(has(key)&&(known[key]<0||known[key]>100))invalid([key],'La composición debe estar entre 0 y 100 %.');
 }
 if(id==='hierro5'&&has('C')&&(known.C<(schema.variantId==='tradicional'?.022:.02)||known.C>2.11))invalid(['C'],'El carbono está fuera del intervalo del modelo seleccionado.');
 if(id==='dureza9'&&schema.variantId==='brinell'&&has('D','d')&&known.d>=known.D)invalid(['D','d'],'La huella debe ser menor que la bola de Brinell.');
 if(id==='comparadores'&&has('width'))for(const k of ['A','B'])if(has(k)&&known[k]>=2**known.width)invalid([k,'width'],'El operando supera los bits seleccionados.');
 if(id==='aritmetica-digital'){
  if(has('width'))for(const k of ['A','B'])if(has(k)&&known[k]>=2**known.width)invalid([k,'width'],'El operando supera la anchura seleccionada.');
  if(has('width','Ybits')&&known.Ybits.length!==known.width)invalid(['width','Ybits'],'El resultado binario no tiene la longitud indicada.');
 }
 if(id==='bcd'){
  if(has('code')&&(known.code.length!==4||parseInt(known.code,2)>9))invalid(['code'],'El BCD debe contener cuatro bits y representar un dígito 0–9.');
  if(has('segments')&&known.segments.length!==7)invalid(['segments'],'El display debe contener siete segmentos.');
 }
 if(id==='contadores'&&['asc','desc'].includes(schema.variantId)){
  if(has('width','M')&&known.M>2**known.width)invalid(['width','M'],'El módulo es mayor que la capacidad del contador.');
  for(const k of ['Q0','Qf'])if(has(k,'M')&&known[k]>=known.M)invalid([k,'M'],'El estado no puede alcanzar el módulo.');
 }
 if(id==='motor12'&&has('N')&&known.N>24)invalid(['N'],'El modelo admite un máximo de 24 cilindros.');
 if(id==='raices4'&&has('a')&&known.a===0)invalid(['a'],'Una ecuación cuadrática requiere a distinto de cero.');
 // Evaluar únicamente ecuaciones cuyos miembros son datos originales conocidos;
 // las incógnitas aún no calculadas no se consideran errores.
 for(const rule of schema.rules??[]){
  if(!Object.hasOwn(known,rule.out)||!rule.need.every(k=>Object.hasOwn(known,k)))continue;
  if(typeof known[rule.out]!=='number')continue;
  try{
   const expected=rule.fn(rule.need.map(k=>known[k]),known);
   if(typeof expected==='number'&&Number.isFinite(expected)&&!near(known[rule.out],expected)){
    invalid([rule.out,...rule.need],'Los datos proporcionados no cumplen la relación de esta calculadora.');
   }
  }catch{ /* Las fórmulas parciales pueden ser no evaluables; el solucionador dará el detalle. */ }
 }
 return errors;
}
export function renderProblemForm(id,values,requests=[]){
 const s=variantSchema(id,values);const fieldErrors=getProblemFieldErrors(id,values);const fields=Object.entries(s.vars).map(([key,[label,unit]])=>
  '<div class="field problem-variable'+(fieldErrors[key]?' is-invalid':checkProblemField(id,values,key)?' is-valid':'')+'"><label for="problem-'+esc(key)+'">'+esc(label)+' ('+esc(unit)+')</label>'+
  '<div class="field-row"><input id="problem-'+esc(key)+'" data-problem-field="'+esc(key)+'" inputmode="decimal" autocomplete="off" aria-invalid="'+(fieldErrors[key]?'true':'false')+'" placeholder="'+esc(EXAMPLE_DATA[id]&&(!s.variantId||EXAMPLE_DATA[id].__variant===s.variantId)&&String(EXAMPLE_DATA[id][key]??'').trim()?'Ej.: '+String(EXAMPLE_DATA[id][key]).slice(0,55):'¿? Incógnita')+'" value="'+esc(values[key]??'')+'"/>'+
  (fieldErrors[key]?'<small class="problem-field-error" role="status">'+esc(fieldErrors[key])+'</small>':'')+(UNIT_CONVERSIONS[unit]?'<select data-problem-unit="'+esc(key)+'" aria-label="Unidad de '+esc(label)+'">'+Object.keys(UNIT_CONVERSIONS[unit]).map(u=>'<option value="'+esc(u)+'" '+(String(values[key+'Unit']??unit)===u?'selected':'')+'>'+esc(u)+'</option>').join('')+'</select>':'')+'</div>'+
  '<label class="problem-target-label" style="display:inline-flex!important;align-items:center!important;gap:8px!important;width:auto!important;max-width:100%;margin:8px 0 0!important;cursor:pointer">'+
  '<input type="checkbox" class="problem-target-native" data-problem-target="'+esc(key)+'" '+(requests.includes(key)?'checked':'')+' style="position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;overflow:hidden!important;clip-path:inset(50%)!important;pointer-events:none!important"/>'+
  '<span class="problem-tick" aria-hidden="true" style="display:inline-flex!important;flex:0 0 16px!important;width:16px!important;height:16px!important;align-items:center;justify-content:center;box-sizing:border-box;border:1.5px solid #7283a0;border-radius:4px;background:var(--surface2)"></span>'+
  '<span class="problem-target-copy">Es una incógnita del ejercicio</span></label></div>').join('');
 const variant=s.variantOptions?'<div class="field"><label for="problem-variant">Modalidad del problema</label><select id="problem-variant" data-problem-variant>'+s.variantOptions.map(([k,label])=>'<option value="'+esc(k)+'" '+(k===s.variantId?'selected':'')+'>'+esc(label)+'</option>').join('')+'</select></div>':'';
 return '<form id="calculator-form" novalidate><div class="problem-top-actions"><button type="button" class="btn btn-outline" data-action="load-problem-example">Cargar datos de ejemplo</button><button type="button" class="btn btn-outline" data-action="clear-problem">Limpiar datos</button></div><p class="small subtle">Rellena los datos conocidos y marca las incógnitas. Cada dato válido se resalta en verde (la coherencia del conjunto se comprueba al resolver).</p>'+variant+'<div class="advanced-fields">'+fields+'</div><p class="info">'+esc(s.note)+'</p><div class="form-actions"><button type="submit" class="btn btn-primary">Calcular magnitudes</button></div></form>';
}
function verifyModelDomain(id,s,k){
 const has=(...keys)=>keys.every(key=>Object.hasOwn(k,key));
 if(id==='carnot12'&&has('Th','Tc')&&k.Th<=k.Tc)throw Error('Datos incompatibles: el foco caliente debe superar al frío en kelvin.');
 if(id==='hierro5'&&has('C')){
  const low=s.variantId==='tradicional'?.022:.02;
  if(k.C<low||k.C>2.11)throw Error('Carbono fuera del modelo Fe–Fe₃C seleccionado ('+low+' a 2,11 %).');
 }
 if(id==='palanca5'){
  if(has('a','b')&&k.a>=k.b)throw Error('Debe cumplirse Cα < Cβ.');
  if(has('a','c')&&k.c<k.a)throw Error('La composición global no puede ser menor que la de fase α.');
  if(has('b','c')&&k.c>k.b)throw Error('La composición global no puede superar a la de fase β.');
  for(const key of ['a','b','c'])if(has(key)&&(k[key]<0||k[key]>100))throw Error('Composición fuera de 0–100 %.');
 }
 if(id==='cilindro8'){
  if(has('D','d')&&k.d>=k.D)throw Error('El vástago debe ser menor que el diámetro del pistón.');
  if(has('A','Ar')&&k.Ar>k.A)throw Error('El área anular no puede superar al área del pistón.');
}
 if(id==='dureza9'&&s.variantId==='brinell'&&has('D','d')&&k.d>=k.D)throw Error('En Brinell, la huella debe ser menor que la bola.');
 if(id==='comparadores'&&has('width')){
  for(const key of ['A','B'])if(has(key)&&k[key]>=2**k.width)throw Error('El operando supera la anchura del comparador.');
 }
 if(id==='aritmetica-digital'){
  if(has('width'))for(const key of ['A','B'])if(has(key)&&k[key]>=2**k.width)throw Error('El operando '+key+' supera '+k.width+' bits.');
  if(has('Ybits','width')&&k.Ybits.length!==k.width)throw Error('Resultado binario incompatible con la anchura.');
 }
 if(id==='bcd'){
  if(has('code')&&(k.code.length!==4||parseInt(k.code,2)>9))throw Error('Código BCD incorrecto: son cuatro bits que representan 0–9.');
  if(has('segments')&&k.segments.length!==7)throw Error('El display necesita siete segmentos (abcdefg).');
 }
 if(id==='contadores'&&['asc','desc'].includes(s.variantId)){
  if(has('width','M')&&k.M>2**k.width)throw Error('El módulo supera los biestables disponibles.');
  for(const key of ['Q0','Qf'])if(has(key,'M')&&k[key]>=k.M)throw Error('El estado '+key+' está fuera del módulo.');
 }
 if(id==='diagrama5'&&has('table')){
  const rows=numericTable(k.table,3);
  if(rows.some(r=>r[0]<0||r[0]>100||r[1]<r[2]))throw Error('Diagrama con composición fuera de 0–100 % o líquidus inferior a sólidus.');
  const sorted=[...rows].sort((a,b)=>a[0]-b[0]);if(sorted.some((r,i)=>i&&r[0]===sorted[i-1][0]))throw Error('Composiciones repetidas en el diagrama.');
 }
 if(id==='enfriamiento5'&&has('table')){
  const rows=numericTable(k.table,2);if(rows.some((r,i)=>r[0]<0||i>0&&r[0]<=rows[i-1][0]))throw Error('La serie temporal debe ser no negativa y estrictamente creciente.');
 }
 if(['ttt6','estancia6'].includes(id)&&has('table')){
  const rows=[...tttRows(k.table)].sort((a,b)=>a[0]-b[0]);
  if(rows.some((r,i)=>i&&r[0]===rows[i-1][0]))throw Error('La tabla TTT tiene temperaturas repetidas.');
 }
 if(id==='motor12'&&has('N')&&k.N>24)throw Error('Motor con más de 24 cilindros fuera del modelo.');
 if(id==='raices4'&&has('a')&&k.a===0)throw Error('Una ecuación cuadrática requiere a distinto de cero.');
}
const near=(x,y)=>typeof x==='number'&&typeof y==='number'?Math.abs(x-y)<=1e-7*Math.max(1,Math.abs(x),Math.abs(y)):String(x)===String(y);
const printed=x=>typeof x==='number'?String(Number(x.toPrecision(10))):String(x);
export function solveProblem(id,form,requests=[]){
 const s=variantSchema(id,form);if(!s)throw Error('Esta calculadora no dispone todavía de resolución multivariable.');
 const known={};for(const key of Object.keys(s.vars)){
  const raw=String(form[key]??'').trim();if(!raw)continue;
  const type=s.types?.[key]??'number';
  const rawNumber=type==='text'||type==='binary'?raw:Number(raw.replace(',','.'));
  if(type==='binary'&&!/^[01]{1,256}$/.test(raw))throw Error('La magnitud '+s.vars[key][0]+' debe contener únicamente ceros y unos (hasta 256 bits).');
  const n=type==='number'?toModelUnit(rawNumber,s.vars[key][1],form[key+'Unit']):rawNumber;
  if(type==='number'&&!Number.isFinite(n))throw Error('El valor de '+s.vars[key][0]+' debe ser numérico y finito.');
  if(type==='text'&&raw.length>2000)throw Error('El texto introducido supera 2000 caracteres.');
  if(s.bits?.includes(key)&&![0,1].includes(n))throw Error(s.vars[key][0]+' debe valer 0 o 1.');
  if(type==='number'&&s.bounds?.[key]&&(n<s.bounds[key][0]||n>s.bounds[key][1]))throw Error('La magnitud '+s.vars[key][0]+' debe estar entre '+s.bounds[key].join(' y ')+'.');
  if(s.positive?.includes(key)&&n<=0)throw Error(s.vars[key][0]+' debe ser mayor que cero.');
  if(s.nonnegative?.includes(key)&&n<0)throw Error(s.vars[key][0]+' no puede ser negativo.');
  if(s.fractions?.includes(key)&&(n<0||n>1))throw Error(s.vars[key][0]+' debe estar entre cero y uno.');
  if(s.integers?.includes(key)&&!Number.isInteger(n))throw Error(s.vars[key][0]+' debe ser un entero.');
  known[key]=n;
 }
 if(Object.keys(known).length===0)throw Error('Introduce algún dato del enunciado.');
 verifyModelDomain(id,s,known);
 const original=new Set(Object.keys(known)),steps=[],teachingSteps=[];
 for(let pass=0;pass<15;pass++){
  let changed=false;
  for(const rule of s.rules){
   if(!rule.need.every(k=>Object.hasOwn(known,k)))continue;
   const candidate=rule.fn(rule.need.map(k=>known[k]),known);
   if(candidate===null||candidate===undefined||(typeof candidate==='number'&&!Number.isFinite(candidate)))continue;
   if(s.types?.[rule.out]==='binary'&&!/^[01]{1,256}$/.test(String(candidate)))throw Error('El resultado binario no tiene un formato válido.');
   if(Object.hasOwn(known,rule.out)){
    if(!near(known[rule.out],candidate))throw Error('Datos incompatibles: las relaciones físicas no se cumplen ('+rule.out+').');
   }else{
    if(s.bits?.includes(rule.out)&&![0,1].includes(candidate))throw Error('El resultado lógico debe ser 0 o 1.');
    if(s.positive?.includes(rule.out)&&candidate<=0)throw Error('Datos incompatibles: '+(s.vars[rule.out]?.[0]??rule.out)+' debe ser positiva.');
    if(s.nonnegative?.includes(rule.out)&&candidate<0)throw Error('Datos incompatibles: '+(s.vars[rule.out]?.[0]??rule.out)+' no puede ser negativa.');
    if(s.fractions?.includes(rule.out)&&(candidate<0||candidate>1))throw Error('Datos incompatibles: '+(s.vars[rule.out]?.[0]??rule.out)+' debe estar entre 0 y 1.');
    if(s.integers?.includes(rule.out)&&!near(candidate,Math.round(candidate)))throw Error('Datos incompatibles: '+(s.vars[rule.out]?.[0]??rule.out)+' debe ser un entero.');
    const previous={...known};
    known[rule.out]=s.integers?.includes(rule.out)?Math.round(candidate):candidate;
    verifyModelDomain(id,s,known);
    if(s.vars[rule.out])teachingSteps.push(buildTeachingStep({toolId:id,rule,knownBefore:previous,value:known[rule.out],schema:s,form}));
    if(s.vars[rule.out])steps.push('Con '+rule.need.map(k=>(s.vars[k]?.[0]??k)+' = '+printed(known[k])+' '+(s.vars[k]?.[1]??'')).join(' y ')+', se obtiene '+s.vars[rule.out][0]+' = '+printed(known[rule.out])+' '+s.vars[rule.out][1]+'.');
    changed=true;
   }
  }
  if(!changed)break;
 }
 const keys=Object.keys(s.vars),found=keys.filter(k=>Object.hasOwn(known,k)&&!original.has(k)),missing=keys.filter(k=>!Object.hasOwn(known,k));
 const fmt=k=>s.vars[k][0]+': '+printed(known[k])+' '+s.vars[k][1];
 const targetInfo=requests.length?'<p class="info"><strong>Incógnitas solicitadas:</strong> '+esc(requests.map(k=>s.vars[k]?.[0]??k).join(', '))+'. '+esc(requests.filter(k=>missing.includes(k)).length?'Algunas no se pueden resolver con los datos aportados.':'Todas las incógnitas solicitadas con datos suficientes están resueltas.')+'</p>':'';
 const extra=targetInfo+'<h3>Magnitudes del problema</h3><div class="table-wrap"><table class="result-table"><thead><tr><th>Magnitud</th><th>Valor</th><th>Origen</th></tr></thead><tbody>'+keys.map(k=>'<tr><td>'+esc(s.vars[k][0])+'</td><td>'+ (Object.hasOwn(known,k)?esc(printed(known[k])+' '+s.vars[k][1]):'Sin determinar')+'</td><td>'+(original.has(k)?'Dato':Object.hasOwn(known,k)?'Calculado':'Faltan datos')+'</td></tr>').join('')+'</tbody></table></div>'+(missing.length?'<p class="info">No se pueden determinar con los datos aportados: '+esc(missing.map(k=>s.vars[k][0]).join(', '))+'. Introduce otra relación independiente o más datos.</p>':'');
 const main=requests.find(k=>found.includes(k))??found[0]??keys.find(k=>original.has(k));
 return {value:found.length?printed(known[main]):'Sin nuevas incógnitas',unit:found.length?s.vars[main][1]:'',formula:s.title,steps:steps.length?steps:['Con los datos introducidos no es posible deducir nuevas magnitudes.'],teachingSteps,teachingHtml:renderTeaching(teachingSteps,s),extra,warning:missing.length?'Resolución parcial: faltan relaciones o datos.':'',raw:found.length?known[main]:null,computedValues:{...known}};
}
