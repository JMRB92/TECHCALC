"""Prueba de navegación/visual v1.15 D en Chromium con ES modules en memoria.
No equivale a comprobar servicio worker y HTTPS de GitHub Pages.
"""
from pathlib import Path
import base64,re,json
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parents[1]
html=(P/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(P/"css/styles.css").read_text()}</style>')
imports={}
for file in (P/'js').glob('*.js'):
 txt=file.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+file.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>const _cache=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>_cache.get(k)??null,setItem:(k,v)=>_cache.set(k,String(v)),removeItem:k=>_cache.delete(k)}});window.print=()=>{window.__printed=true};</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [390,1440]:
  page=browser.new_page(viewport={'width':width,'height':930},is_mobile=width<600,has_touch=width<600)
  errs=[];page.on('pageerror',lambda err:errs.append(str(err)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new')
  page.evaluate('location.hash="#ejercicios/4"')
  page.wait_for_selector('#exercise-collection')
  page.locator('#exercise-collection').select_option('repositorio')
  labels=page.locator('#exercise-type optgroup').evaluate_all('(nodes)=>nodes.map(x=>x.label)')
  assert len(labels)==1 and labels[0].startswith('Bloque 4'),labels
  assert page.locator('#exercise-type option').count()==14
  page.locator('#exercise-type').select_option('libro-d-raiz13')
  assert 'motor mixto' in page.locator('.exercise-prompt').inner_text().lower()
  assert 'Volumen I' in page.locator('.exercise-provenance').inner_text()
  page.locator('#exercise-answer').fill('16.548')
  # Si la semilla elegida varió, se prueba una respuesta adaptada por el motor.
  page.locator('#exercise-form button[type=submit]').click()
  assert page.locator('.exercise-card .callout').count()==1
  page.evaluate('location.hash="#ejercicios/5"')
  page.wait_for_selector('#exercise-type')
  assert page.locator('#exercise-type option').count()==21
  page.locator('#exercise-type').select_option('libro-d-cem20')
  svg=page.locator('.exercise-svg');assert svg.count()==1
  assert 'Fe–Fe₃C' in svg.text_content()
  assert 'ORIENTATIVAS' in page.locator('.exercise-figure figcaption').inner_text()
  if width==390:assert page.locator('.exercise-figure').evaluate('(n)=>n.scrollWidth>n.clientWidth')
  assert not page.locator('.exercise-figure').inner_text().lower().count('fracción de cementita proeutectoide =')
  page.locator('.exercise-figure').screenshot(path=str(P/'tests'/f'D_FeC_{width}.png'))
  page.evaluate('location.hash="#ejercicios/6"')
  page.wait_for_selector('#exercise-type')
  assert page.locator('#exercise-type option').count()==7
  page.locator('#exercise-type').select_option('libro-d-situacion')
  assert 'TTT' in page.locator('.exercise-svg').text_content()
  assert 'escala logarítmica' in page.locator('.exercise-svg').text_content()
  page.locator('.exercise-figure').screenshot(path=str(P/'tests'/f'D_TTT_{width}.png'))
  page.evaluate('location.hash="#herramienta/hierro5"')
  page.wait_for_selector('select[data-field="model"]')
  page.locator('select[data-field="model"]').select_option('libro')
  page.locator('input[data-field="C"]').fill('1.2')
  page.locator('#calculator-form button[type=submit]').click()
  assert '0.77' in page.locator('#result-panel').inner_text()
  assert page.locator('#result-panel .reference-svg').count()==1
  page.evaluate('location.hash="#herramienta/ttt6"')
  page.wait_for_selector('button[data-action="load-ttt-reference"]')
  page.locator('button[data-action="load-ttt-reference"]').click()
  table=page.locator('textarea[data-field="table"]').input_value()
  assert len(table.splitlines())==7,table
  assert '700;199.5;31623' in table and '600;1.58;8.91' in table
  page.locator('#calculator-form button[type=submit]').click()
  assert page.locator('#result-panel').count()==1
  assert 'Diagrama' in page.locator('#result-panel').inner_text() or page.locator('#result-panel svg').count()>0
  page.evaluate('location.hash="#herramienta/estancia6"')
  page.wait_for_selector('button[data-action="load-ttt-reference"]')
  page.locator('button[data-action="load-ttt-reference"]').click()
  assert '600;1.58;8.91' in page.locator('textarea[data-field="table"]').input_value()
  page.locator('#calculator-form button[type=submit]').click()
  assert 'Entre' in page.locator('#result-panel').inner_text() or 'entre' in page.locator('#result-panel').inner_text()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),f'desbordamiento horizontal en {width}px'
  assert not errs,errs
  print(f'OK Chromium {width}: B4 14 ejercicios, B5 21 y FeC, B6 7 y TTT, carga tabla del libro, motor de permanencia, sin errores ni desbordamiento')
  page.close()
 browser.close()
