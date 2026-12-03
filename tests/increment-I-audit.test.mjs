import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {CAPITULOS_H,sourceNoticeH} from '../js/theory-h-source-index.js';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {data} from '../js/storage.js';
import {buildPrintSheet} from '../js/print.js';

const metadata=JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_I/RESUMEN_INVENTARIO_I.json',import.meta.url)));
const deep=JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_I/RESUMEN_CORPUS_PROFUNDO_I.json',import.meta.url)));
const blocks=Array.from({length:13},(_,i)=>i+1);

test('I: conservación del producto y del banco de ejercicios, sin reconstrucción',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(new Set(TYPES.map(x=>x.id)).size,192);
});
test('I: inventario íntegro SHA-256 de 492 archivos y 216 hojas escaneadas',()=>{
 assert.equal(metadata.archivos,492);assert.equal(metadata.hojas_pdf,216);
 assert.equal(metadata.entradas_duplicadas_exactas,166);assert.equal(metadata.grupos_duplicados_exactos,105);
 assert.equal(metadata.errores_archivo.length,0);assert.equal(metadata.paginas_sin_texto,216);
 assert.equal(deep.lectura_pdf_texto+deep.pdf_sin_texto_muestras,226);
 assert.equal(deep.docs_legibles+deep.docs_no_legibles,111);
 for(const a of ['INVENTARIO_492_ENTRADAS_I.csv','AUDITORIA_216_HOJAS_I.csv','AUDITORIA_TECNICA_492_I.csv','TRAZABILIDAD_192_TIPOS_I.csv'])
  assert.ok(existsSync(new URL('../auditorias/datos/auditoria_I/'+a,import.meta.url)),a);
});
for(const block of blocks){
 test(`I: corrección de ancla PDF/impreso y alcance documental del bloque ${block}`,()=>{
  const x=CAPITULOS_H[block];
  assert.equal(x.muestra,`${2*x.pdf-2}–${2*x.pdf-1}`);
  assert.ok(sourceNoticeH(block).includes(`incremento I`));
  assert.ok(sourceNoticeH(block).includes('NO acredita la lectura científica'));
 });
 test(`I: seis variantes del banco del bloque ${block} se autocorrigen sin error`,()=>{
  let covered=0;
  for(const type of TYPES.filter(t=>t.block===block))for(const seed of [0,1,2,3,4,20261129]){
   const ex=newExercise(type.id,seed);
   assert.equal(ex.kind,type.id);assert.ok(ex.prompt?.trim(),`${type.id}/${seed} enunciado`);
   assert.ok(ex.steps?.length,`${type.id}/${seed} explicación`);
   assert.doesNotMatch(ex.prompt,/\b(?:NaN|undefined|Infinity)\b/,`${type.id}/${seed} texto indefinido`);
   assert.ok(ex.answerType==='text'||Number.isFinite(ex.answer),`${type.id}/${seed} respuesta numérica`);
   const check=checkAnswer(ex,String(ex.answer));
   assert.ok(check.valid&&check.correct,`${type.id}/${seed} autocorrección`);
   covered++;
  }
  assert.ok(covered>0);
 });
}
test('I: referencias de los 153 tipos de libro enlazan con hojas reales, 39 sin referencia inventada',()=>{
 const source=TYPES.filter(x=>x.sourcePage);
 assert.equal(source.length,153);assert.equal(TYPES.length-source.length,39);
 for(const t of source){
  const m=/Volumen (I|II) · p\. (\d+) \(PDF, hoja (\d+)\)/.exec(t.sourcePage);
  assert.ok(m,t.id+' formato'); const p=+m[2],sheet=+m[3];
  assert.ok(p===2*sheet-2||p===2*sheet-1,t.id+' desfase impreso');
  assert.ok(sheet<=(m[1]==='I'?92:124),t.id+' no existe hoja');
 }
});
test('I: autocorrección no acepta respuesta deliberadamente incoherente',()=>{
 for(const typ of TYPES){const ex=newExercise(typ.id,20261129);
  const invalid=ex.answerType==='text'?'INEXISTENTE':String(ex.answer+10000000);
  assert.equal(checkAnswer(ex,invalid).correct,false,typ.id);
 }
});
test('I: impresión escapa contenido y rechaza resultados físicamente inválidos',()=>{
 const t={name:'Inyección <img src=x onerror=alert(1)>',subtitle:'Modelo educativo'};
 const b={id:3,title:'Corriente continua',source:'Volumen I'};
 const r={value:3,unit:'A',formula:'I=U/R',steps:['24/8=3'],warning:''};
 const html=buildPrintSheet(t,{U:24,R:8},r,b);
 assert.doesNotMatch(html,/<img/i);assert.match(html,/&lt;img/);
 assert.throws(()=>buildPrintSheet(t,{}, {...r,validity:'invalid'},b),/fuera del dominio/);
});
test('I: exportar/importar local con versiones y recuperación de historial',()=>{
 const orig=globalThis.localStorage; const values=new Map();
 globalThis.localStorage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)};
 try{
  const history=[{tool:'bases',form:{n:'1010',base:'2'},value:'10',time:'2026-11-29T00:00:00Z'}];
  data.setFavorites(['bases']);data.setHistory(history);data.setRecent(['bases']);data.setSettings({digits:5});
  const backup=data.export(); assert.equal(backup.version,1);
  data.setFavorites([]);data.setHistory([]);data.setRecent([]);data.setSettings({digits:3});
  assert.equal(data.import(backup),true);
  assert.deepEqual(data.history(),history);assert.deepEqual(data.favorites(),['bases']);
  assert.equal(data.settings().digits,5);
 }finally{globalThis.localStorage=orig;}
});
test('I: impresión elimina notificaciones y evita partir tablas en PDF',()=>{
 const css=readFileSync(new URL('../css/styles.css',import.meta.url),'utf8');
 assert.match(css,/@page\s*\{\s*size:\s*A4/);
 assert.match(css,/\.toast\s*\{\s*display:\s*none\s*!important/);
 assert.match(css,/#print-sheet table\s*\{\s*break-inside:\s*avoid/);
});
