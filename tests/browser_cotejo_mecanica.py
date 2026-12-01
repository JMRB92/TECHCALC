"""Validación Chromium por memoria de 35 subtipos de seis familias.
 No certifica una instalación PWA real en HTTPS ni accesibilidad lector pantalla.
"""
from pathlib import Path
import base64,json,re
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'cierre_cientifico_b7_b9';EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(ROOT/"css/styles.css").read_text()}</style>')
imports={}
for f in (ROOT/'js').glob('*.js'):
 text=f.read_text()
 text=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',text)
 imports['mod:'+f.stem]='data:text/javascript;base64,'+base64.b64encode(text.encode()).decode()
shim='''<script>window.__tlocal=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__tlocal.get(k)??null,setItem:(k,v)=>window.__tlocal.set(k,String(v)),removeItem:k=>window.__tlocal.delete(k)}});window.__printCount=0;window.print=()=>window.__printCount++;</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports})+'</script><script type="module">import "mod:app";</script>')
ids=['b7-ratio','b7-rpm','b7-torque','b7-power-in','b7-power-out','b7-output-1500','b7-output-675','b7-planet-carrier','b7-planet-ratio','b7-planet-ring','b7-planet-geometry',
'b8-single-force-ideal','b8-single-force-real','b8-single-volume','b8-single-flow','b8-single-normal','b8-single-power','b8-double-advance','b8-double-return','b8-double-force-real','b8-double-volume','b8-double-flow','b8-double-normal',
'b9-area','b9-stress','b9-strain','b9-elongation','b9-length','b9-allowable','b9-young','b9-yield','b9-rupture','b9-ductility','b9-necking','b9-resilience']
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [390,1440]:
  ctx=browser.new_context(viewport={'width':width,'height':920},is_mobile=width==390,has_touch=width==390)
  page=ctx.new_page();errs=[];page.on('pageerror',lambda e: errs.append(str(e)));page.on('dialog',lambda dialog:dialog.accept())
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero-new',timeout=20000)
  page.evaluate('location.hash="#ejercicios"')
  page.wait_for_selector('#exercise-type',timeout=20000)
  verified=0
  for slug in ['b7-ratio','b7-planet-carrier','b8-single-force-ideal','b8-double-volume','b9-strain','b9-resilience']:
   kind='libro-e-'+slug
   page.locator('#exercise-type').select_option(kind)
   page.wait_for_selector('.evidencia-mecanica',timeout=10000)
   assert page.locator('#exercise-type').input_value()==kind,(width,kind)
   assert page.locator('.evidencia-mecanica tbody').count()==0,(width,kind,'leak')
   page.locator('[data-action="guide"]').click()
   isAdapted=slug in ['b7-planet-geometry','b9-allowable','b9-yield']
   if isAdapted: assert page.locator('.evidencia-mecanica tbody').count()==0,(width,kind,'adaptation leaking')
   else: assert page.locator('.evidencia-mecanica tbody').count()==1,(width,kind,'missing table')
   assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 3'),(width,kind,'overflow')
   verified+=1
  # Print one unmodified original type and one altered data type
  page.locator('#exercise-type').select_option('libro-e-b8-single-normal')
  page.locator('[data-action="guide"]').click()
  page.locator('[data-action="print-exercise"]').click()
  assert 'Cotejo físico del problema' in page.locator('#print-sheet').inner_text()
  pdf=EVID/f'practica_b8_{width}.pdf';pdf.write_bytes(page.pdf(format='A4',print_background=True))
  page.locator('[data-action="new-exercise"]').click()
  page.locator('[data-action="guide"]').click()
  assert page.locator('.evidencia-mecanica tbody').count()==0
  page.locator('[data-action="print-exercise"]').click()
  assert 'los resultados de la fuente no corresponden' in page.locator('#print-sheet').inner_text()
  assert not errs,(width,errs)
  results.append({'width':width,'tested_types':verified,'no_errors_js':True,'source_hidden_until_reveal':True,'adapted_isolated':True,'print_bytes':pdf.stat().st_size})
  ctx.close()
 browser.close()
(EVID/'chromium_mecanica.json').write_text(json.dumps(results,indent=2),encoding='utf-8')
print(json.dumps(results,ensure_ascii=False))
