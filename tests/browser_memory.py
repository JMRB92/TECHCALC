"""Prueba real de interfaz en Chromium con módulos incrustados en memoria; evita bloqueo de URL local."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,base64
P=Path(__file__).resolve().parents[1]
index=(P/'index.html').read_text()
index=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>', '', index)
index=index.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(P/"css/styles.css").read_text()}</style>')
imports={}
for p in (P/'js').glob('*.js'):
    text=p.read_text()
    text=re.sub(r'from\s+([\'"])\./([^\'"/]+)\.js\1',lambda m:"from 'mod:"+m.group(2)+"'",text)
    data=base64.b64encode(text.encode()).decode()
    imports['mod:'+p.stem]='data:text/javascript;base64,'+data
shim='''<script>const _cache=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>_cache.get(k)??null,setItem:(k,v)=>_cache.set(k,String(v)),removeItem:k=>_cache.delete(k)}});window.print=()=>{window.__printed=true};</script>'''
scripts=shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>'
index=index.replace('<script type="module" src="./js/app.js"></script>',scripts)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 def check(width):
  page=browser.new_page(viewport={'width':width,'height':900},is_mobile=width<600,has_touch=width<600)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(index,wait_until='load')
  page.wait_for_selector('.hero',timeout=20000)
  page.evaluate("location.hash='#herramienta/bcd'")
  page.wait_for_selector('#calculator-form',timeout=4000)
  if width==1440: page.screenshot(path=str(P/'tests'/'captura_b02_bcd.png'),full_page=True)
  page.locator('#calculator-form button[type=submit]').click()
  assert '0011111' in page.locator('#result-panel').inner_text()
  page.evaluate("location.hash='#herramienta/biestables'")
  page.wait_for_selector('#dig-S');page.locator('#calculator-form button[type=submit]').click()
  assert '1' in page.locator('#result-panel').inner_text()
  page.locator('#dig-type').select_option('NAND')
  page.locator('#dig-S').select_option('0')
  page.locator('#dig-R').select_option('0')
  page.locator('#calculator-form button[type=submit]').click()
  assert 'prohibido' in page.locator('#result-panel').inner_text().lower()
  page.evaluate("location.hash='#herramienta/cronogramas'")
  page.wait_for_selector('#dig-clock');page.locator('#calculator-form button[type=submit]').click()
  assert page.locator('.timing-chart').count()==1
  if width==1440:
   page.evaluate('window.scrollTo(0,0)')
   page.screenshot(path=str(P/'tests'/'captura_cronograma.png'),full_page=True)
  page.evaluate("location.hash='#herramienta/aritmetica-digital'")
  page.wait_for_selector('#dig-binaryA');page.locator('#calculator-form button[type=submit]').click()
  assert '101100' in page.locator('#result-panel').inner_text()
  page.get_by_role('button',name='Guardar en historial').click()
  page.evaluate("location.hash='#historial'")
  assert 'Sumadores y restadores' in page.locator('main').inner_text()
  page.evaluate("location.hash='#ejercicios'")
  page.locator('#exercise-type').select_option('contador2');assert 'Contador ascendente' in page.locator('main').inner_text()
  page.screenshot(path=str(P/'tests'/('captura_b02_movil.png' if width<600 else 'captura_b02_escritorio.png')),full_page=True)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), f'desbordamiento horizontal {width}'
  assert not errors,errors
  page.close()
 check(1440);check(390)
 print('OK: Chromium memoria escritorio 1440 y móvil 390; BCD, RS, cronogramas, sumas, historial y ejercicios')
 browser.close()
