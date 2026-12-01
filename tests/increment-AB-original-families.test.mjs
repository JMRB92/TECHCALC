import test from 'node:test';
import assert from 'node:assert/strict';
import {newExercise,checkAnswer,TYPES} from '../js/exercises.js';
import {renderRepositoryFIllustration} from '../js/exercise-visuals-f.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';

// Funciones de los cinco problemas del volumen II, pp. impresas 117–121
// (hojas 59–61). Los croquis son una lectura topológica propia, no copia gráfica.
const entries=[
 ['uni-luz',1,'117',59,'1,5 mm²'],['uni-fase',1,'117',59,'1,5 mm²'],
 ['bipolar-polos',2,'118',60,'L1/L2'],['bipolar-luz',2,'118',60,'L1/L2'],
 ['toma-independiente',3,'119',60,'2,5 mm²'],['toma-proteccion',3,'119',60,'toma de tierra'],
 ['dos-mandos',4,'120',61,'dos conmutadores'],['dos-estado',4,'120',61,'dos conmutadores'],
 ['tres-mandos',5,'121',61,'uno de cruce'],['tres-cruce',5,'121',61,'uno de cruce']
];
const adapted=new Set(['uni-luz','bipolar-luz','dos-estado']);
const ideal={
 'uni-fase':'FASE','bipolar-polos':2,'toma-independiente':'SI',
 'toma-proteccion':'TIERRA','dos-mandos':2,'tres-mandos':3,'tres-cruce':1
};
for(const [slug,problem,page,leaf,material] of entries){
 test(`AB bloque 10 cotejo de alcance problema ${problem} · ${slug}`,()=>{
  const ex=newExercise(`libro-f-b10-${slug}`,0);
  assert.match(ex.sourcePage,new RegExp(`p\\. ${page} \\(PDF, hoja ${leaf}\\)`));
  assert.match(ex.sourcePage,new RegExp(`problema ${problem}`));
  assert.match(ex.steps.join(' '),/Materiales descritos en el problema/);
  assert.ok(ex.steps.join(' ').includes(material),`${slug}: falta ${material}`);
  assert.match(ex.steps.join(' '),/no constituyen una guía normativa de montaje/);
  assert.equal(ex.sourceType,adapted.has(slug)?'ADAPTADO':'ORIGINAL_REFORMULADO');
  if(slug in ideal)assert.equal(ex.answer,ideal[slug]);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
  const svg=renderRepositoryFIllustration(ex.diagram);
  assert.match(svg,/role="img"/);
  assert.match(svg,/aria-label=/);
  assert.match(svg,/no es un plano eléctrico ejecutable/);
  assert.match(svg,/no revela la respuesta del ejercicio/);
  if(slug.startsWith('dos-')){assert.match(svg,/S1/);assert.match(svg,/S2/);assert.match(svg,/Dos viajeros/);}
  if(slug.startsWith('tres-')){assert.match(svg,/S1/);assert.match(svg,/S2/);assert.match(svg,/S3/);assert.match(svg,/de cruce/);}
  if(slug.startsWith('toma-')){assert.match(svg,/rama separada/);assert.match(svg,/N toma/);}
  if(slug.startsWith('bipolar-')){assert.match(svg,/L1/);assert.match(svg,/L2/);assert.match(svg,/vínculo mecánico/);}
 });
}
for(const [slug] of entries){
 test(`AB bloque 10 corrige y dibuja sin revelar soluciones a través de variantes · ${slug}`,()=>{
  for(const seed of [0,1,2,3,4,10,20,99]){
   const ex=newExercise(`libro-f-b10-${slug}`,seed);
   assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
   assert.equal(ex.diagram.key,slug);
   assert.ok(renderRepositoryFIllustration(ex.diagram).length>600);
   assert.match(ex.steps.join(' '),/Materiales descritos en el problema/);
  }
 });
}
test('AB catálogo y fuentes: los diez tipos existentes no crean otros nuevos',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(TYPES.filter(t=>t.id.startsWith('libro-f-b10-')).length,10);
});
