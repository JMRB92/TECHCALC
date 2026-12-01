import test from 'node:test';
import assert from 'node:assert/strict';
import {TOOLS,getBlock} from '../js/catalog.js';
import {DEFAULTS,calculate} from '../js/calculators.js';
import {DIGITAL_DEFAULTS} from '../js/digital2-ui.js';
import {buildPrintSheet} from '../js/print.js';
import {esc} from '../js/view.js';

// Integración completa calculadora → solución → hoja imprimible, no solo visita de la UI.
for(const tool of TOOLS)test(`X impresión del resultado de la calculadora ${tool.id}`,()=>{
 const form=structuredClone(DEFAULTS[tool.id]||DIGITAL_DEFAULTS[tool.id]||{});
 const result=calculate(tool.id,form,4);
 assert.ok(result && typeof result.value==='string');
 assert.ok(result.steps?.length>0,`${tool.id} sin desarrollo paso a paso`);
 assert.notEqual(result.validity,'invalid',`${tool.id} con datos iniciales fuera del modelo`);
 const html=buildPrintSheet(tool,form,result,getBlock(tool.block),[],new Date('2026-11-30T12:00:00Z'));
 assert.match(html,/Resolución explicada/);
 assert.match(html,/Datos conocidos/);
 assert.match(html,/Resultado obtenido/);
 assert.match(html,/Resolución paso a paso/);
 assert.ok(html.includes(esc(result.value)),`${tool.id} sin resultado en la ficha`);
 assert.ok(!html.includes('<script'),`${tool.id} incrusta scripts en la ficha`);
});
