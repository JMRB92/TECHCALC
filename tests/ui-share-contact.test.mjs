import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const view=readFileSync(new URL('../js/view.js',import.meta.url),'utf8');
const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
const css=readFileSync(new URL('../css/styles.css',import.meta.url),'utf8');
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
test('sidebar sin textos obsoletos y footer versión vigente',()=>{
 for(const term of ['Versión 1.15 · Ampliación didáctica progresiva','13 bloques · Herramientas validadas por etapas','Datos guardados en este dispositivo']){
  assert.ok(!view.includes(term),term);
 }
 assert.match(view,/TECHCALC 2\.0 · Herramienta educativa/);
});
test('compartir al lado del tema: botón accesible y acción real',()=>{
 assert.match(view,/<button class="iconbtn" data-action="share" aria-label="Compartir TECHCALC"[^>]*>\$\{icon\('share'\)\}<\/button><button class="iconbtn" data-action="theme"/);
 assert.match(app,/if\(action==='share'\)/);
 assert.match(app,/navigator\.share\(details\)/);
 assert.match(app,/navigator\.clipboard\.writeText\(url\)/);
 assert.match(app,/https:\/\/jmrb92\.github\.io\/TECHCALC\//);
 assert.match(css,/@media\(max-width:410px\)/);
});
test('contacto en ajustes y menú, dirección idéntica a la indicada',()=>{
 const mail='mailto:jmramirezb03@eduaarex.es?subject=Consulta%20sobre%20TECHCALC';
 assert.ok(view.includes(mail));
 assert.ok(app.includes(mail));
 assert.match(app, /Contactar con el desarrollador/);
 assert.match(app,/Enviar correo/);
});
test('caché renovada sin cambiar claves locales ni otros módulos',()=>{
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115be-20261208'/);
 assert.match(sw,/const VERSION='techcalc-v115bf-20261209'/);
 assert.match(sw,/\.\/js\/view\.js/);
 assert.match(sw,/\.\/js\/app\.js/);
});
