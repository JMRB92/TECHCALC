/* Incremento F: procedencia estricta, precisión al final y fuentes reformuladas. */
export const fmt=(n)=>Number(n).toLocaleString('es-ES',{maximumFractionDigits:6});
export const num=(n)=>typeof n==='number'?Number(n.toPrecision(12)):n;
export const choose=(seed,original,options)=>seed%4===0?original:options[(seed%4)-1];
export const item=(block,slug,title,page,pdf,problem,level='Intermedio',adapted=false)=>({
 id:`libro-f-b${block}-${slug}`,block,title,level,collection:'repositorio',adapted,
 sourcePage:`Volumen II · p. ${page} (PDF, hoja ${pdf}) · problema ${problem}`
});
export function pack(meta,seed,{prompt,answer,steps,unit='',answerType='number',diagram=null,tolerance=.005,model='',forceAdapted=false}){
 const original=seed%4===0&&!meta.adapted&&!forceAdapted;
 return {id:`${meta.id}-${seed}`,kind:meta.id,seed,block:meta.block,collection:'repositorio',level:meta.level,
 sourcePage:meta.sourcePage,sourceType:original?'ORIGINAL_REFORMULADO':'ADAPTADO',
 source:`${meta.sourcePage}. ${original?'Datos del problema citado reformulados. El cotejo científico de cada subapartado debe consultarse en la auditoría; esta referencia no garantiza equivalencia literal.':'ADAPTACIÓN DIDÁCTICA: supuestos, magnitudes o valores añadidos explícitamente.'}`,
 prompt,answer:num(answer),answerType,unit,steps,diagram,tolerance,model};
}
