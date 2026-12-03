import test from 'node:test';
import assert from 'node:assert/strict';
import {deflateRawSync} from 'node:zlib';
import {inspectZip,readArchiveEntry,guessBlock,guessBlocks} from '../js/archive-local.js';
const u32=(view,offset,v)=>view.setUint32(offset,v>>>0,true);
const u16=(view,offset,v)=>view.setUint16(offset,v,true);
function crc32(bytes){let crc=0xffffffff;for(const b of bytes){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^(crc&1?0xedb88320:0);}return (crc^0xffffffff)>>>0;}
function testArchive(rows){
 const local=[],central=[];let offset=0;
 for(const {name,text,method=8} of rows){
  const filename=Buffer.from(name,'utf8'),payload=Buffer.from(text,'utf8'),compressed=method===8?deflateRawSync(payload):payload,crc=crc32(payload);
  const localHeader=new Uint8Array(30),lv=new DataView(localHeader.buffer);
  u32(lv,0,0x04034b50);u16(lv,4,20);u16(lv,6,0x800);u16(lv,8,method);u32(lv,14,crc);u32(lv,18,compressed.length);u32(lv,22,payload.length);u16(lv,26,filename.length);
  const localPart=Buffer.concat([localHeader,filename,compressed]);local.push(localPart);
  const c=new Uint8Array(46),v=new DataView(c.buffer);u32(v,0,0x02014b50);u16(v,4,20);u16(v,6,20);u16(v,8,0x800);u16(v,10,method);u32(v,16,crc);u32(v,20,compressed.length);u32(v,24,payload.length);u16(v,28,filename.length);u32(v,42,offset);
  central.push(Buffer.concat([c,filename]));offset+=localPart.length;
 }
 const directory=Buffer.concat(central),end=new Uint8Array(22),v=new DataView(end.buffer);
 u32(v,0,0x06054b50);u16(v,8,rows.length);u16(v,10,rows.length);u32(v,12,directory.length);u32(v,16,offset);
 return new Blob([...local,directory,end],{type:'application/zip'});
}
test('Directorio ZIP completo: caracteres Unicode y formatos distintos',async()=>{
 const source=testArchive([{name:'++EJERCICIOS/Bloque 4/Motor térmico.pdf',text:'F = m·a'},
  {name:'++EJERCICIOS/Exámenes/Prueba.txt',text:'Soluciones'}, {name:'++EJERCICIOS/Anexo/Documento.doc',text:'Contenido Word',method:0}]);
 const files=await inspectZip(source);assert.equal(files.length,3);
 assert.deepEqual(files.map(x=>x.kind),['PDF','Otros','Word (.doc)']);
 assert.equal(files[0].group,'Bloque 4');
 for(const [i,expected] of ['F = m·a','Soluciones','Contenido Word'].entries()){
  const blob=await readArchiveEntry(source,files[i]);assert.equal(await blob.text(),expected);
 }
});
test('No admitir archivo binario, ZIP manipulado o rutas de escape',async()=>{
 await assert.rejects(inspectZip(new Blob(['no-es-zip'])),/ZIP/);
 await assert.rejects(inspectZip(testArchive([{name:'../secret.pdf',text:'inseguro'}])),/Ruta insegura/);
 const source=testArchive([{name:'carpeta/ok.txt',text:'original'}]),index=await inspectZip(source);
 await assert.rejects(readArchiveEntry(source,{...index[0],crc:0}),/CRC32/);
});
test('ZIP vacío es legible como índice sin archivos',async()=>assert.deepEqual(await inspectZip(testArchive([])),[]));

test('Referencias de los dos libros escaneados vinculadas a los 13 bloques',()=>{
 assert.deepEqual(guessBlocks('++EJERCICIOS/Libro Ejercicios repaso volumen1.pdf'),[1,2,3,4,5,6]);
 assert.deepEqual(guessBlocks('++EJERCICIOS/Libro Ejercicios repaso volumen2.pdf'),[7,8,9,10,11,12,13]);
 assert.equal(guessBlock('problemas de motores de corriente continua.PDF'),4);
 assert.equal(guessBlock('problemas de maquinas termicas.pdf'),12);
});
