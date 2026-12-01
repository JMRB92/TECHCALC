/* V: herramientas existentes recomendadas para cada ejercicio, sin crear calculadoras nuevas. */
const normalize = s => String(s ?? '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const irrelevant = new Set(['tipo','problema','calcular','calculo','resultado','del','las','los','una','uno','con','para','por','desde','entre','segun','de','en','un','la','el','y','que','se','valor','ejercicio','original','libro']);
const words = s => [...new Set(normalize(s).split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !irrelevant.has(w)))];
/** Devuelve máximo 3 herramientas del MISMO bloque, priorizando términos del enunciado.
 * Si no hay suficiente coincidencia textual, se muestran herramientas del bloque
 * pero nunca se simula que resuelvan literalmente el ejercicio. */
export function relatedToolsForExercise(type, tools, limit=3){
 if(!type || !Number.isInteger(Number(type.block)))return [];
 const block=Number(type.block), candidates=tools.filter(t=>Number(t.block)===block);
 const source=words([type.title,type.kind,type.id].join(' '));
 return candidates.map((tool,index)=>{
  const name=normalize(tool.name), tags=normalize(tool.tags), area=normalize(tool.area);
  const score=source.reduce((n,w)=>n+(name.includes(w)?5:0)+(tags.includes(w)?2:0)+(area.includes(w)?1:0),0);
  return {tool,index,score};
 }).sort((a,b)=>b.score-a.score||a.index-b.index).slice(0,Math.max(0,Math.min(3,Number(limit)||0))).map(x=>x.tool);
}

/** Desde una calculadora, propone prácticas del mismo bloque. */
export function relatedExercisesForTool(tool, types, limit=3){
 if(!tool||!Number.isInteger(Number(tool.block)))return [];
 const pool=types.filter(t=>Number(t.block)===Number(tool.block));
 const query=words([tool.name,tool.tags,tool.area].join(' '));
 return pool.map((type,index)=>{
  const title=normalize(type.title),id=normalize(type.id);
  const score=query.reduce((n,w)=>n+(title.includes(w)?4:0)+(id.includes(w)?1:0),0);
  return {type,index,score};
 }).sort((a,b)=>b.score-a.score||a.index-b.index)
 .slice(0,Math.max(0,Math.min(3,Number(limit)||0))).map(x=>x.type);
}
