import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {repositoryExercise,REPOSITORY_TYPES} from '../js/repository-exercises.js';
import {checkAnswer,newExercise,TYPES} from '../js/exercises.js';
import {buildExercisePrintSheet} from '../js/print.js';
import {esc} from '../js/view.js';
import {COTEJO_LOGICA_DIGITAL,COTEJO_DIGITAL_TIPOS,sourceDigitalRows,originalDigitalAnswer,renderDigitalCotejo,printDigitalCotejo} from '../js/cotejo-logica-digital.js';
const expected={
 'libro-or':['0111',11,1],'libro-and':['0001',11,2],
 'libro-not':['10',14,7],'libro-nor':['1000',14,8],
 'libro-nand':['1110',14,9],'libro-xor':['0110',15,10],
 'libro-xnor':['1001',15,11]};
const patterns=['1111110','0110000','1101101','1111001','0110011','1011011','0011111','1110000','1111111','1110011'];
test('Los 16 tipos de B1-B2 quedan incluidos en el catálogo, con fuente y hojas comprobadas',()=>{
 assert.equal(COTEJO_DIGITAL_TIPOS.length,16);
 assert.equal(new Set(COTEJO_DIGITAL_TIPOS).size,16);
 assert.equal(REPOSITORY_TYPES.filter(t=>t.block===1||t.block===2).length,16);
 for(const kind of COTEJO_DIGITAL_TIPOS){
  const t=TYPES.find(x=>x.id===kind),s=COTEJO_LOGICA_DIGITAL[kind];
  assert.ok(t&&s,kind);assert.ok([1,2].includes(t.block));
  assert.match(t.sourcePage,new RegExp(`p\\. ${s.page} .*hoja ${s.leaf}.*problema ${s.problem}`));
  assert.ok(sourceDigitalRows(kind).length>=2);
 }
 assert.equal(TYPES.length,192);
});
for(const [kind,[output,page,problem]] of Object.entries(expected)){
 test(`Puerta ${kind}: tabla completa del volumen I y autocorrección original`,()=>{
  const meta=COTEJO_LOGICA_DIGITAL[kind];assert.equal(meta.page,page);assert.equal(meta.problem,problem);
  assert.equal(originalDigitalAnswer(kind),output);
  assert.equal(sourceDigitalRows(kind).map(x=>x[1]).join(''),output);
  for(const seed of [0,4,8,12,16,20]){
   const e=repositoryExercise(kind,seed);assert.equal(e.sourceType,'ORIGINAL_REFORMULADO');
   assert.equal(e.answer,output);assert.equal(checkAnswer(e,output).correct,true);
   assert.equal(checkAnswer(e,output.split('').map(x=>x==='0'?'1':'0').join('')).correct,false);
  }
 });
}
test('Multiplexores 2:1 y 4:1 seleccionan el índice binario descrito en la fuente',()=>{
 assert.deepEqual(sourceDigitalRows('libro-mux2'),[['C=0','I₀'],['C=1','I₁']]);
 assert.deepEqual(sourceDigitalRows('libro-mux4'),[['00','I0'],['01','I1'],['10','I2'],['11','I3']]);
 for(const kind of ['libro-mux2','libro-mux4'])for(let seed=0;seed<25;seed++){
  const e=repositoryExercise(kind,seed);assert.equal(e.sourceType,'ADAPTADO');
  assert.equal(checkAnswer(e,String(e.answer)).correct,true);
 }
});
test('Suma original se reproduce con dos operandos de seis bits sin cambiar su valor',()=>{
 assert.equal(originalDigitalAnswer('libro-suma'),'101100');
 assert.equal(17+27,44);assert.equal((17+27).toString(2),'101100');
 assert.deepEqual(sourceDigitalRows('libro-suma').at(-1),['A+B','101100₂ = 44']);
 for(const seed of [0,4,8,12]){
  const e=repositoryExercise('libro-suma',seed);
  assert.match(e.prompt,/010001 \+ 011011/);assert.equal(e.answer,'101100');
  assert.equal(checkAnswer(e,'101100').correct,true);
 }
});
test('Sumador completo: tabla exhaustiva de 8 combinaciones y acarreo por mayoría',()=>{
 const sums=sourceDigitalRows('libro-sumador-s'),carries=sourceDigitalRows('libro-sumador-c');
 assert.equal(sums.length,8);assert.equal(carries.length,8);
 for(let i=0;i<8;i++){
  const a=(i>>2)&1,b=(i>>1)&1,c=i&1;
  assert.equal(sums[i][1],String((a+b+c)%2));
  assert.equal(carries[i][1],String(a+b+c>=2?1:0));
 }
 for(const id of ['libro-sumador-s','libro-sumador-c'])for(let seed=0;seed<12;seed++){
  const e=repositoryExercise(id,seed);assert.equal(e.sourceType,'ADAPTADO');
  assert.equal(checkAnswer(e,e.answer).correct,true);
 }
});
test('BCD 8421: diez códigos válidos y patrón impreso separado del convencional',()=>{
 const bcd=sourceDigitalRows('libro-bcd'),segments=sourceDigitalRows('libro-segmentos');
 assert.equal(bcd.length,10);assert.equal(segments.length,10);
 for(let d=0;d<10;d++){
  assert.deepEqual(bcd[d],[String(d),d.toString(2).padStart(4,'0')]);
  assert.equal(segments[d][1].slice(0,7),patterns[d]);
 }
 assert.match(segments[6][1],/convencional: 1011111/);
 assert.match(segments[9][1],/convencional: 1111011/);
 assert.equal(COTEJO_LOGICA_DIGITAL['libro-segmentos'].problem,4);
 assert.equal(COTEJO_LOGICA_DIGITAL['libro-bcd'].problem,3);
 for(const kind of ['libro-bcd','libro-segmentos'])for(let seed=0;seed<20;seed++){
  const e=repositoryExercise(kind,seed);
  assert.equal(e.sourceType,'ADAPTADO');assert.equal(checkAnswer(e,String(e.answer)).correct,true);
 }
});
test('RS conserva convenciones incompatibles por separado y la contradicción del original',()=>{
 assert.deepEqual(sourceDigitalRows('libro-rs-nor'),[['00','mantener Q'],['01','Q=0'],['10','Q=1'],['11','prohibido']]);
 assert.deepEqual(sourceDigitalRows('libro-rs-nand'),[['00','prohibido'],['01','Q=1'],['10','Q=0'],['11','mantener Q']]);
 for(const kind of ['libro-rs-nor','libro-rs-nand']){
  const s=COTEJO_LOGICA_DIGITAL[kind];assert.match(s.scope,/(mezcla|NO el circuito NOR)/);
  for(let seed=0;seed<24;seed++){const e=repositoryExercise(kind,seed);assert.equal(e.sourceType,'ADAPTADO');assert.equal(checkAnswer(e,String(e.answer)).correct,true);}
 }
});
test('No se adelanta ninguna tabla del libro ni el resultado de la suma antes de autorizar',()=>{
 for(const kind of COTEJO_DIGITAL_TIPOS){
  const orig=repositoryExercise(kind,0),adapt=repositoryExercise(kind,1);
  const hidden=renderDigitalCotejo(orig,esc,false),shown=renderDigitalCotejo(orig,esc,true),adapted=renderDigitalCotejo(adapt,esc,true);
  assert.doesNotMatch(hidden,/<tbody>/);assert.match(hidden,/Tabla de valores oculta/);
  assert.doesNotMatch(adapted,/<tbody>/);assert.match(adapted,/Ejercicio adaptado/);
  if(orig.sourceType==='ORIGINAL_REFORMULADO')assert.match(shown,/<tbody>/);
  else assert.doesNotMatch(shown,/<tbody>/);
  assert.match(shown,/Cotejo lógico/);
  assert.doesNotMatch(buildExercisePrintSheet(orig,{reveal:false}),/Cotejo de lógica digital/);
  assert.match(buildExercisePrintSheet(orig,{reveal:true}),/Cotejo de lógica digital/);
  assert.doesNotMatch(printDigitalCotejo(adapt,esc),/<tbody>/);
 }
 assert.doesNotMatch(renderDigitalCotejo(repositoryExercise('libro-suma',0),esc,false),/101100/);
 assert.equal(renderDigitalCotejo({kind:'libro-otro',seed:0},esc,true),'');
});
test('El cotejo P no filtra respuestas antes de su autorización ni atribuye patrones ajenos',async()=>{
 const {COTEJO_P,renderEvidenceP}=await import('../js/trazabilidad-p.js');
 assert.match(COTEJO_P['libro-bcd'].fuente,/problema 3/);
 assert.match(COTEJO_P['libro-segmentos'].fuente,/problema 4/);
 assert.match(COTEJO_P['libro-segmentos'].dato,/1110011.*1111011/);
 assert.match(COTEJO_P['libro-suma'].fuente,/55–56/);
 const hidden=renderEvidenceP('libro-suma',esc);
 assert.doesNotMatch(hidden,/101100/);assert.match(hidden,/Resultado reservado/);
 const original=renderEvidenceP('libro-suma',esc,{reveal:true,original:true});assert.match(original,/101100/);
 const adapted=renderEvidenceP('libro-suma',esc,{reveal:true,original:false});assert.doesNotMatch(adapted,/101100/);
 for(const id of Object.keys(COTEJO_P))assert.doesNotMatch(renderEvidenceP(id,esc),/Relación o cálculo contrastado:<\/strong> [0-9]/);
});
test('Integración: impresión, app, SW y persistencia sin cambios de claves',()=>{
 const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 const print=readFileSync(new URL('../js/print.js',import.meta.url),'utf8');
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(app,/renderDigitalCotejo\(ex,esc/);assert.match(print,/printDigitalCotejo\(ex,esc\)/);
 assert.match(sw,/PREVIOUS_VERSION='techcalc-v115ba-20261207'/);
 assert.match(sw,/VERSION='techcalc-v115ba-20261207'/);
 const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.equal(assets.filter(x=>x==='./js/cotejo-logica-digital.js').length,1);
 for(const file of assets)if(file!=='./')assert.ok(existsSync(new URL('../'+file.slice(2),import.meta.url)),file);
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/techcalc\.v101\./);
 assert.equal(new Set(assets).size,assets.length);
});
