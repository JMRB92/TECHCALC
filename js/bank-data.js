// Biblioteca propia, estructurada por fichas y sin copiar material protegido.
// Primera ficha piloto: referencia matemática independiente y revisable.
const PI=Math.PI;
const problem={
 id:'TC-08-014',slug:'tc-08-014',title:'Diámetro de un cilindro neumático',
 block:8,subject:'Neumática e hidráulica',topic:'Cilindros de doble efecto',
 level:'Intermedio',minutes:10,source:'Ejercicio didáctico original de TECHCALC',
 provenance:'CREACION_PROPIA',review:'Modelo y datos comprobados',
 calculator:'cilindro8',keywords:['cilindro','neumática','fuerza','diámetro','presión','pistón','despeje','rendimiento'],
 statement:'Un cilindro neumático de doble efecto desarrolla una fuerza neta de avance de 438,164 N con una presión manométrica de alimentación de 8 bar. En el modelo del ejercicio se considera un rendimiento de 0,85, una fuerza opuesta al movimiento de 50 N y contrapresión nula. Calcula el diámetro interior del pistón, en milímetros. Considera una sección circular.',
 given:[
  {symbol:'F',label:'Fuerza neta de avance',value:438.164,unit:'N'},
  {symbol:'p',label:'Presión manométrica',value:8,unit:'bar'},
  {symbol:'η',label:'Rendimiento',value:0.85,unit:''},
  {symbol:'Fᵣ',label:'Fuerza opuesta',value:50,unit:'N'},
  {symbol:'pᵣ',label:'Contrapresión',value:0,unit:'bar'}
 ],
 unknowns:[{symbol:'A',label:'Área del pistón',unit:'mm²',intermediate:true},{symbol:'D',label:'Diámetro interior',unit:'mm',intermediate:false}],
 assumptions:['Contrapresión de retorno despreciable.','Fuerza opuesta de 50 N aplicada dentro de la expresión corregida por η, tal como se define en este modelo docente.','Presión en bar, área en mm² y fuerza en N; se aplica el factor de conversión 0,1.','No se realizan verificaciones de dimensionamiento comercial ni condiciones de seguridad industrial.'],
 commonErrors:['Confundir bar con N/mm² y omitir el factor 0,1.','Confundir diámetro con radio al convertir área.','Olvidar el rendimiento o la fuerza opuesta.','Redondear resultados intermedios antes del cálculo final.'],
 calculatorValues:{Fadv:'438.164',p:'8',back:'0',spring:'50',eta:'0.85'},
 target:'D',
 extensions:[
  'Con los demás datos constantes, calcula el diámetro necesario si la fuerza neta fuese de 600 N.',
  'Calcula la fuerza de avance si el diámetro del pistón fuese de 40 mm.',
  'Explica qué cambia al disminuir la presión de alimentación.',
  'Razona qué datos adicionales necesitas si la contrapresión no es nula.'
 ],
 hints:[
  'La fuerza es proporcional al área del pistón. Primero despeja A de la ecuación de avance.',
  'Usa F = η(0,1·p·A − Fᵣ), con presión en bar y área en mm².',
  'Despeja A = (F/η + Fᵣ)/(0,1·p). Después aplica D = √(4A/π).'
 ]
};
export const BANK_EXERCISES=[problem];
export const bankById=id=>BANK_EXERCISES.find(x=>x.id===id)||null;
export function solveBankCylinder(ex=problem){
 if(ex.id!=='TC-08-014')throw Error('Modelo didáctico no disponible para esta ficha.');
 const q=Object.fromEntries(ex.given.map(x=>[x.symbol,x.value]));
 const area=(q.F/q['η']+q['Fᵣ'])/(0.1*q.p);
 const diameter=Math.sqrt(4*area/PI);
 const verifiedForce=q['η']*(0.1*q.p*(PI*diameter**2/4)-q['Fᵣ']);
 return {area,diameter,verifiedForce,error:Math.abs(verifiedForce-q.F),
  steps:[
   {title:'Fórmula general',formula:'F = η · (0,1 · p · A − Fᵣ)',description:'El factor 0,1 convierte bar · mm² en newtons. La fuerza resistente está situada dentro del término multiplicado por el rendimiento en este modelo.'},
   {title:'Despeje del área',formula:'F/η = 0,1 · p · A − Fᵣ',substitution:'F/η + Fᵣ = 0,1 · p · A',description:'Dividimos entre η y sumamos la fuerza opuesta.'},
   {title:'Área como incógnita',formula:'A = (F/η + Fᵣ) / (0,1 · p)',description:'Dividimos entre 0,1 · p para aislar A.'},
   {title:'Sustitución numérica',formula:'A = (438,164/0,85 + 50) / (0,1 · 8)',substitution:'A ≈ '+area.toLocaleString('es-ES',{maximumFractionDigits:4})+' mm²',description:'Conservamos suficientes cifras para no acumular error de redondeo.'},
   {title:'Despeje del diámetro',formula:'A = π · D² / 4',substitution:'D = √(4 · A / π)',description:'Despejamos el diámetro de la ecuación del área circular.'},
   {title:'Resultado',formula:'D = √(4 · '+area.toLocaleString('es-ES',{maximumFractionDigits:4})+' / π)',substitution:'D ≈ '+diameter.toLocaleString('es-ES',{maximumFractionDigits:3})+' mm',description:'El resultado del modelo es aproximadamente 30 mm.'},
   {title:'Comprobación de la fuerza',formula:'F = 0,85 · (0,1 · 8 · (π · D²/4) − 50)',substitution:'F ≈ '+verifiedForce.toLocaleString('es-ES',{maximumFractionDigits:3})+' N',description:'Sustituyendo el diámetro, la fuerza coincide con 438,164 N dentro del redondeo.'}
  ]};
}
export function checkBankAnswer(input,ex=problem){
 const raw=String(input??'').trim();
 if(!raw)return {valid:false,correct:false,message:'Introduce el diámetro en milímetros.'};
 const n=Number(raw.replace(',','.'));
 if(!Number.isFinite(n))return {valid:false,correct:false,message:'Introduce un número válido, por ejemplo 30.'};
 if(n<=0)return {valid:false,correct:false,message:'El diámetro debe ser mayor que cero.'};
 const expected=solveBankCylinder(ex).diameter;
 return {valid:true,correct:Math.abs(n-expected)<=0.05,message:Math.abs(n-expected)<=0.05?'Correcto: el diámetro del modelo es aproximadamente 30 mm.':'Todavía no coincide. Revisa el área, el rendimiento, el factor 0,1 y la relación entre área y diámetro.'};
}
