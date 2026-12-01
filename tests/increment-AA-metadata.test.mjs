import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../auditorias/datos/auditoria_AA/',import.meta.url);
const text=name=>readFileSync(new URL(name,root),'utf8').replace(/^\uFEFF/,'');
test('AA todas las 153 referencias tienen hoja PDF y página impresa compatibles',()=>{
 const lines=text('LOCALIZACION_153_REFERENCIAS_AA.csv').trim().split(/\r?\n/);
 assert.equal(lines.length,154);
 const ids=new Set();
 for(const line of lines.slice(1)){
  const [id,block,volume,page,leaf,problem,scope,literal,rights]=line.split(',');
  assert.ok(id.startsWith('libro-'));assert.ok(!ids.has(id));ids.add(id);
  assert.ok(Number(block)>=1&&Number(block)<=13);
  assert.ok(['I','II'].includes(volume));
  assert.ok(+leaf>=1&&+leaf<=(volume==='I'?92:124));
  assert.ok([2*(+leaf)-2,2*(+leaf)-1].includes(+page));
  assert.equal(scope,'PAGINACION_PAREADA_CON_HOJA');
  assert.equal(literal,'NO_CERTIFICADO');
  assert.equal(rights,'NO_ACREDITADA');
 }
});
test('AA 68 ejemplos didácticos declaran autoría original y cero citas literales inventadas',()=>{
 const lines=text('PROCEDENCIA_68_EJEMPLOS_AA.csv').trim().split(/\r?\n/);
 assert.equal(lines.length,69);
 for(const line of lines.slice(1)){
  assert.match(line,/TEXTO_PROPIO_DE_TECHCALC/);
  assert.match(line,/NO_ACREDITADO/);
  assert.match(line,/NO_APLICABLE_COMO_TRANSCRIPCION/);
 }
});
test('AA 14 oráculos físicos independientes están declarados sin suplantar resultados redondeados',()=>{
 const record=JSON.parse(text('ORACULOS_FISICOS_14_AA.json'));
 assert.equal(Object.keys(record.oraculos).length,14);
 assert.match(record.advertencia,/NO sustituyen/);
 for(const n of Object.values(record.oraculos))assert.ok(Number.isFinite(n));
});
