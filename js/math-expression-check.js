// Intérprete determinista y SIN eval de expresiones matemáticas docentes.
// Usado únicamente para cotejar que una expresión simbólica equivale al resultado
// de la regla científica; no altera el motor de cálculo ni el historial guardado.
const finite = n => typeof n === 'number' && Number.isFinite(n);

export function evaluateEducationalExpression(expression, known) {
  if(typeof expression !== 'string' || expression.length > 3000) return null;
  const src=expression.replaceAll('π', 'PI').replaceAll('√2','sqrt(2)').replaceAll('√3','sqrt(3)').replace(/√\s*\(/g,'sqrt(').replace(/√\s*([A-Za-z][A-Za-z0-9_]*)/g,'sqrt($1)');
  const tokens=src.match(/\s*(?:\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?|[A-Za-z_][A-Za-z_0-9]*|[()+*/^,-])\s*/g)??[];
  if(tokens.join('').replace(/\s/g,'') !== src.replace(/\s/g,'')) return null;
  const t=tokens.map(x=>x.trim()).filter(Boolean);let index=0,depth=0;
  const peek=()=>t[index];const advance=()=>t[index++];
  function atom(){
    if(++depth>80) throw Error('Expression nesting too deep');
    try{
      const k=advance();
      if(k==='+'||k==='-'){const v=power();return k==='-'?-v:v;}
      if(k==='('){const v=add();if(advance()!==')')throw Error('Missing close parenthesis');return v;}
      if(k==='PI')return Math.PI;
      if(['sqrt','sin','cos','tan','atan','atan2','min','max','abs','log10','log','exp'].includes(k)){
        if(advance()!=='(')throw Error('Falta el argumento de la función');
        const args=[add()];
        while(peek()===','){advance();args.push(add());}
        if(advance()!==')')throw Error('Paréntesis de función sin cerrar');
        const functions={sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,tan:Math.tan,atan:Math.atan,atan2:Math.atan2,min:Math.min,max:Math.max,abs:Math.abs,log10:Math.log10,log:Math.log,exp:Math.exp};
        const arity=k==='atan2'?2:k==='min'||k==='max'?null:1;
        if((arity!==null&&args.length!==arity)||(arity===null&&args.length<2))throw Error('Número incorrecto de argumentos');
        const v=functions[k](...args);if(!finite(v))throw Error('Valor de función fuera del dominio');return v;
      }
      if(k && /^(?:\d|\.)/.test(k)){const v=Number(k);if(!finite(v))throw Error('Invalid number');return v;}
      if(k && Object.hasOwn(known,k) && finite(known[k]))return known[k];
      throw Error('Unknown token');
    }finally{depth--;}
  }
  // Powers bind more strongly than unary minus: -x^2 = -(x^2).
  function power(){let v=atom();if(peek()==='^'){advance();v=v**power();}return v;}
  function product(){let v=power();while(peek()==='*'||peek()==='/'){const op=advance(),rhs=power();v=op==='*'?v*rhs:v/rhs;}return v;}
  function add(){let v=product();while(peek()==='+'||peek()==='-'){const op=advance(),rhs=product();v=op==='+'?v+rhs:v-rhs;}return v;}
  try{const out=add();return index===t.length&&finite(out)?out:null;}catch{return null;}
}
export function checkEducationalFormula(expression,known,actual,{relativeTolerance=1e-7,absoluteTolerance=1e-7}={}){
  if(!finite(actual)||typeof expression!=='string')return {verified:false,computed:null,reason:'Sin expresión numérica contrastable'};
  const computed=evaluateEducationalExpression(expression,known);
  if(!finite(computed))return {verified:false,computed:null,reason:'Expresión no evaluable con los datos disponibles'};
  const error=Math.abs(computed-actual);
  const limit=Math.max(absoluteTolerance,relativeTolerance*Math.max(1,Math.abs(actual),Math.abs(computed)));
  return {verified:error<=limit,computed,reason:error<=limit?'Fórmula y regla de cálculo coherentes':'La fórmula no reproduce el resultado de la regla'};
}
