import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {findExerciseTypes,resolveExerciseLink} from '../js/exercise-search-u.js';
import {TYPES} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {DEFAULTS} from '../js/calculators.js';
import {data,inspectBackup} from '../js/storage.js';
const file=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const valid={version:1,favoritos:['ohm','poleas'],historial:[{tool:'ohm',form:{U:'12',I:'2'},value:'6',unit:'Ω',time:'2026-11-30T12:00:00Z'}],recientes:['ohm'],ajustes:{digits:4}};
const clone=x=>JSON.parse(JSON.stringify(x));
const mock=()=>{const m=new Map();let failKey=null;globalThis.localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>{if(k===failKey)throw Error('Cuota');m.set(k,v)},removeItem:k=>m.delete(k)};return {m,setFail:k=>failKey=k};};
for(const q of ['resiliencia','prony','poleas','neumatica','motor','digital','control','corriente alterna']){
 test(`U buscador de ejercicios: ${q}`,()=>{const results=findExerciseTypes(q,TYPES,BLOCKS);assert.ok(results.length>0,`Sin resultados para ${q}`);assert.ok(results.length<=36);assert.ok(results.every(t=>TYPES.some(x=>x.id===t.id)));});
}
test('U buscador reconoce tildes y combina términos',()=>{const a=findExerciseTypes('Neumática',TYPES,BLOCKS).map(t=>t.id),b=findExerciseTypes('neumatica',TYPES,BLOCKS).map(t=>t.id);assert.deepEqual(a,b);const c=findExerciseTypes('prony potencia',TYPES,BLOCKS);assert.ok(c.some(t=>t.id.includes('prony')));});
test('U buscador vacío no lista 192 ejercicios ni duplica tipos',()=>{assert.equal(findExerciseTypes('',TYPES,BLOCKS).length,0);const a=findExerciseTypes('motor',TYPES,BLOCKS);assert.equal(new Set(a.map(t=>t.id)).size,a.length);});
test('U límite y ranking estable',()=>{const a=findExerciseTypes('motor',TYPES,BLOCKS,8);assert.ok(a.length<=8);assert.deepEqual(a,findExerciseTypes('motor',TYPES,BLOCKS,8));});
for(const t of TYPES){
 // Revisión de cada ruta directa desde el buscador (1 prueba por bloque, con múltiples tipos internamente).
 if(t!==TYPES.find(x=>x.block===t.block))continue;
 test(`U acceso directo al bloque ${t.block}`,()=>{const group=TYPES.filter(x=>x.block===t.block);for(const x of group){const resolved=resolveExerciseLink(`ejercicios/${x.block}/${x.id}`,TYPES);assert.equal(resolved?.type?.id,x.id);assert.equal(resolved?.block,x.block);}});
}
test('U enlace inválido jamás abre un ejercicio ajeno',()=>{assert.equal(resolveExerciseLink('ejercicios/9/libro-f-b13-rc-desfase',TYPES),null);assert.equal(resolveExerciseLink('ejercicios/99/libro-e-b9-area',TYPES),null);assert.equal(resolveExerciseLink('ejercicios/9/<script>',TYPES),null);assert.equal(resolveExerciseLink('ejercicios/9',TYPES),null);});
test('U copia de seguridad compatible con esquema v1 y datos locales existentes',()=>{const store=mock();assert.deepEqual(inspectBackup(valid),{favoritos:2,historial:1,recientes:1});assert.equal(data.import(clone(valid)),true);assert.deepEqual(data.export().favoritos,valid.favoritos);assert.deepEqual(data.export().historial[0],valid.historial[0]);assert.equal(data.settings().digits,4);assert.ok(store.m.has('techcalc.v101.history'));});
test('U copia con formulario real de todas las herramientas',()=>{const backup=clone(valid);backup.historial=Object.entries(DEFAULTS).slice(0,100).map(([tool,form])=>({tool,form,time:'2026-11-30',unit:'',value:'0'}));assert.ok(inspectBackup(backup));});
const invalid=[null,[],{}, {...valid,version:2},{...valid,favoritos:['<'.repeat(101)]},{...valid,historial:[{tool:'ohm',form:null}]},{...valid,historial:[{tool:'ohm',form:{R:[]}}]},{...valid,historial:[{tool:'ohm',form:{R:{nested:10}}}]},{...valid,historial:[{tool:'ohm',form:{R:Infinity}}]},{...valid,historial:[{tool:'ohm',form:{'a!':20}}]},{...valid,historial:[{tool:'ohm',form:{R:'x'.repeat(50001)}}]},{...valid,ajustes:[]}];
for(let i=0;i<invalid.length;i++)test(`U copia malformada ${i+1} se rechaza sin modificar datos`,()=>{mock();data.import(clone(valid));const before=JSON.stringify(data.export().historial);assert.throws(()=>inspectBackup(invalid[i]));assert.equal(JSON.stringify(data.export().historial),before);});
test('U rollback devuelve las cadenas originales tras fallo a mitad de importación',()=>{const env=mock();data.import(clone(valid));const old=Object.fromEntries(env.m);env.setFail('techcalc.v101.recent');const incoming=clone(valid);incoming.favoritos=['otro'];assert.throws(()=>data.import(incoming),/No se pudo restaurar/);assert.deepEqual(Object.fromEntries(env.m),old);});
test('U importación fallida no altera los datos si se rechaza antes del guardado',()=>{mock();data.import(clone(valid));const before=data.export();assert.throws(()=>data.import({...valid,historial:[{tool:'ohm',form:{constructor:'x'}}]}));assert.deepEqual(data.export().historial,before.historial);});
test('U tolera almacenamiento manipulado sin caerse',()=>{const {m}=mock();m.set('techcalc.v101.favorites','{"x":9}');m.set('techcalc.v101.history','{"y":99}');m.set('techcalc.v101.recent','["ohm",null]');m.set('techcalc.v101.settings','{"digits":55}');assert.deepEqual(data.favorites(),[]);assert.deepEqual(data.history(),[]);assert.deepEqual(data.recent(),['ohm']);assert.equal(data.settings().digits,3);});
test('U interfaz integra búsqueda, enlace profundo, selector y restauración previa',()=>{const app=file('js/app.js');assert.match(app,/findExerciseTypes\(state\.search,TYPES,BLOCKS\)/);assert.match(app,/href="#ejercicios\/\$\{t\.block\}\/\$\{t\.id\}"/);assert.match(app,/resolveExerciseLink\(route\(\),TYPES\)/);assert.match(app,/data\.inspectBackup\(backup\)/);assert.match(app,/addEventListener\('storage'/);assert.match(app,/e\.value=''/);});
test('U precarga de módulos integrada en PWA sin modificar clave local ni catálogo',()=>{const sw=file('sw.js');const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);assert.ok(assets.includes('./js/exercise-search-u.js'));assert.equal(new Set(assets).size,assets.length);for(const x of assets){if(x==='./')continue;assert.ok(existsSync(new URL('../'+x.slice(2),import.meta.url)),x)}assert.match(file('js/storage.js'),/const PREFIX = 'techcalc\.v101\.'/);assert.equal(TOOLS.length,60);assert.equal(BLOCKS.length,13);assert.equal(TYPES.length,192);});

test('U no acepta copias que perderían más de 100 cálculos silenciosamente',()=>{mock();const big=clone(valid);big.historial=Array.from({length:101},(_,i)=>({...valid.historial[0],value:String(i)}));assert.throws(()=>data.import(big),/máximo 100 cálculos/);assert.deepEqual(data.history(),[]);});
