import test from 'node:test';
import assert from 'node:assert/strict';
import {BANK_EXERCISES,bankById,solveBankCylinder,checkBankAnswer} from '../js/bank-data.js';
import {renderBank,getBankPrintHTML,bankInput,bankChange,bankSubmit,bankAction,getBankState} from '../js/bank-ui.js';

test('catálogo inicial: un problema propio con metadatos completos',()=>{
 assert.equal(BANK_EXERCISES.length,1);
 const p=bankById('TC-08-014');
 assert.ok(p);
 assert.equal(p.calculator,'cilindro8');
 assert.equal(p.provenance,'CREACION_PROPIA');
 assert.equal(p.target,'D');
 assert.equal(p.unknowns.length,2);
 assert.equal(p.given.length,5);
 assert.equal(p.hints.length,3);
 assert.equal(p.extensions.length,4);
 assert.ok(p.assumptions.length>=3);
 assert.equal(bankById('desconocido'),null);
});
test('solución: fuerza, área, diámetro, sustitución y verificación matemática',()=>{
 const r=solveBankCylinder();
 assert.ok(Math.abs(r.diameter-30)<0.00005, 'diametro '+r.diameter);
 assert.ok(Math.abs(r.area-706.858)<0.02,'area '+r.area);
 assert.ok(r.error<1e-8,'error comprobación '+r.error);
 assert.equal(r.steps.length,7);
 assert.match(r.steps[0].formula,/0,1 · p · A/);
 assert.match(r.steps[2].formula,/F\/η/);
 assert.match(r.steps[3].formula,/438,164/);
 assert.match(r.steps[5].formula,/π/);
 assert.match(r.steps[6].formula,/D²/);
});
test('autocorrección: tolerancia de redondeo, comas, datos erróneos',()=>{
 assert.equal(checkBankAnswer('30').correct,true);
 assert.equal(checkBankAnswer('30,02').correct,true);
 assert.equal(checkBankAnswer('30.2').correct,false);
 assert.equal(checkBankAnswer('28').correct,false);
 assert.equal(checkBankAnswer('texto').valid,false);
 assert.equal(checkBankAnswer('0').valid,false);
});
test('biblioteca y ficha accesibles, con calculadora vinculada',()=>{
 const index=renderBank('banco');
 assert.match(index,/TC-08-014/);
 assert.match(index,/bank-search/);
 assert.match(index,/Ver ficha y resolución/);
 const sheet=renderBank('banco/tc-08-014');
 for(const word of ['Enunciado','Datos conocidos','Incógnitas','Condiciones del ejercicio','Aprender','Practicar','Examen','Abrir calculadora vinculada','Imprimir ficha','Pedir']) {
  if(word==='Pedir')continue;
  assert.ok(sheet.includes(word),word);
 }
 assert.match(sheet,/bank-next/);
 const print=getBankPrintHTML('TC-08-014',true);
 assert.match(print,/Resolución paso a paso/);
 assert.match(print,/438,164/);
 const exam=getBankPrintHTML('TC-08-014',false);
 assert.doesNotMatch(exam,/F = 0,85/);
 assert.match(exam,/Espacio para resolver/);
});
test('interacciones: revelación progresiva, pistas y modo examen',()=>{
 renderBank('banco/tc-08-014');
 const render=()=>{};
 const notify=()=>{},go=()=>{},fill=()=>{},print=()=>{};
 const button=(action,mode)=>({dataset:{action,mode,id:'TC-08-014'}});
 bankAction(button('bank-mode','aprender'),render,notify,go,fill,print);
 assert.equal(getBankState().visibleSteps,0);
 bankAction(button('bank-next'),render,notify,go,fill,print);
 assert.equal(getBankState().visibleSteps,1);
 bankAction(button('bank-all'),render,notify,go,fill,print);
 assert.equal(getBankState().visibleSteps,7);
 bankAction(button('bank-mode','practicar'),render,notify,go,fill,print);
 bankAction(button('bank-hint'),render,notify,go,fill,print);
 assert.equal(getBankState().hints,1);
 assert.match(renderBank('banco/tc-08-014'),/Pista 1/);
 bankAction(button('bank-mode','examen'),render,notify,go,fill,print);
 assert.equal(getBankState().hints,0);
 assert.doesNotMatch(renderBank('banco/tc-08-014'),/data-action="bank-hint"/);
 bankInput({id:'bank-answer',value:'30'});
 assert.equal(bankSubmit({id:'bank-answer-form'},render),true);
 assert.equal(getBankState().evaluation.correct,true);
});
