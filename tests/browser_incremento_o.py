"""Prueba DOM real de Chromium (in-memory, NO es PWA HTTPS)."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'O';EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(ROOT/"css/styles.css").read_text()}</style>')
imports={}
for f in (ROOT/'js').glob('*.js'):
 txt=f.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+f.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>window.__cacheO=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__cacheO.get(k)??null,setItem:(k,v)=>window.__cacheO.set(k,String(v)),removeItem:k=>window.__cacheO.delete(k)}})</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
ids=['libro-mux2','libro-mux4','libro-d-fem','libro-d-raiz13','libro-d-e13','libro-d-eta13','libro-d-par13','libro-d-tiempo-inicio','libro-d-situacion','libro-d-familia','libro-e-b7-ratio','libro-e-b8-single-force-ideal','libro-e-b9-area','libro-f-b12-prony-peso']
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  page=browser.new_page(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390)
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new',timeout=8000)
  page.evaluate('location.hash="#ejercicios"')
  page.wait_for_selector('#exercise-type',timeout=10000)
  for n,id in enumerate(ids):
   page.locator('#exercise-type').select_option(id)
   det=page.locator('.evidencia-o')
   assert det.count()==1,(w,id,'ficha individual ausente')
   assert page.locator('.evidencia-n').count()==1,(w,id,'ficha heredada N ausente')
   summary=det.locator('summary')
   summary.focus()
   assert summary.evaluate('(node)=>document.activeElement===node')
   page.keyboard.press('Enter')
   assert det.get_attribute('open') is not None,(w,id,'teclado no abre')
   text=det.inner_text()
   assert 'No se certifica una transcripción literal completa' in text,(w,id)
   assert 'Hoja PDF' in text or 'hoja PDF' in text,(w,id)
   assert not page.evaluate('document.documentElement.scrollWidth>window.innerWidth+3'),(w,id,'overflow')
   if n in (0,3):page.screenshot(path=str(EVID/f'FICHA_{n}_{w}.png'),full_page=False)
   # También debe poder cerrar con teclado.
   summary.focus();page.keyboard.press('Enter')
   assert det.get_attribute('open') is None,(w,id,'teclado no cierra')
  assert not errs,errs
  results.append({'anchura':w,'casos':len(ids),'errores_js':errs,'desbordamiento_horizontal':False,'teclado':True,'metodo':'Chromium DOM, módulos ES en memoria; no prueba de SW HTTPS'})
  page.close()
 browser.close()
(EVID/'PRUEBAS_NAVEGADOR_O.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(results,ensure_ascii=False))
