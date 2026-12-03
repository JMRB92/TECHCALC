import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const dir=new URL('../auditorias/datos/auditoria_Q/',import.meta.url);
const get=n=>readFileSync(new URL(n,dir),'utf-8').replace(/^\ufeff/,'').trim().split(/\r?\n/);
test('Q mapa técnico 216 hojas, 13 con cotejo puntual Q, 0 certificadas íntegramente',()=>{
 const rows=get('MAPA_216_HOJAS_Q.csv');assert.equal(rows.length,217);
 assert.equal(rows.filter(x=>x.includes('RELACIONES NUMÉRICAS PARCIALES')).length,13);
 assert.equal(rows.filter(x=>x.includes('SOLO PRESENCIA Y DATOS TÉCNICOS')).length,203);
 assert.equal(rows.filter(x=>x.endsWith(',NO')).length,216);
});
test('Q inventario 492 SHA coincidentes, 0 permisos presumidos y 0 originales incorporados',()=>{
 const rows=get('HISTORICO_492_SHA_Y_DERECHOS_Q.csv');assert.equal(rows.length,493);
 assert.equal(rows.filter(x=>x.includes(',COINCIDE,')).length,492);
 assert.equal(rows.filter(x=>x.includes('NO ACREDITADO')).length,492);
 assert.equal(rows.filter(x=>x.endsWith(',NO')).length,492);
});
test('Q bib 68 ejemplos temáticos sin atribuirles cita literal ni ISBN no demostrado',()=>{
 const bib=get('BIBLIOGRAFIA_68_ESTADO_Q.csv');assert.equal(bib.length,69);
 assert.equal(bib.filter(x=>x.endsWith(',NO')).length,68);
 const summary=JSON.parse(readFileSync(new URL('RESUMEN_AUDITORIA_Q.json',dir),'utf8'));
 assert.equal(summary.direct_pdf_sheets_for_q_checks,13);
 assert.equal(summary.original_492_files_sha_verified,492);
 assert.equal(summary.full_bibliography_verified_new,0);
});
