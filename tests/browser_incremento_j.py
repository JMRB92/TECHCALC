"""Chromium no público: bibliografía J, teclado, presentación responsive y PDF.
No representa una instalación PWA HTTPS ni lectura NVDA/VoiceOver."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'J';EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(ROOT/"css/styles.css").read_text()}</style>')
imports={}
for f in (ROOT/'js').glob('*.js'):
 txt=f.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+f.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>window.__cacheJ=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__cacheJ.get(k)??null,setItem:(k,v)=>window.__cacheJ.set(k,String(v)),removeItem:k=>window.__cacheJ.delete(k)}})</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  page=browser.new_page(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390)
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new')
  all_bibs=0
  for b in range(1,14):
   page.evaluate(f'location.hash="#bloque/{b}/teoria"')
   page.wait_for_selector('.theory-topic')
   bibs=page.locator('.theory-biblio-j').count();assert bibs>0,(w,b)
   all_bibs+=bibs
   assert not page.evaluate('document.documentElement.scrollWidth > window.innerWidth+3'),(w,b,'overflow')
   assert page.locator('.theory-topic summary').first.is_visible()
   assert page.locator('.theory-topic').first.get_attribute('open') is not None
   assert page.locator('.theory-topic').first.locator('.theory-biblio-j').is_visible()
   if b==3:
    page.screenshot(path=str(EVID/f'BIBLIOGRAFIA_BLOQUE3_{w}.png'),full_page=False)
    x=page.locator('.theory-topic').first.locator('summary');x.focus()
    assert x.evaluate('el=>document.activeElement===el')
    page.keyboard.press('Enter');assert page.locator('.theory-topic').first.get_attribute('open') is None
    page.keyboard.press('Enter');assert page.locator('.theory-topic').first.get_attribute('open') is not None
    ext=page.locator('.theory-biblio-j a').first
    assert ext.get_attribute('target')=='_blank' and ext.get_attribute('rel')=='noopener noreferrer'
  assert all_bibs==68,all_bibs
  assert not errs,errs
  results.append({'ancho':w,'bloques_navegados':13,'bibliografias_contenido':all_bibs,'teclado_acordeon':'ok','referencia_externa_segura':'ok','overflow_horizontal':'no','errores_js':errs,'entorno':'Chromium con módulos importados en memoria; no despliegue HTTPS'})
  page.close()
 browser.close()
(EVID/'PRUEBAS_NAVEGADOR_J.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(results,ensure_ascii=False,indent=2))
