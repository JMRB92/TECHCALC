import {gateValue,minimizeBoolean} from './logic.js';

/**
 * Compilador didáctico de circuitos combinacionales acíclicos.
 * Un renglón define una puerta: T1 = NAND(A,B)
 * Último renglón define la salida: F = O(T1,C)
 * Solo entradas A–D, constantes 0/1 y puertas anteriores. Sin eval().
 */
export const EXAMPLES = Object.freeze({
  nand: `T1 = NAND(A,B)\nT2 = NAND(C,C)\nF = NAND(T1,T2)`,
  nor: `T1 = NOR(A,B)\nT2 = NOR(C,C)\nF = NOR(T1,T2)`,
  mixta: `T1 = Y(A,B)\nT2 = NO(C)\nT3 = XOR(T1,T2)\nF = O(T3,D)`
});
const TYPES = new Set(['Y','O','NO','XOR','NAND','NOR']);
const VALID_REF=/^(?:[A-D]|[01]|T(?:[1-9]|1[0-2]))$/;
const VALID_ID=/^(?:T(?:[1-9]|1[0-2])|F)$/;

export function compileNetwork(source){
  if(typeof source !== 'string' || !source.trim() || source.length > 2000)
    throw Error('Escribe un circuito de hasta 2.000 caracteres.');
  const lines=source.split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!s.startsWith('#'));
  if(!lines.length||lines.length>13)throw Error('Se admiten como máximo 12 puertas y una salida.');
  const known=new Set(['A','B','C','D','0','1']);
  const gates=[];let hasOutput=false;
  for(const [index,line] of lines.entries()){
    const match=/^(T(?:[1-9]|1[0-2])|F)\s*=\s*([A-Z]+)\s*\(\s*([^()]*)\s*\)$/i.exec(line);
    if(!match)throw Error(`Línea ${index+1}: usa, por ejemplo, T1 = NAND(A,B).`);
    const id=match[1].toUpperCase(),type=match[2].toUpperCase(),refs=match[3].split(',').map(s=>s.trim().toUpperCase());
    if(!VALID_ID.test(id)||!TYPES.has(type))throw Error(`Línea ${index+1}: identificador o puerta no permitidos.`);
    if((type==='NO'&&refs.length!==1)||(type!=='NO'&&refs.length!==2))
      throw Error(`Línea ${index+1}: la puerta ${type} necesita ${type==='NO'?'una entrada':'dos entradas'}.`);
    if(refs.some(x=>!VALID_REF.test(x)))throw Error(`Línea ${index+1}: solo se admiten A–D, 0, 1 o T1–T12.`);
    for(const ref of refs)if(!known.has(ref))throw Error(`Línea ${index+1}: ${ref} no está definido todavía. No se permiten ciclos ni referencias futuras.`);
    if(known.has(id))throw Error(`Línea ${index+1}: ${id} está repetido.`);
    if(id==='F'&&index!==lines.length-1)throw Error('La salida F debe definirse al final.');
    if(id!=='F'&&hasOutput)throw Error('No se pueden añadir puertas después de la salida F.');
    known.add(id);gates.push({id,type,refs});
    if(id==='F')hasOutput=true;
  }
  if(!hasOutput)throw Error('El circuito debe terminar con una salida F = PUERTA(...).');
  if(gates.filter(x=>x.id!=='F').length>12)throw Error('El circuito admite hasta doce puertas intermedias.');
  const used=new Set(['F']); const stack=['F'];
  while(stack.length){
    const id=stack.pop();const gate=gates.find(g=>g.id===id);
    if(!gate)continue;
    for(const ref of gate.refs)if(ref.startsWith('T')&&!used.has(ref)){used.add(ref);stack.push(ref);}
  }
  const isolated=gates.filter(g=>g.id!=='F'&&!used.has(g.id));
  if(isolated.length)throw Error(`Las puertas ${isolated.map(x=>x.id).join(', ')} no llegan a la salida F. Conecta o elimina esas etapas.`);
  const inputNames=['A','B','C','D'].filter(v=>gates.some(g=>g.refs.includes(v)));
  return {gates,inputs:inputNames};
}

export function evaluateNetwork(network,values={}){
  const computed={0:0,1:1};
  for(const v of network.inputs){
    if(values[v]!==0&&values[v]!==1)throw Error(`La entrada ${v} debe ser 0 o 1.`);
    computed[v]=values[v];
  }
  const stages=[];
  for(const g of network.gates){
    const [x,y]=g.refs.map(ref=>computed[ref]);
    const value=gateValue(g.type,x,y);
    computed[g.id]=value;
    stages.push({id:g.id,type:g.type,refs:g.refs,values:g.refs.map(ref=>computed[ref]),value});
  }
  return {value:computed.F,stages};
}

export function tableNetwork(network){
  const n=network.inputs.length,rows=[];
  if(n>4)throw Error('Máximo cuatro variables de entrada.');
  for(let i=0;i<2**n;i++){
    const input=Object.fromEntries(network.inputs.map((v,j)=>[v,(i>>(n-1-j))&1]));
    const r=evaluateNetwork(network,input);
    rows.push({index:i,input,output:r.value,stages:r.stages});
  }
  const ones=rows.filter(r=>r.output===1).map(r=>r.index);
  const min= n?minimizeBoolean(n,ones):{expression:rows[0].output?'1':'0'};
  return {rows,ones,minimum:min.expression,inputs:network.inputs};
}

/** SVG accesible, sin código ni texto HTML de origen sin validar. */
export function networkSvg(network,highlight={}){
  const n=network.gates.length,refs=[...network.inputs];
  if(network.gates.some(g=>g.refs.includes('0')))refs.push('0');
  if(network.gates.some(g=>g.refs.includes('1')))refs.push('1');
  const positions={},width=300+network.gates.length*150,height=Math.max(210,Math.max(refs.length,n)*78+90);
  refs.forEach((r,i)=>positions[r]={x:62,y:70+(i+.5)*(height-110)/Math.max(refs.length,1),depth:0});
  const depths={};
  for(const g of network.gates){
    const depth=1+Math.max(...g.refs.map(r=>depths[r]||0));
    depths[g.id]=depth;
  }
  const depthKeys=[...new Set(Object.values(depths))].sort((a,b)=>a-b);
  const maxDepth=Math.max(...depthKeys,1),dw=Math.max(170,(width-240)/maxDepth);
  for(const d of depthKeys){
    const layer=network.gates.filter(g=>depths[g.id]===d);
    layer.forEach((g,i)=>positions[g.id]={x:80+d*dw,y:70+(i+.5)*(height-110)/layer.length,depth:d});
  }
  const paths=[];
  for(const g of network.gates){
    const p=positions[g.id];
    g.refs.forEach((ref,i)=>{
      const a=positions[ref];const y2=p.y+(g.refs.length===1?0:(i===0?-15:15));
      const x0=a.x+(a.depth===0?7:52),x1=p.x-49,m=x0+(x1-x0)*.5;
      paths.push(`<path d="M${x0.toFixed(1)} ${a.y.toFixed(1)}H${m.toFixed(1)}V${y2.toFixed(1)}H${x1.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.7" />`);
    });
  }
  const labels=refs.map(ref=>`<g><circle cx="${positions[ref].x}" cy="${positions[ref].y}" r="17" fill="var(--surface3,#eef3fb)" stroke="var(--blue,#355ce0)" stroke-width="1.8"/><text x="${positions[ref].x}" y="${positions[ref].y+4}" fill="var(--ink,#17243c)" text-anchor="middle" font-size="13" font-weight="bold">${ref}</text></g>`);
  const boxes=network.gates.map(g=>{
    const {x,y}=positions[g.id],selected=highlight[g.id];
    return `<g><rect x="${x-49}" y="${y-29}" width="99" height="58" rx="12" stroke="var(--blue,#355ce0)" stroke-width="2" fill="var(--surface3,#eef3fb)" /><text x="${x}" y="${y-5}" fill="var(--ink,#17243c)" font-weight="bold" font-size="14" text-anchor="middle">${g.type}</text><text x="${x}" y="${y+16}" fill="var(--ink,#17243c)" font-size="12" text-anchor="middle">${g.id}${selected===0||selected===1?` = ${selected}`:''}</text></g>`;
  });
  const f=positions.F;
  paths.push(`<path d="M${f.x+50} ${f.y}h48" stroke="var(--blue,#355ce0)" stroke-width="2" />`);
  return `<div class="network-scroll"><svg class="network-diagram" viewBox="0 0 ${Math.round(Math.max(width, f.x+160))} ${Math.round(height)}" role="img" aria-label="Esquema funcional de ${network.gates.length} puertas conectadas. Entradas a la izquierda y salida F a la derecha." xmlns="http://www.w3.org/2000/svg">${paths.join('')}${labels.join('')}${boxes.join('')}<text x="${f.x+106}" y="${f.y-9}" fill="var(--ink,#17243c)" font-size="16" text-anchor="middle">F</text></svg></div>`;
}
