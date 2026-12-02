import test from 'node:test';
import assert from 'node:assert/strict';
import {EJEMPLOS_COTEJADOS_H,sourceNoticeH} from '../js/theory-h-source-index.js';
// Volumen II, PDF hoja 108, páginas impresas 214–215, problema 9.
// Los valores se recalculan sin consultar respuestas de ejercicios existentes.
const epsilon=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+' frente a '+b);
const complex=(r,i=0)=>({r,i});
const add=(a,b)=>complex(a.r+b.r,a.i+b.i);
const multiply=(a,b)=>complex(a.r*b.r-a.i*b.i,a.r*b.i+a.i*b.r);
const conjugate=z=>complex(z.r,-z.i);
const magnitude=z=>Math.hypot(z.r,z.i);

test('B13 original p214: Kirchhoff en dos ramas y condensador serie',()=>{
 const ir=complex(10),zrl=complex(5,5*Math.sqrt(3));
 const uab=complex(100), irl=multiply(uab,complex(zrl.r/(zrl.r**2+zrl.i**2),-zrl.i/(zrl.r**2+zrl.i**2)));
 epsilon(irl.r,5);epsilon(irl.i,-5*Math.sqrt(3));
 const it=add(ir,irl);epsilon(it.r,15);epsilon(it.i,-5*Math.sqrt(3));epsilon(magnitude(it),10*Math.sqrt(3));
 const uc=multiply(it,complex(0,-10/Math.sqrt(3)));
 epsilon(uc.r,-50);epsilon(uc.i,-50*Math.sqrt(3));
 const generator=add(uab,uc);
 epsilon(generator.r,50);epsilon(generator.i,-50*Math.sqrt(3));epsilon(magnitude(generator),100);
 const s=multiply(generator,conjugate(it));
 epsilon(s.r,1500);epsilon(s.i,-500*Math.sqrt(3));epsilon(magnitude(s),1000*Math.sqrt(3));
});

test('B13 original p214: la teoría deja visible la fuente y el signo de Q',()=>{
 const items=EJEMPLOS_COTEJADOS_H[13]??[];
 assert.ok(items.some(x=>x.fuente.includes('214–215')&&x.resultado.includes('1500 W')));
 const html=sourceNoticeH(13);
 assert.ok(html.includes('−866,03 var')&&html.includes('capacitivo'));
 assert.equal((html.match(/p. 214–215/g)||[]).length,1);
});
