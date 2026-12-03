// Inventario reproducible de hojas escaneadas sin OCR ni publicación de PDF.
// Una referencia no acredita lectura exhaustiva; una ausencia no equivale a
// ejercicio faltante. La inspección a detalle se marca solo si hubo evidencia.
import {TYPES} from '../js/exercises.js';
const map=new Map();
const re=/^Volumen (I|II) · p\. (\d+) \(PDF, hoja (\d+)\) · problema (.+)$/;
for(const type of TYPES.filter(t=>t.sourcePage)){
 const m=re.exec(type.sourcePage);
 if(!m)throw Error('Referencia inconsistente: '+type.id);
 const key=m[1]+':'+m[3],list=map.get(key)||[];
 list.push({type:type.id,problem:m[4],page:Number(m[2])});map.set(key,list);
}
const chapters={I:[[9,1],[47,2],[67,3],[83,4],[119,5],[169,6]],II:[[11,7],[51,8],[91,9],[113,10],[125,11],[156,12],[195,13]]};
const reviewed=new Map([
 ['I:75','Diagrama eutéctico: problema 13 en p.148–149; incorporado a teoría B5'],
 ['II:104','RLC serie: problema 5 en p.206–207; incorporado a teoría B13'],
 ['II:108','Ramas R/RL y condensador: problema 9 en p.214–215; incorporado a teoría B13']
]);
export const rows=[];
for(const [volume,n] of [['I',92],['II',124]]){
 for(let leaf=1;leaf<=n;leaf++){
  const printed=[2*leaf-2,2*leaf-1];
  const block=chapters[volume].filter(([start])=>start<=printed[1]).at(-1)?.[1]??null;
  const references=map.get(volume+':'+leaf)||[];
  rows.push({volume,leaf,printed:printed.join('–'),block,
   referencedTypes:references.length,referencedProblems:[...new Set(references.map(x=>x.problem))].sort(),
   reviewedDetail:reviewed.has(volume+':'+leaf),finding:reviewed.get(volume+':'+leaf)||'',
   status:references.length?'Con modalidad referenciada':'Sin modalidad referenciada; contenido por catalogar'});
 }
}
export const summary={leaves:rows.length,referenced:rows.filter(r=>r.referencedTypes>0).length,
 unreferenced:rows.filter(r=>!r.referencedTypes).length,visuallyConfirmed:rows.filter(r=>r.reviewedDetail).length};
if(import.meta.url==='file://'+process.argv[1]){
 if(process.argv.includes('--json'))console.log(JSON.stringify({summary,rows},null,2));
 else{
  const csvEscape=x=>'"'+String(x??'').replaceAll('"','""')+'"';
  const fields=['volume','leaf','printed','block','referencedTypes','referencedProblems','reviewedDetail','finding','status'];
  console.log(fields.join(','));
  for(const row of rows)console.log(fields.map(k=>csvEscape(Array.isArray(row[k])?row[k].join('|'):row[k])).join(','));
 }
}
