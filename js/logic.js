/** Motor booleano sin eval ni ejecución de expresiones arbitrarias. */
export function tokenize(text) {
  if(typeof text!=='string'||text.length>250)throw Error('La expresión debe tener entre 1 y 250 caracteres.');
  let s=text.toUpperCase().replace(/\bAND\b/g,'&').replace(/\bXOR\b/g,'^').replace(/\bOR\b/g,'|').replace(/\bNOT\b/g,'!').replace(/\bNO(?=\s+[A-Z(])\b/g,'!').replace(/\s+Y\s+/g,'&').replace(/\s+O\s+/g,'|').replace(/\s+/g,'').replaceAll('¬','!').replaceAll('~','!').replaceAll('∧','&').replaceAll('·','&').replaceAll('*','&').replaceAll('∨','|').replaceAll('+','|').replaceAll('⊕','^');
  if(!s)throw Error('Escribe una expresión lógica.');
  // Separar abreviaturas AND, OR, XOR, NOT sin aceptar ejecución de código.
  s=s.replace(/\bAND\b/g,'&').replace(/\bOR\b/g,'|').replace(/\bXOR\b/g,'^').replace(/\bNOT\b/g,'!');
  const raw=[];
  for(let i=0;i<s.length;i++){
    const c=s[i]; if(/[A-Z01()!&|^']/.test(c))raw.push(c);
    else throw Error(`Símbolo no reconocido: ${c}. Usa A–D, !, &, |, ^ y paréntesis.`);
  }
  const out=[];
  for(const t of raw){
    const last=out.at(-1);
    const end=last&&(/[A-Z01)]/.test(last)||last==="'");
    const begin=/[A-Z01(!]/.test(t);
    if(end&&begin)out.push('&');
    out.push(t);
  }
  return out;
}
export function parseBoolean(text){
  const ts=tokenize(text);let pos=0;
  function primary(){
    const v=ts[pos++];
    if(v==='!')return {op:'not',a:primary()};
    if(v==='('){const x=expr();if(ts[pos++]!==')')throw Error('Falta un paréntesis de cierre.');return postfix(x);}
    if(v==='0'||v==='1')return postfix({op:'const',v:Number(v)});
    if(v&&/^[A-Z]$/.test(v))return postfix({op:'var',v});
    throw Error('Se esperaba una variable, un valor lógico o un paréntesis.');
  }
  function postfix(node){while(ts[pos]==="'"){pos++;node={op:'not',a:node};}return node;}
  function and(){let x=primary();while(ts[pos]==='&'){pos++;x={op:'and',a:x,b:primary()};}return x;}
  function xor(){let x=and();while(ts[pos]==='^'){pos++;x={op:'xor',a:x,b:and()};}return x;}
  function expr(){let x=xor();while(ts[pos]==='|'){pos++;x={op:'or',a:x,b:xor()};}return x;}
  const ast=expr();if(pos!==ts.length)throw Error('Expresión incompleta o sintaxis incorrecta.');
  const vars=[...new Set(ts.filter(v=>/^[A-Z]$/.test(v)))].sort();
  if(vars.length>4)throw Error('Esta versión admite hasta cuatro variables (16 combinaciones).');
  return {ast,vars};
}
export function evalAst(node, values={}){
  switch(node.op){case 'const':return node.v;case 'var':return Number(Boolean(values[node.v]));case 'not':return 1-evalAst(node.a,values);case 'and':return evalAst(node.a,values)&evalAst(node.b,values);case 'or':return evalAst(node.a,values)|evalAst(node.b,values);case 'xor':return evalAst(node.a,values)^evalAst(node.b,values);default:throw Error('Operador lógico desconocido.');}
}
export function truthTable(expr, namedVars){
  const {ast,vars:detected}=typeof expr==='string'?parseBoolean(expr):expr;
  const vars=namedVars || detected; if(vars.length>4)throw Error('Demasiadas variables.');
  const out=[];for(let i=0;i<2**vars.length;i++){
    const values={};vars.forEach((v,k)=>values[v]=(i>>(vars.length-1-k))&1);
    out.push({index:i,values,output:evalAst(ast,values)});
  }
  return {vars,rows:out};
}
export function compareBoolean(expr1,expr2){
  const a=parseBoolean(expr1),b=parseBoolean(expr2),vars=[...new Set([...a.vars,...b.vars])].sort();
  if(vars.length>4)throw Error('El conjunto de variables supera cuatro.');
  const x=truthTable(a,vars),y=truthTable(b,vars);const diff=x.rows.filter((row,i)=>row.output!==y.rows[i].output);
  return {equivalent:diff.length===0,vars,differences:diff};
}
export function mintermLabel(index,n){return [...Array(n)].map((_,i)=>(index>>(n-i-1))&1?'':'¬').join('');}
export function canonical(table){
  const ones=table.rows.filter(x=>x.output===1).map(x=>x.index), zeros=table.rows.filter(x=>x.output===0).map(x=>x.index);
  const n=table.vars.length;
  const sum=ones.length===0?'0':ones.length===2**n?'1':ones.map(i=>table.vars.map((v,k)=>((i>>(n-k-1))&1)?v:`¬${v}`).join('·')).join(' + ');
  const product=zeros.length===0?'1':zeros.length===2**n?'0':zeros.map(i=>'('+table.vars.map((v,k)=>((i>>(n-k-1))&1)?`¬${v}`:v).join(' + ')+')').join('·');
  return {ones,zeros,sum,product};
}
export function parseIndices(input,n,label='minterminos'){
  if(typeof input!=='string')throw Error(`Introduce los ${label}.`);
  if(!input.trim())return [];
  const parts=input.split(/[,;\s]+/).filter(Boolean);if(parts.length>2**n)throw Error(`Demasiados ${label}.`);
  const a=parts.map(x=>{if(!/^\d+$/.test(x))throw Error(`Los ${label} deben ser números enteros.`);const v=Number(x);if(v<0||v>=2**n)throw Error(`Los índices deben estar entre 0 y ${2**n-1}.`);return v;});
  if(new Set(a).size!==a.length)throw Error(`Hay ${label} repetidos.`);
  return a.sort((x,y)=>x-y);
}
function matches(pattern,index,n){return pattern.every((p,k)=>p==='-'||Number(p)===((index>>(n-k-1))&1));}
export function minimizeBoolean(n,ones,dontCares=[]){
  if(!Number.isInteger(n)||n<2||n>4)throw Error('Los mapas admiten de dos a cuatro variables.');
  const setOne=new Set(ones),setDC=new Set(dontCares);
  if([...setOne,...setDC].some(x=>!Number.isInteger(x)||x<0||x>=2**n))throw Error('Índices fuera de rango.');
  if(ones.some(x=>setDC.has(x)))throw Error('Un estado no puede ser simultáneamente 1 e indiferente.');
  if(!ones.length)return {expression:'0',terms:[],patterns:[],ones,dontCares};
  const zeros=[...Array(2**n).keys()].filter(x=>!setOne.has(x)&&!setDC.has(x));
  const valid=[];
  const digits=['0','1','-'];
  function generate(a){
    if(a.length===n){const covered=ones.filter(x=>matches(a,x,n));if(!covered.length||zeros.some(x=>matches(a,x,n)))return;
      valid.push({pattern:a.join(''),ones:covered,all:[...setOne,...setDC].filter(x=>matches(a,x,n)),literalCount:a.filter(x=>x!=='-').length});return;}
    for(const d of digits)generate([...a,d]);
  }generate([]);
  // Mantener solamente implicantes primos: no existe un patrón más general que cubra todos sus unos y no más literal.
  const primes=valid.filter(p=>!valid.some(q=>q!==p&&q.literalCount<p.literalCount&&p.ones.every(x=>q.ones.includes(x))));
  const byOne=new Map(ones.map(x=>[x,primes.filter(p=>p.ones.includes(x))]));
  let best=null;const essential=new Set();
  for(const candidates of byOne.values())if(candidates.length===1)essential.add(candidates[0]);
  const initial=[...essential];let uncovered=ones.filter(x=>!initial.some(p=>p.ones.includes(x)));
  function search(selected,missing){
    if(!missing.length){const arr=[...initial,...selected];const cost=arr.length*100+arr.reduce((s,p)=>s+p.literalCount,0);if(!best||cost<best.cost||(cost===best.cost&&arr.map(p=>p.pattern).sort().join()<best.parts.map(p=>p.pattern).sort().join()))best={cost,parts:arr};return;}
    if(best&&(initial.length+selected.length)*100>=best.cost)return;
    const candidate=missing.map(x=>byOne.get(x)).sort((a,b)=>a.length-b.length)[0];
    for(const p of candidate){if(initial.includes(p)||selected.includes(p))continue;search([...selected,p],missing.filter(x=>!p.ones.includes(x)));}
  }
  if(uncovered.length)search([],uncovered);else best={parts:initial};
  if(!best)throw Error('No se ha podido simplificar la función.');
  const vars=['A','B','C','D'].slice(0,n);
  const parts=best.parts.sort((a,b)=>a.pattern.localeCompare(b.pattern));
  const terms=parts.map(p=>p.pattern.split('').map((x,i)=>x==='-'?'':x==='1'?vars[i]:`¬${vars[i]}`).filter(Boolean).join('·')||'1');
  return {expression:terms.includes('1')?'1':terms.join(' + '),terms,patterns:parts,ones,dontCares};
}
export function grayMap(n,ones,dcs=[],patterns=[]){
  const rowBits=n===2||n===3?1:2,colBits=n-rowBits;
  const gray=k=>k^(k>>1);const out=[];
  for(let r=0;r<2**rowBits;r++){
    const cells=[];for(let c=0;c<2**colBits;c++){
      const index=(gray(r)<<colBits)|gray(c);
      cells.push({index,value:ones.includes(index)?'1':dcs.includes(index)?'X':'0',groups:patterns.map((p,i)=>matches(p.pattern.split(''),index,n)?i:-1).filter(i=>i>=0)});
    }out.push(cells);
  }
  return {rows:out,rowLabels:[...Array(2**rowBits).keys()].map(k=>gray(k).toString(2).padStart(rowBits,'0')),colLabels:[...Array(2**colBits).keys()].map(k=>gray(k).toString(2).padStart(colBits,'0')),rowVars:['A','B','C','D'].slice(0,rowBits).join(''),colVars:['A','B','C','D'].slice(rowBits,n).join('')};
}
export const gateValue=(gate,a,b)=>{const x=Number(a),y=Number(b);switch(gate){case 'Y':return x&y;case 'O':return x|y;case 'XOR':return x^y;case 'NAND':return 1-(x&y);case 'NOR':return 1-(x|y);case 'NO':return 1-x;default:throw Error('Puerta desconocida.');}};
export function countEdges(bits){if(!/^[01]{2,100}$/.test(bits))throw Error('Introduce de 2 a 100 bits (solo 0 y 1).');let rise=0,fall=0;for(let i=1;i<bits.length;i++){if(bits[i-1]==='0'&&bits[i]==='1')rise++;if(bits[i-1]==='1'&&bits[i]==='0')fall++;}return {rise,fall};}
