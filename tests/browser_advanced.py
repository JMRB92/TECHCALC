"""Prueba navegador Chromium: navegaciones, dropdowns y 18 nuevas calculadoras."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, re, base64
P=Path(__file__).resolve().parents[1]
html=(P/'index.html').read_text()
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>', '', html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(P/"css/styles.css").read_text()}</style>')
imports={}
for file in (P/'js').glob('*.js'):
 text=file.read_text()
 text=re.sub(r'from\s+([\'"])\./([^\'"/]+)\.js\1',lambda m: "from 'mod:"+m.group(2)+"'",text)
 imports['mod:'+file.stem]='data:text/javascript;base64,'+base64.b64encode(text.encode()).decode()
shim='<script>const _cache=new Map();Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>_cache.get(k)??null,setItem:(k,v)=>_cache.set(k,String(v)),removeItem:k=>_cache.delete(k)}});window.print=()=>{window.__printed=true};</script>'
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
ids=['ohm3','resistencias3','nudos3','mallas3','equivalentes3','motorcc4','arranque4','rendimiento4','equilibrio4','raices4','palanca5','diagrama5','hierro5','enfriamiento5','ttt6','estancia6','tratamientos6','tiempo6']
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [1440,390]:
  page=browser.new_page(viewport={'width':width,'height':860},is_mobile=width<600,has_touch=width<600)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero',timeout=25000)
  # Full sorted list, home, blocks and calculators, and all dropdowns
  for route in ['inicio','bloques','calculadoras']:
   page.evaluate(f"location.hash='#{route}'")
   page.wait_for_selector('.block-accordion')
   nums=page.locator('.block-accordion').evaluate_all('(all)=>all.map(e=>Number(e.dataset.block))')
   assert nums==list(range(1,14)),(route,nums)
  opts=page.locator('#block-jump option').evaluate_all('(all)=>all.slice(1).map(x=>Number(x.value))')
  assert opts==list(range(1,14)),opts
  page.locator('#block-jump').select_option('5')
  page.wait_for_timeout(80)
  assert '#bloque/5/' in page.evaluate('location.hash')
  for id in ids:
   page.evaluate(f"location.hash='#herramienta/{id}'")
   page.wait_for_selector('#calculator-form')
   page.locator('#calculator-form button[type=submit]').click()
   try:page.wait_for_selector('#result-panel .result-box',timeout=3000)
   except:
    raise AssertionError(id+' => '+page.locator('#result-panel').inner_text())
   assert 'Procedimiento paso a paso' in page.locator('#result-panel').inner_text(),id
  page.evaluate("location.hash='#herramienta/nudos3'");page.wait_for_selector('#adv-circuit')
  page.locator('#adv-circuit').fill('R 1 2 10\nR 2 1 20')
  page.locator('#calculator-form button[type=submit]').click()
  assert 'singular' in page.locator('#result-panel').inner_text().lower()
  page.evaluate("location.hash='#herramienta/motorcc4'");page.wait_for_selector('#adv-kind')
  page.locator('#adv-kind').select_option('serie')
  assert page.locator('#adv-Rs').count()==1
  page.locator('#calculator-form button[type=submit]').click()
  assert 'RESULTADO CALCULADO' in page.locator('#result-panel').inner_text()
  page.evaluate("location.hash='#herramienta/ttt6'");page.wait_for_selector('#adv-table')
  page.locator('#calculator-form button[type=submit]').click()
  assert page.locator('#result-panel svg.diagram').count()>=1
  page.locator('button[data-action="print-result"]').click()
  assert page.evaluate('window.__printed') is True
  assert 'escala logarítmica' in page.locator('#print-sheet').inner_text()
  page.evaluate("location.hash='#ejercicios'");page.wait_for_selector('#exercise-type')
  groups=page.locator('#exercise-type optgroup').evaluate_all('(all)=>all.map(e=>Number(e.label.match(/^Bloque (\d+)/)[1]))')
  assert groups==sorted(groups),(width,groups)
  for typ in ['ohm3','motorcc4','palanca5','tiempo6']:
   page.locator('#exercise-type').select_option(typ)
   assert 'Ejercicio' in page.locator('main').inner_text()
  page.evaluate("location.hash='#bloques'");page.wait_for_selector('.block-accordion')
  page.locator('.block-accordion[data-block="3"] summary').click()
  assert page.locator('.block-accordion[data-block="3"]').get_attribute('open') is not None
  page.screenshot(path=str(P/'tests'/f'captura_v107_{width}.png'),full_page=True)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'Desbordamiento horizontal {width}'
  assert not errors, errors
  print(f'OK navegador: {width}px, orden 1–13, 18 calculadoras, errores, ejercicios, PDF, menú')
  page.close()
 browser.close()
