import test from 'node:test';import assert from 'node:assert/strict';
import {setDisplayDigits,displayNumber} from '../js/presentation.js';
test('Ajuste de decimales se aplica a valores normales',()=>{
 setDisplayDigits(2);assert.equal(displayNumber(1234.567,8),'1234,57');
 setDisplayDigits(0);assert.equal(displayNumber(1234.567,8),'1235');
});
test('Valores intermedios pequeños no desaparecen por redondeo',()=>{
 setDisplayDigits(2);assert.match(displayNumber(0.0000123,8),/10\^/);
});
