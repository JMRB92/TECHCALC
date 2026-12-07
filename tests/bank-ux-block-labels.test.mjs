import test from 'node:test';
import assert from 'node:assert/strict';
import {BLOCKS} from '../js/catalog.js';
import {blockName,blockLabel,blockInfo,getBankBlocks} from '../js/bank-labels.js';
import {CORPUS,renderCorpusDetail} from '../js/bank-corpus.js';
import {EXTRA_CASES,renderVerifiedExtra,renderDocumentGroup,DOCUMENT_GROUPS} from '../js/bank-originals.js';
import {renderBank,bankCards,bankAction,bankChange,bankInput,getBankState} from '../js/bank-ui.js';
test('los 13 bloques usan nombres académicos oficiales, no categorías inventadas',()=>{
 assert.equal(BLOCKS.length,13);
 assert.equal(getBankBlocks().length,13);
 for(const b of BLOCKS){
  assert.equal(blockName(b.id),b.title);
  assert.equal(blockInfo(b.id).id,b.id);
  assert.match(blockLabel(b.id),new RegExp('^Bloque '+String(b.id).padStart(2,'0')+' · '));
  assert.ok(blockLabel(b.id).includes(b.title));
 }
 assert.equal(blockName(1),'Electrónica digital básica');
 assert.equal(blockName(8),'Neumática e hidráulica');
 assert.equal(blockName(13),'Circuitos y motores de corriente alterna');
});
test('la biblioteca tiene temas con nombre y búsqueda por el nombre académico',()=>{
 const html=renderBank('banco');
 assert.match(html,/¿Qué quieres estudiar\?/);
 assert.match(html,/Electrónica digital básica/);
 assert.match(html,/Neumática e hidráulica/);
 assert.match(html,/Circuitos y motores de corriente alterna/);
 assert.equal((html.match(/data-action="bank-select-block"/g)||[]).length,13);
 assert.match(html,/433 modalidades\/fichas disponibles/);
 assert.match(html,/Limpiar filtros|Todos los temas/);
 assert.ok(bankInput({id:'bank-search',value:'neumatica'}));
 assert.match(bankCards(),/Neumática e hidráulica/);
});
test('filtrar por bloque desde una tarjeta, mostrar nombre y limpiar filtros',()=>{
 const noop=()=>{};
 assert.equal(bankAction({dataset:{action:'bank-select-block',block:'8'}},noop,noop,noop,noop,noop),true);
 assert.equal(getBankState().block,'8');
 const html=renderBank('banco');
 assert.match(html,/Neumática e hidráulica/);
 assert.doesNotMatch(html,/Bloque 1</);
 assert.equal(bankAction({dataset:{action:'bank-clear'}},noop,noop,noop,noop,noop),true);
 assert.equal(getBankState().block,'todos');
 assert.equal(getBankState().query,'');
 assert.equal(getBankState().origin,'todos');
 assert.equal(getBankState().filter,'todos');
 assert.match(bankCards(),/433 modalidades\/fichas disponibles/);
});
test('fichas de modalidades, problemas y casos muestran su bloque por nombre',()=>{
 const doc=CORPUS.find(x=>x.provenance==='REFERENCIA_DOCUMENTAL');
 const h=renderCorpusDetail(doc.id,{mode:'aprender',visibleSteps:0,hints:0,answer:'',evaluation:null});
 assert.ok(h.includes(blockLabel(doc.block)));
 const extra=EXTRA_CASES[0];
 const eh=renderVerifiedExtra(extra.id,{mode:'aprender',visibleSteps:0,hints:0,answer:'',evaluation:null});
 assert.ok(eh.includes(blockLabel(extra.block)));
 const group=DOCUMENT_GROUPS[0];
 const gh=renderDocumentGroup(group.id);
 assert.ok(gh.includes(blockLabel(group.block)));
 const pilot=renderBank('banco/tc-08-014');
 assert.ok(pilot.includes(blockLabel(8)));
});
