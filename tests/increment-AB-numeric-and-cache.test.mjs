import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
import {num,toBase,fromBase,solvePulleys,solveTorque,solveEfficiency,solveGears} from '../js/math.js';
for(const input of [null,undefined,'','  ','\n',true,false,{},[],'Infinity','NaN','0x12','0b10','12+3','1,2.3','1,000.50','1e999']){
 test('AB rechaza campo inexistente o sintaxis numérica inválida '+JSON.stringify(input),()=>assert.throws(()=>num(input),/número válido|número, no/));
}
for(const [s,n] of [['0',0],['-0',-0],['1,25',1.25],['1.25',1.25],['.5',.5],[',5',.5],['-1,2e-6',-1.2e-6],['+3e2',300],['1.',1]]){
 test('AB conserva números válidos '+s,()=>assert.ok(Object.is(num(s),n)||num(s)===n));
}
test('AB operandos ausentes no se transforman en 0 silencioso',()=>{
 assert.throws(()=>solveEfficiency({input:'',output:'200',efficiency:'.8'},'efficiency'),/número válido/);
 assert.throws(()=>solvePulleys({n1:'',n1Unit:'rpm',n2:'',n2Unit:'rpm',D1:'100',D1Unit:'mm',D2:'200',D2Unit:'mm'},'n2'));
 assert.throws(()=>solveGears({n1:'',n1Unit:'rpm',D1:'20',D2:'40'},'n2'));
 assert.throws(()=>solveTorque({P:'',PUnit:'W',M:'',MUnit:'N·m',n:'1400',nUnit:'rpm'},'P'),/número válido|mayor/);
});
test('AB claves heredadas y prototipos no se admiten como unidades',()=>{
 assert.throws(()=>toBase('1','__proto__','toString'),/Unidad no válida/);
 assert.throws(()=>fromBase(1,'speed','toString'),/Unidad no válida/);
 assert.throws(()=>toBase('2','speed','constructor'),/Unidad no válida/);
 assert.equal(toBase('2','diameter','cm'),.02);
 assert.equal(fromBase(.02,'diameter','cm'),2);
});
test('AB servicio PWA precarga 13/60/192 sin borrar cachés con prefijo ajeno',async()=>{
 const script=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 const assets=JSON.parse(script.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 for(const a of assets)if(a!=='./')assert.ok(existsSync(new URL('../'+a.slice(2),import.meta.url)),a);
 const cacheNames=['techcalc-v115aa-20261130','techcalc-v115p-20261130','techcalc-debug-personal','otro-sitio'];
 const names=new Set(cacheNames);const handlers={};
 const caches={async open(name){names.add(name);return {async addAll(){}};},async keys(){return Array.from(names)},async delete(n){names.delete(n);return true}};
 const self={addEventListener(n,f){handlers[n]=f},skipWaiting(){},clients:{claim(){}}};
 vm.runInNewContext(script,{self,caches,URL,location:{origin:'https://ejemplo.test'}});
 const run=async name=>{let promise;handlers[name]({waitUntil:p=>{promise=p}});await promise;};
 await run('install');await run('activate');
 assert.ok(names.has(script.match(/const VERSION='([^']+)'/)[1]));
 assert.ok(!names.has('techcalc-v115aa-20261130'));
 assert.ok(!names.has('techcalc-v115p-20261130'));
 assert.ok(names.has('techcalc-debug-personal'));
 assert.ok(names.has('otro-sitio'));
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/techcalc\.v101\./);
});
