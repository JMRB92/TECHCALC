"""Chromium e2e en HTML de memoria: 13 bloques, teoría, formularios, SVG y responsive.
El entorno bloquea localhost: esta prueba NO valida service worker ni GitHub Pages real.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,re,json
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'tests'/'G_evidencias';EVID.mkdir(exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(ROOT/"css/styles.css").read_text()}</style>')
imports={}
for f in (ROOT/'js').glob('*.js'):
 txt=f.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+f.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>const _cache=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>_cache.get(k)??null,setItem:(k,v)=>_cache.set(k,String(v)),removeItem:k=>_cache.delete(k)}});window.print=()=>{window.__printed=true};</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
lengths={1:7,2:9,3:5,4:5,5:5,6:5,7:5,8:5,9:5,10:4,11:4,12:4,13:5}
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in (390,1440):
  print('INICIO', width, flush=True)
  page=browser.new_page(viewport={'width':width,'height':920},is_mobile=width==390,has_touch=width==390)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new')
  for block in range(1,14):
   print('  bloque',block, flush=True)
   page.evaluate('(id)=>{location.hash=`#bloque/${id}/teoria`}',block)
   page.wait_for_function('(id)=>document.querySelectorAll(".theory-deep-g").length===id',arg=lengths[block],timeout=15000)
   actual=page.locator('.theory-deep-g').count()
   assert actual==lengths[block],(block,actual)
   assert page.locator('.theory-g-figure svg[role="img"]').count()==1,(block,'svg')
   assert page.locator('.theory-sources').count()==2
   assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth+1'),(width,block,'page-overflow')
   loc=page.locator('.theory-topic').nth(lengths[block]-1)
   loc.locator('summary').click()
   assert loc.locator('.theory-deep-g').is_visible(),(block,'detalle')
   if block in (1,5,6,8,11,13):
    page.locator('.theory-g-figure').screenshot(path=str(EVID/f'G_bloque{block}_{width}.png'))
   page.evaluate('(id)=>{location.hash=`#bloque/${id}/formulario`}',block)
   page.wait_for_function('(id)=>document.querySelectorAll(".theory-g-formula-detail").length===id',arg=lengths[block],timeout=15000)
   assert page.locator('.theory-g-formula-detail').count()==lengths[block]
   results.append({'viewport':width,'block':block,'sections':actual,'formulas':lengths[block], 'status':'OK'})
  assert not errors,(width,errors)
  page.evaluate('location.hash="#bloques"')
  page.wait_for_selector('.block-accordion')
  assert page.locator('.block-accordion').count()==13
  print(f'OK Chromium {width}: 13/13 bloques, 68/68 unidades, formularios, SVG, sin errores ni desbordamiento de página')
  page.close()
 browser.close()
(EVID/'RESULTADOS_BROWSER_G.json').write_text(json.dumps(results,indent=2,ensure_ascii=False),encoding='utf-8')
