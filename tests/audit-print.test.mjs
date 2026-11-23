import test from 'node:test';
import assert from 'node:assert/strict';
import {buildPrintSheet} from '../js/print.js';
const t={name:'Ley de Ohm',subtitle:'Tensión, intensidad y resistencia'};
const b={id:3,title:'Corriente continua',source:'Volumen I'};
const r={value:'3',unit:'A',formula:'I=U/R',steps:['24/8=3'],warning:''};
test('Exportación usa etiquetas educativas y unidades',()=>{
 const html=buildPrintSheet(t,{unknown:'I',U:24,R:8},{...r},b,[{key:'unknown',label:'Incógnita'},{key:'U',label:'Tensión (V)'},{key:'R',label:'Resistencia (Ω)'}]);
 assert.match(html,/Tensión \(V\)/);assert.match(html,/Incógnita/);assert.doesNotMatch(html,/<th scope="row">unknown/);
});
test('Exportación rechaza valores fuera del modelo',()=>{
 assert.throws(()=>buildPrintSheet(t,{}, {...r,validity:'invalid'},b),/fuera del dominio/);
});
