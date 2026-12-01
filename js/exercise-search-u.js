/* Incremento U: búsqueda de los tipos existentes y enlaces directos a la práctica. */
const normalize = text => String(text ?? '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const aliases={voltaje:'tension',amperios:'intensidad',corriente:'intensidad',piston:'cilindro',engranaje:'engranajes',acero:'traccion',elasticidad:'elastico',bomba:'bomba',calor:'termica'};
export function findExerciseTypes(query,types,blocks=[],limit=36){
 const words=normalize(query).trim().split(/\s+/).filter(Boolean);
 if(!words.length)return [];
 const byId=new Map(blocks.map(b=>[Number(b.id),b]));
 return types.map(t=>{const b=byId.get(Number(t.block));const text=normalize([t.title,t.id,t.sourcePage,t.sourceType,b?.title,b?.group].filter(Boolean).join(' '));const matched=words.every(word=>text.includes(word)||text.includes(aliases[word]||word));const title=normalize(t.title);return {type:t,matched,rank:matched?(words.filter(word=>title.includes(word)).length*2+words.filter(word=>normalize(t.id).includes(word)).length):0};}).filter(x=>x.matched).sort((a,b)=>b.rank-a.rank||a.type.block-b.type.block||a.type.title.localeCompare(b.type.title,'es')).slice(0,limit).map(x=>x.type);
}
export function resolveExerciseLink(route,types){
 const match=/^ejercicios\/(\d{1,2})\/([a-z0-9-]+)$/.exec(route);
 if(!match)return null;
 const block=Number(match[1]);if(block<1||block>13)return null;
 const type=types.find(t=>t.id===match[2]&&Number(t.block)===block);
 return type?{block,type}:null;
}
