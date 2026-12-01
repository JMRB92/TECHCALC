"""Chromium real con ESM en memoria. No certifica instalación PWA HTTPS."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64, json, re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'X';EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>', '', html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(ROOT/"css/styles.css").read_text()}</style>')
imports={}
for f in (ROOT/'js').glob('*.js'):
 txt=f.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+f.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>window.__tlocal=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__tlocal.get(k)??null,setItem:(k,v)=>window.__tlocal.set(k,String(v)),removeItem:k=>window.__tlocal.delete(k)}});window.__printCount=0;window.print=()=>window.__printCount++;</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports})+'</script><script type="module">import "mod:app";</script>')
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (390,1440):
  context=browser.new_context(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390,accept_downloads=True)
  page=context.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero-new')
  page.evaluate('location.hash="#herramienta/ohm3"')
  page.wait_for_selector('#calculator-form button[type=submit]')
  page.locator('#calculator-form button[type=submit]').click()
  page.wait_for_selector('[data-action="save-result"]')
  # Un dato corrupto no puede desaparecer al guardar otra operación.
  raw='[{"tool":"ohm3"}]'
  page.evaluate('raw=>window.__tlocal.set("techcalc.v101.history",raw)',raw)
  page.locator('[data-action="save-result"]').click()
  page.wait_for_function('document.querySelector(".toast")?.textContent?.includes("historial local contiene registros dañados")')
  assert page.evaluate('window.__tlocal.get("techcalc.v101.history")')==raw,(w,'historial corrupto sobrescrito')
  page.evaluate('location.hash="#historial"')
  page.wait_for_selector('.page-title')
  assert page.locator('[role="alert"]').count()>0,(w,'sin aviso accesible de historial corrupto')
  assert 'No se guardarán' in page.locator('[role="alert"]').first.inner_text(),(w,'aviso incorrecto')
  # El aviso prevalece sobre un subconjunto de entradas: no se ofrece borrado
  # accidental cuando los bytes originales contienen registros recuperables.
  partial=json.dumps([{"tool":"ohm3","form":{"U":"24","R":"8"},"value":"3"}, {"tool":"ohm3"}])
  page.evaluate('raw=>window.__tlocal.set("techcalc.v101.history",raw)',partial)
  page.evaluate('location.hash="#inicio"');page.wait_for_selector('.hero-new')
  page.evaluate('location.hash="#historial"');page.wait_for_selector('.page-title')
  assert page.locator('[role="alert"]').count()>0,(w,'sin alerta tras defecto parcial')
  assert page.locator('[data-action="clear-history"]').count()==0,(w,'se ofrece borrar historial con registros dañados')
  # Historia nueva: guardar y recuperar no cambia el modelo.
  page.evaluate('window.__tlocal.set("techcalc.v101.history", "[]")')
  page.evaluate('location.hash="#herramienta/ohm3"')
  page.wait_for_selector('#calculator-form button[type=submit]')
  page.locator('#calculator-form button[type=submit]').click()
  page.wait_for_selector('[data-action="save-result"]')
  page.locator('[data-action="save-result"]').click()
  page.wait_for_function('document.querySelector(".toast")?.textContent?.includes("Cálculo guardado")')
  assert len(json.loads(page.evaluate('window.__tlocal.get("techcalc.v101.history")')))==1,(w,'no se guardó historial limpio')
  page.evaluate('location.hash="#historial"')
  page.wait_for_selector('[data-action="load-history"]')
  page.locator('[data-action="load-history"]').first.click()
  page.wait_for_selector('#calculator-form')
  assert page.evaluate('location.hash==="#herramienta/ohm3"'),(w,'no recuperó cálculo')
  # Imprimir resultado válido (PDF A4) sin errores JS.
  page.locator('#calculator-form button[type=submit]').click()
  page.wait_for_selector('[data-action="print-result"]')
  page.locator('[data-action="print-result"]').click()
  assert page.evaluate('window.__printCount')==1,(w,'no se abrió impresión')
  pdf=page.pdf(format='A4',print_background=True)
  (EVID/f'calculo_X_{w}.pdf').write_bytes(pdf)
  # Un favorito corrupto no se debe reemplazar silenciosamente.
  page.evaluate('location.hash="#calculadoras"')
  page.wait_for_selector('.block-accordion summary')
  page.locator('.block-accordion summary').first.click()
  page.wait_for_selector('.block-accordion[open] [data-action="favorite"]')
  rawfav='{"data":["bases"]}'
  page.evaluate('raw=>window.__tlocal.set("techcalc.v101.favorites",raw)',rawfav)
  page.locator('.block-accordion[open] [data-action="favorite"]').first.click()
  page.wait_for_function('document.querySelector(".toast")?.textContent?.includes("No se ha podido modificar favoritos")')
  assert page.evaluate('window.__tlocal.get("techcalc.v101.favorites")')==rawfav,(w,'favorito corrupto sobrescrito')
  # Los 13 bloques siguen accesibles y la página no desborda horizontalmente.
  assert len(page.locator('.block-accordion').all())==13
  assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,'desborde horizontal')
  assert not errors,(w,errors)
  results.append({'anchura':w,'historial_corrupto_preservado':True,'alerta_accesible':True,'guardar_y_recuperar':True,'favoritos_corruptos_preservados':True,'pdf_A4_bytes':len(pdf),'sin_desbordamiento':True,'errores_JS':len(errors)})
  context.close()
 browser.close()
(EVID/'chromium_X.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(results,ensure_ascii=False))
