"""Prueba real de UI Chromium con módulos ESM inyectados en memoria.
No equivale a PWA publicada, HTTP/HTTPS, NVDA ni navegador móvil físico."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'L';EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(ROOT/"css/styles.css").read_text()}</style>')
imports={}
for f in (ROOT/'js').glob('*.js'):
 txt=f.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+f.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>window.__cacheL=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__cacheL.get(k)??null,setItem:(k,v)=>window.__cacheL.set(k,String(v)),removeItem:k=>window.__cacheL.delete(k)}})</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  page=browser.new_page(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390)
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new')
  page.evaluate('location.hash="#ejercicios"')
  page.wait_for_selector('#exercise-type',timeout=8000)
  ids=['libro-or','libro-e-b7-planet-geometry','libro-f-b11-bloques-serie','libro-f-b12-bomba-foco-caliente']
  output=[]
  for typ in ids:
   page.locator('#exercise-type').select_option(typ)
   page.wait_for_selector('.evidencia-l summary',timeout=8000)
   detail=page.locator('.evidencia-l');summary=detail.locator('summary')
   assert detail.count()==1,(w,typ)
   summary.focus();assert summary.evaluate('x=>document.activeElement===x')
   page.keyboard.press('Enter');assert detail.get_attribute('open') is not None
   text=detail.inner_text()
   assert 'igualdad literal' in text.lower(),(typ,text)
   if typ=='libro-f-b11-bloques-serie':assert 'VALORES ADAPTADOS' in text
   if typ=='libro-f-b12-bomba-foco-caliente':assert 'simbólico' in text.lower() or 'simbólica' in text.lower()
   assert not page.evaluate('document.documentElement.scrollWidth>window.innerWidth+3'),(w,typ,'overflow')
   if typ=='libro-f-b11-bloques-serie':page.screenshot(path=str(EVID/f'FICHA_ADAPTACION_{w}.png'),full_page=False)
   output.append({'tipo':typ,'teclado':'ok','contenido_de_fuente':'ok','desbordamiento':'no'})
  assert not errs,errs
  results.append({'anchura':w,'tipos_con_ficha_probados':len(ids),'controles':output,'errores_js':errs,'metodo':'Chromium con ESM en memoria; no prueba de SW real'})
  page.close()
 browser.close()
(EVID/'PRUEBAS_NAVEGADOR_L.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(results,ensure_ascii=False,indent=2))
