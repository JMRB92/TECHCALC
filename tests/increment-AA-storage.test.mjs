import test from 'node:test';
import assert from 'node:assert/strict';
import {data,inspectBackup} from '../js/storage.js';
const P='techcalc.v101.';
const create=()=>{
 const store=new Map();let failing=null;
 globalThis.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>{if(k===failing)throw Error('quota');store.set(k,String(v));},removeItem:k=>store.delete(k)};
 return {store,fail:key=>failing=key};
};
const legacy=()=>({version:1,favoritos:['ohm3'],historial:[{tool:'ohm3',form:{U:'12',I:'3'},value:'4'}],recientes:[],ajustes:{digits:3}});
test('AA exporta el tema actual en copia local v1 sin alterar historial',()=>{
 const {store}=create();data.setTheme('oscuro');data.setHistory(legacy().historial);
 const backup=data.export();assert.equal(backup.tema,'oscuro');assert.equal(backup.version,1);
 assert.equal(backup.historial.length,1);assert.deepEqual(inspectBackup(backup),{favoritos:0,historial:1,recientes:0});
 assert.equal(store.get(P+'theme'),JSON.stringify('oscuro'));
});
test('AA restaura tema, dígitos, historial y favoritos juntos',()=>{
 create();data.setTheme('claro');const backup={...legacy(),tema:'oscuro'};
 assert.equal(data.import(backup),true);assert.equal(data.theme(),'oscuro');
 assert.equal(data.settings().digits,3);assert.equal(data.history().length,1);assert.deepEqual(data.favorites(),['ohm3']);
});
test('AA importa copia antigua sin tema y conserva preferencia actual',()=>{
 const {store}=create();data.setTheme('oscuro');
 assert.ok(data.import(legacy()));assert.equal(data.theme(),'oscuro');
 assert.equal(store.get(P+'theme'),JSON.stringify('oscuro'));
});
for(const bad of ['violeta','OSCuro',null,7,{},[]])test('AA rechaza tema inválido sin sobrescribir datos: '+String(bad),()=>{
 const {store}=create();data.setTheme('claro');const old=store.get(P+'theme');
 assert.throws(()=>data.import({...legacy(),tema:bad}),/Tema de copia incorrecto/);
 assert.equal(store.get(P+'theme'),old);assert.equal(store.has(P+'history'),false);
});
test('AA escritura de tema fallida revierte TODAS las secciones anteriores',()=>{
 const {store,fail}=create();data.setTheme('claro');data.setHistory(legacy().historial);
 const original=Object.fromEntries(store);fail(P+'theme');
 assert.throws(()=>data.import({...legacy(),tema:'oscuro'}),/No se pudo restaurar/);
 assert.deepEqual(Object.fromEntries(store),original);
});
test('AA PWA versión AA y claves originales: 60 herramientas, 192 tipos',async()=>{
 const {BLOCKS,TOOLS}=await import('../js/catalog.js');const {TYPES}=await import('../js/exercises.js');
 const sw=(await import('node:fs')).readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115z-20261130/); // evidencia histórica de Z conservada
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115be-20261208'/); // AB parte de AA
 assert.match(sw,/const VERSION='techcalc-v115be-20261208'/);
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.match((await import('node:fs')).readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/techcalc\.v101\./);
});
