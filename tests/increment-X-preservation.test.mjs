import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {data} from '../js/storage.js';
import {TOOLS,BLOCKS} from '../js/catalog.js';
import {TYPES} from '../js/exercises.js';

const P='techcalc.v101.';
const file=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
function memory({failKey=null}={}){
 const store=new Map();
 globalThis.localStorage={getItem:k=>store.get(k)??null,setItem:(k,value)=>{if(k===failKey)throw Error('cuota');store.set(k,String(value));},removeItem:k=>store.delete(k)};
 return store;
}
const row=i=>({tool:'ohm3',form:{U:String(2*i+1),R:'2'},value:String(i),unit:'A',time:'2026-11-30T20:00:00Z'});

test('X: agregar cálculo sano mantiene íntegros todos los anteriores y su orden',()=>{
 const m=memory();assert.equal(data.setHistory([row(1),row(2)]),true);
 assert.deepEqual(data.appendHistory(row(3)),{ok:true});
 assert.deepEqual(data.history(),[row(3),row(1),row(2)]);
 assert.equal(JSON.parse(m.get(P+'history')).length,3);
});
test('X: máximo de 100 cálculos no causa eliminación silenciosa del más antiguo',()=>{
 const m=memory();const full=Array.from({length:100},(_,i)=>row(i));
 assert.equal(data.setHistory(full),true);const before=m.get(P+'history');
 const result=data.appendHistory(row(101));assert.equal(result.ok,false);assert.match(result.reason,/100 cálculos/);
 assert.equal(m.get(P+'history'),before);assert.equal(data.history().length,100);
});
test('X: setHistory rechaza 101 registros en vez de truncarlos',()=>{
 const m=memory();const records=Array.from({length:101},(_,i)=>row(i));
 assert.equal(data.setHistory(records),false);assert.equal(m.get(P+'history'),undefined);
});
for(const [label,payload] of [
 ['JSON roto','[{bad'],['objeto en vez de matriz','{}'],
 ['registro sin formulario','[{"tool":"ohm3"}]'],
 ['campo prohibido','[{"tool":"ohm3","form":{"__proto__":"x"}}]'],
 ['historial excedido',JSON.stringify(Array.from({length:101},(_,i)=>row(i)))],
 ['historial con número',JSON.stringify([row(1),30,row(2)])],
 ['formulario con arreglo',JSON.stringify([{tool:'ohm3',form:{U:[1,2]}}])]
])test(`X: ${label} no se sobreescribe tras guardar otro cálculo`,()=>{
 const m=memory();m.set(P+'history',payload);
 assert.equal(data.historyStatus().ok,false);const result=data.appendHistory(row(100));
 assert.equal(result.ok,false);assert.equal(m.get(P+'history'),payload);
 assert.throws(()=>data.export());
});
test('X: el historial recién instalado es válido y permite el primer guardado',()=>{
 const m=memory();assert.deepEqual(data.historyStatus(),{ok:true,count:0});
 assert.equal(data.appendHistory(row(0)).ok,true);assert.equal(data.historyStatus().count,1);
});
test('X: no se declara éxito si el almacenamiento ignora silenciosamente una escritura',()=>{
 const m=new Map();globalThis.localStorage={getItem:k=>m.get(k)??null,setItem(){/* navegador bloqueó persistencia */},removeItem(){}};
 assert.equal(data.setTheme('oscuro'),false);
 assert.equal(data.setHistory([row(1)]),false);
 assert.equal(data.toggleFavorite('ohm3'),false);
 assert.equal(data.appendHistory(row(4)).ok,false);
 assert.equal(m.size,0);
});
test('X: restauración detecta almacenamiento que no confirmó el valor y conserva la copia anterior',()=>{
 const m=memory();m.set(P+'history',JSON.stringify([row(1)]));
 const prior=m.get(P+'history');
 const beforeSet=globalThis.localStorage.setItem;
 globalThis.localStorage.setItem=(key,val)=>{if(key===P+'history'&&val!==prior)return;beforeSet(key,val);};
 assert.throws(()=>data.import({version:1,favoritos:[],historial:[row(4)],recientes:[],ajustes:{digits:3}}),/No se pudo restaurar/);
 assert.equal(m.get(P+'history'),prior);
});
test('X: datos inaccesibles no se sustituyen por un historial vacío',()=>{
 globalThis.localStorage={getItem(){throw Error('bloqueo');},setItem(){throw Error('bloqueo');}};
 assert.equal(data.historyStatus().ok,false);
 assert.equal(data.appendHistory(row(0)).ok,false);
});
test('X: no se confirma un guardado si excede la cuota del navegador',()=>{
 const m=memory({failKey:P+'history'});assert.equal(data.appendHistory(row(0)).ok,false);
 assert.equal(m.has(P+'history'),false);
});
test('X: el usuario puede vaciar un historial dañado solo mediante la acción explícita',()=>{
 const m=memory();m.set(P+'history','[{bad');assert.equal(data.appendHistory(row(10)).ok,false);
 assert.equal(data.setHistory([]),true);assert.equal(m.get(P+'history'),'[]');assert.equal(data.historyStatus().ok,true);
});
test('X: una importación voluntaria válida recupera un historial previamente ilegible',()=>{
 const m=memory();m.set(P+'history','[{bad');
 assert.equal(data.import({version:1,favoritos:[],historial:[row(4)],recientes:[],ajustes:{digits:3}}),true);
 assert.equal(data.historyStatus().ok,true);assert.deepEqual(data.history(),[row(4)]);
});
test('X: datos de favoritos corruptos no se pierden al pulsar una estrella',()=>{
 const m=memory();const corrupt='{"a":"b"}';m.set(P+'favorites',corrupt);
 assert.equal(data.toggleFavorite('ohm3'),false);assert.equal(m.get(P+'favorites'),corrupt);
});
test('X: favoritos válidos se agregan y eliminan sin perder otros',()=>{
 memory();assert.equal(data.setFavorites(['ohm3','bases']),true);
 assert.equal(data.toggleFavorite('bases'),true);assert.deepEqual(data.favorites(),['ohm3']);
 assert.equal(data.toggleFavorite('mallas'),true);assert.deepEqual(data.favorites(),['mallas','ohm3']);
});
test('X: no se truncan silenciosamente más de 100 favoritos',()=>{
 const m=memory();const full=Array.from({length:100},(_,i)=>'id-'+i);
 assert.equal(data.setFavorites(full),true);const old=m.get(P+'favorites');
 assert.equal(data.toggleFavorite('extra'),false);assert.equal(m.get(P+'favorites'),old);
 assert.equal(data.setFavorites([...full,'otro']),false);
});
test('X: una lista de recientes ilegible no se sobreescribe al visitar herramientas',()=>{
 const m=memory();m.set(P+'recent','["ohm3",null]');const old=m.get(P+'recent');
 assert.equal(data.addRecent('bases'),false);assert.equal(m.get(P+'recent'),old);
});
test('X: recientes válidos se deduplican y conservan solo los ocho más nuevos',()=>{
 memory();assert.equal(data.setRecent(['bases','ohm3']),true);assert.equal(data.addRecent('ohm3'),true);
 assert.deepEqual(data.recent(),['ohm3','bases']);
 for(let i=0;i<9;i++)assert.equal(data.addRecent('herramienta'+i),true);
 assert.equal(data.recent().length,8);assert.equal(data.recent()[0],'herramienta8');
});
test('X: compatibilidad sin modificar claves, datos ni cantidades del catálogo',()=>{
 assert.equal(TOOLS.length,60);assert.equal(BLOCKS.length,13);assert.equal(TYPES.length,192);
 assert.match(file('js/storage.js'),/const PREFIX = 'techcalc\.v101\.'/);
 const sw=file('sw.js');const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 assert.equal(assets.length,new Set(assets).size);
 for(const a of assets)if(a!=='./')assert.ok(existsSync(new URL('../'+a.slice(2),import.meta.url)),a);
});
test('X: historial y favoritos están conectados a los controles reales de la interfaz',()=>{
 const app=file('js/app.js');assert.match(app,/data\.appendHistory\(h\)/);
 assert.match(app,/data\.historyStatus\(\)/);assert.match(app,/history\.length&&integrity\.ok/);
 assert.match(app,/role="alert"/);
 assert.match(app,/data\.toggleFavorite\(id\)/);
 assert.match(app,/data\.addRecent\(id\)/);
});
