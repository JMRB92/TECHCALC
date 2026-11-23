"""Revisión visual/funcional de TECHCALC v1.13 con Chromium en memoria."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, re, base64
P=Path(__file__).resolve().parents[1]
html=(P/'index.html').read_text()
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>', '', html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(P/"css/styles.css").read_text()}</style>')
imports={}
for file in (P/'js').glob('*.js'):
 txt=file.read_text();txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:"from 'mod:"+m.group(2)+"'",txt)
 imports['mod:'+file.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='<script>const _cache=new Map();Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>_cache.get(k)??null,setItem:(k,v)=>_cache.set(k,String(v)),removeItem:k=>_cache.delete(k)}});window.print=()=>{window.__printed=true};</script>'
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
ids={8:['gas8','cilindro8','caudal8','valvulas8','secuencia8'],9:['traccion9','dimension9','dureza9','curva9'],10:['consumo10','caida10','seccion10','interruptores10'],11:['bloques11','lazo11','routh11','error11'],12:['primera12','carnot12','frigorifica12','motor12'],13:['onda13','rlc13','trifasica13','asincrono13','transformador13']}
with sync_playwright() as w:
 browser=w.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in (1440,390):
  page=browser.new_page(viewport={'width':width,'height':860},is_mobile=width<600,has_touch=width<600)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero',timeout=30000)
  for route in ('inicio','bloques','calculadoras'):
   page.evaluate(f'location.hash="#{route}"');page.wait_for_selector('.block-accordion')
   numbers=page.locator('.block-accordion').evaluate_all('(all)=>all.map(x=>Number(x.dataset.block))')
   assert numbers==list(range(1,14)),(route,numbers)
  opts=page.locator('#block-jump option').evaluate_all('(all)=>all.slice(1).map(x=>Number(x.value))')
  assert opts==list(range(1,14))
  page.evaluate('location.hash="#ejercicios"');page.wait_for_selector('#exercise-type')
  group=page.locator('#exercise-type optgroup').evaluate_all('(all)=>all.map(x=>Number(x.label.match(/^Bloque (\\d+)/)[1]))')
  assert group==list(range(1,14)),group
  for block,block_ids in ids.items():
   page.evaluate(f'location.hash="#bloque/{block}/teoria"')
   page.wait_for_selector('.article-card')
   page.evaluate(f'location.hash="#bloque/{block}/formulario"')
   page.wait_for_selector('.article-card')
   for id in block_ids:
    page.evaluate(f'location.hash="#herramienta/{id}"');page.wait_for_selector('#calculator-form')
    page.locator('#calculator-form button[type="submit"]').click()
    try:page.wait_for_selector('#result-panel .result-box',timeout=4500)
    except:raise AssertionError(id+': '+page.locator('#result-panel').inner_text())
    assert 'Procedimiento paso a paso' in page.locator('#result-panel').inner_text(),id
  page.evaluate('location.hash="#herramienta/valvulas8"');page.wait_for_selector('#new-mode')
  page.locator('#new-mode').select_option('AND');page.locator('#calculator-form button[type="submit"]').click()
  assert 'AND' in page.locator('#result-panel').inner_text()
  page.evaluate('location.hash="#herramienta/dureza9"');page.wait_for_selector('#new-mode')
  page.locator('#new-mode').select_option('charpy')
  assert page.locator('#new-section').count()==1
  page.locator('#calculator-form button[type="submit"]').click();page.wait_for_selector('#result-panel .result-box')
  page.evaluate('location.hash="#herramienta/routh11"');page.wait_for_selector('#new-mode')
  page.locator('#new-mode').select_option('cuadratico')
  assert page.locator('#new-d').count()==0
  page.locator('#calculator-form button[type="submit"]').click();page.wait_for_selector('#result-panel .result-box')
  page.evaluate('location.hash="#herramienta/caida10"');page.wait_for_selector('#new-S')
  page.locator('#new-S').fill('0');page.locator('#calculator-form button[type="submit"]').click()
  assert 'mayor que cero' in page.locator('#result-panel').inner_text().lower() or 'encima' in page.locator('#result-panel').inner_text().lower()
  page.evaluate('location.hash="#herramienta/secuencia8"');page.wait_for_selector('#new-steps')
  page.locator('#new-steps').fill('A+ B+ B- A-')
  page.locator('#calculator-form button[type="submit"]').click();page.wait_for_selector('#result-panel svg.diagram')
  page.locator('button[data-action="print-result"]').click()
  assert page.evaluate('window.__printed') is True
  assert 'espacio-fase' in page.locator('#print-sheet').inner_text().lower()
  for block,block_ids in ids.items():
   page.evaluate('location.hash="#ejercicios"');page.wait_for_selector('#exercise-type')
   typ={8:'gas8',9:'traccion9',10:'consumo10',11:'lazo11',12:'primera12',13:'asincrono13'}[block]
   page.locator('#exercise-type').select_option(typ)
   assert page.locator('#exercise-prompt').count() or 'Bloque' in page.locator('main').inner_text()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'Desbordamiento global a {width} px'
  assert not errors,errors
  page.screenshot(path=str(P/'tests'/f'captura_v113_{width}.png'),full_page=True)
  print(f'OK: interfaz a {width}px, 13 bloques, 26 herramientas nuevas, ejercicios, errores e impresión')
  page.close()
 browser.close()
