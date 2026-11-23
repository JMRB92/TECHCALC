"""Validación funcional y visual de TECHCALC en Chromium: módulos cargados en memoria."""
from pathlib import Path
import subprocess
import re,base64,json
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parents[1]
html=(P/'index.html').read_text()
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(P/"css/styles.css").read_text()}</style>')
imports={}
for file in (P/'js').glob('*.js'):
 txt=file.read_text();txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:"from 'mod:"+m.group(2)+"'",txt)
 imports['mod:'+file.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='<script>const _cache=new Map();Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>_cache.get(k)??null,setItem:(k,v)=>_cache.set(k,String(v)),removeItem:k=>_cache.delete(k)}});window.print=()=>{window.__printed=true};</script>'
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
ids=json.loads(subprocess.check_output(['node','--input-type=module','-e','import {TOOLS} from "./js/catalog.js";console.log(JSON.stringify(TOOLS.map(x=>[x.id,x.name,x.block])))'],cwd=P,text=True))
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [1440,390]:
  page=browser.new_page(viewport={'width':width,'height':860},is_mobile=width<600,has_touch=width<600)
  errors=[];page.on('pageerror',lambda err:errors.append(str(err)))
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero-new')
  assert page.get_by_text('¿Qué necesitas resolver?').count()>0
  page.screenshot(path=str(P/'evidencias'/f'inicio_{width}.png'),full_page=True)
  page.evaluate('location.hash="#bloques"');page.wait_for_selector('.block-accordion')
  ns=page.locator('.block-accordion').evaluate_all('(nodes)=>nodes.map(x=>Number(x.dataset.block))')
  assert ns==list(range(1,14)),ns
  page.locator('.block-accordion[data-block="3"] summary').click()
  assert page.locator('.block-accordion[data-block="3"]').evaluate('(n)=>n.open')
  page.locator('.block-accordion[data-block="3"] .star-toggle').first.click()
  assert page.locator('.block-accordion[data-block="3"]').evaluate('(n)=>n.open'),'Favoritos cerró el bloque'
  page.screenshot(path=str(P/'evidencias'/f'bloques_{width}.png'),full_page=True)
  if width<600:
   assert page.locator('.bottom-nav a[href="#guardados"]').is_visible()
   page.locator('.bottom-nav a[href="#guardados"]').click()
   page.wait_for_selector('.quick-choice');assert 'Mis favoritos' in page.locator('.main').inner_text()
  page.evaluate('location.hash="#ejercicios/3"');page.wait_for_selector('#exercise-type')
  assert page.locator('#exercise-type optgroup').count()==1
  assert 'Bloque 3' in page.locator('#exercise-type optgroup').first.get_attribute('label')
  page.evaluate('location.hash="#herramienta/dureza9"');page.wait_for_selector('#new-mode')
  page.locator('#new-mode').select_option('vickers')
  page.locator('#new-d').fill('0.5');page.locator('#new-F').fill('294.3')
  page.locator('#calculator-form button[type="submit"]').click()
  page.wait_for_selector('#result-panel .result-box');assert 'HV' in page.locator('#result-panel').inner_text()
  page.evaluate('location.hash="#herramienta/traccion9"');page.wait_for_selector('#new-F')
  page.locator('#new-F').fill('1000');page.locator('#new-L').fill('300');page.locator('#new-d').fill('45');page.locator('#new-E').fill('207');page.locator('#new-limit').fill('250')
  page.locator('#calculator-form button[type="submit"]').click()
  page.wait_for_selector('.result-invalid');assert page.locator('[data-action="save-result"]').count()==0
  page.evaluate('location.hash="#herramienta/ohm3"');page.wait_for_selector('#calculator-form')
  page.locator('#calculator-form button[type="submit"]').click();page.wait_for_selector('#result-panel .result-box')
  page.locator('button[data-action="print-result"]').click()
  assert page.evaluate('window.__printed')
  assert 'Tensión' in page.locator('#print-sheet').inner_text()
  page.screenshot(path=str(P/'evidencias'/f'calculadora_{width}.png'),full_page=True)
  page.evaluate('location.hash="#buscar"');page.wait_for_selector('#results-q')
  page.locator('#results-q').fill('Routh');page.locator('#search-results button[type="submit"],#search-results button:not([data-action])').first.click()
  assert page.locator('#results-q').input_value()=='Routh'
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'Desbordamiento global {width}px'
  # Cobertura de las 60 pantallas calculables y 13 temarios con navegador real en memoria.
  for block in range(1,14):
   page.evaluate(f'location.hash="#bloque/{block}/teoria"')
   page.wait_for_selector('.theory-course',timeout=6000)
   assert page.locator('.theory-topic').count()>=4,block
   assert page.locator('.theory-example').count()==1,block
   assert page.locator('.glossary-item').count()>=4,block
  for tid,tname,block in ids:
   page.evaluate(f'location.hash="#herramienta/{tid}"')
   page.wait_for_function('title=>document.querySelector(".page-title")?.textContent===title',arg=tname,timeout=6000)
   page.locator('#calculator-form button[type="submit"]').click()
   page.wait_for_selector('#result-panel .result-box',timeout=6000)
   assert 'Procedimiento paso a paso' in page.locator('#result-panel').inner_text(),tid
  assert len(ids)==60
  assert not errors,errors
  print('OK anchura',width,'menús, favoritos, ejercicios, Vickers, tracción, exportación y búsqueda')
  page.close()
 browser.close()
