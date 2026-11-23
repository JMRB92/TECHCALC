import test from 'node:test';
import assert from 'node:assert/strict';
import {data} from '../js/storage.js';
const makeStore=()=>{const values=new Map();return {values,getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};};
test('No declarar éxito de guardado cuando el navegador lo bloquea',()=>{
 const previous=globalThis.localStorage;
 try{globalThis.localStorage={getItem:()=>null,setItem:()=>{throw Error('Cuota agotada');}};
 assert.equal(data.setHistory([{tool:'ohm3',value:'1'}]),false);assert.equal(data.setFavorites(['ohm3']),false);
 }finally{globalThis.localStorage=previous;}
});
test('La importación rechaza una copia estructuralmente inválida',()=>{
 const previous=globalThis.localStorage;
 try{globalThis.localStorage=makeStore();assert.throws(()=>data.import({version:1,favoritos:'mal',historial:[],recientes:[]}),/Formato/);}
 finally{globalThis.localStorage=previous;}
});
test('La importación de copia válida conserva estructura y datos',()=>{
 const previous=globalThis.localStorage;
 try{globalThis.localStorage=makeStore();data.import({version:1,favoritos:['ohm3'],historial:[{tool:'ohm3',form:{U:'12'},value:'3'}],recientes:['ohm3'],ajustes:{digits:4}});
 assert.deepEqual(data.favorites(),['ohm3']);assert.equal(data.settings().digits,4);
 }finally{globalThis.localStorage=previous;}
});
