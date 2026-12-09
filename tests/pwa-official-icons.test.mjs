/* TECHCALC: contrato PWA de iconos OFICIALES incluidos por el propietario.
 * No basta un PNG del tamaño correcto: verificar también SHA-256 de los
 * bytes exactos del ZIP original TECHCALC/*.png.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const files=[
 ['icon-192.png',192,'eead46f836deb271a1a7b512d67a82b2008a8485ad3f2e5e2633844e651dc3d9'],
 ['icon-512.png',512,'edae9df97bb461fe965df386c38d32709944b8b73af4237a5877cb55a55f56fa'],
 ['icon-180.png',180,'cdb0b9acf331e1a3d312fe3dbc49d4eb3e6c85702a473c84e24a57fddbe65bfd'],
 ['icon-32.png',32,'f33657fa5c7fef089fc2309b5654688ca6a3b030f42969237e5330ad5895f24a']
];
test('los cuatro iconos oficiales coinciden BYTE A BYTE con los PNG del ZIP',()=>{
 for(const [name,size,expected] of files){
  const filename=new URL('../assets/'+name,import.meta.url);
  assert.ok(existsSync(filename),'Falta archivo oficial: '+name);
  const bytes=readFileSync(filename);
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a',name+' no es PNG');
  assert.equal(bytes.readUInt32BE(16),size,name+' ancho inválido');
  assert.equal(bytes.readUInt32BE(20),size,name+' alto inválido');
  assert.equal(createHash('sha256').update(bytes).digest('hex'),expected,name+' no coincide con el adjunto original');
 }
 assert.ok(!existsSync(new URL('../assets/icon.svg',import.meta.url)),'Eliminar solo icon.svg antiguo cuando estén los PNG oficiales');
});
test('Android: PWA se llama TECHCALC y declara iconos 192/512 tipo PNG',()=>{
 const m=JSON.parse(readFileSync(new URL('../manifest.webmanifest',import.meta.url),'utf8'));
 assert.equal(m.name,'TECHCALC');assert.equal(m.short_name,'TECHCALC');assert.equal(m.display,'standalone');
 assert.equal(m.scope,'./');assert.equal(m.start_url,'./index.html');
 assert.deepEqual(m.icons.map(i=>[i.src,i.sizes,i.type,i.purpose]),[
  ['./assets/icon-192.png','192x192','image/png','any'],
  ['./assets/icon-512.png','512x512','image/png','any']
 ]);
});
test('iOS: título y touch icon original de 180; favicon original de 32',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.match(html,/<meta name="apple-mobile-web-app-title" content="TECHCALC"/);
 assert.match(html,/<meta name="apple-mobile-web-app-capable" content="yes"/);
 assert.match(html,/<link rel="apple-touch-icon" sizes="180x180" href="\.\/assets\/icon-180\.png\?v=iconos-20261209"/);
 assert.match(html,/<link rel="icon" type="image\/png" sizes="32x32" href="\.\/assets\/icon-32\.png\?v=iconos-20261209"/);
 assert.doesNotMatch(html,/icon\.svg/);
});
test('PWA: precaché BG y purga de versiones TECHCALC de diciembre sin perder datos',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/PREVIOUS_VERSION='techcalc-v115bf-20261209'/);
 assert.match(sw,/VERSION='techcalc-v115bg-20261209'/);
 for(const [name] of files)assert.ok(sw.includes('"./assets/'+name+'"'),name+' no está en precaché');
 assert.match(sw,/const OUR_CACHE=\/\^techcalc-v115/);
 assert.doesNotMatch(sw,/"\.\/assets\/icon\.svg"/);
});
