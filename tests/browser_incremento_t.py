"""Chromium real DOM con módulos ES en memoria. No demuestra PWA HTTPS."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'T';EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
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
 for w in [390,1440]:
  page=browser.new_page(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390)
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.on('dialog',lambda dialog:dialog.accept())
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new',timeout=12000)
  page.evaluate('location.hash="#ejercicios/9"')
  page.wait_for_selector('#exercise-type',timeout=12000)
  for id in ['libro-e-b9-area','libro-e-b9-resilience']:
   page.locator('#exercise-type').select_option(id)
   det=page.locator('.evidencia-t')
   assert det.count()==1,(w,id,'sin comparador')
   summary=det.locator('summary');summary.focus();page.keyboard.press('Enter')
   assert 'Datos de la solución ocultos' in det.inner_text(),(w,id,'filtra soluciones')
   assert det.get_attribute('open') is not None,(w,id,'teclado no abre')
   assert not page.evaluate('document.documentElement.scrollWidth>window.innerWidth+3'),(w,id,'desbordamiento')
  page.locator('#exercise-type').select_option('libro-e-b9-area')
  page.locator('[data-action="print-exercise"]').click()
  initial=page.locator('#print-sheet').inner_html()
  assert 'Ficha de práctica' in initial and 'Resultado:</strong>' not in initial,(w,'filtro sin soluciones')
  assert page.evaluate('window.__printCount')==1
  page.locator('[data-action="guide"]').click()
  page.locator('.evidencia-t').locator('summary').click()
  assert 'Residual según el procedimiento del libro' in page.locator('.evidencia-t').inner_text()
  page.locator('[data-action="print-exercise"]').click()
  resolved=page.locator('#print-sheet').inner_html()
  assert 'Resolución guiada' in resolved and 'Resultado:</strong>' in resolved,(w,'ficha con soluciones')
  pdf=page.pdf(format='A4',print_background=True)
  (EVID/f'practica_{w}.pdf').write_bytes(pdf)
  page.evaluate('location.hash="#bloque/9/teoria"')
  page.wait_for_selector('#materials-t-title',timeout=10000)
  assert '0,0603' in page.locator('.theory-materials-t').inner_text()
  assert not page.evaluate('document.documentElement.scrollWidth>window.innerWidth+3'),(w,'desbordamiento teoria')
  page.screenshot(path=str(EVID/f'teoria_materiales_{w}.png'),full_page=False)
  page.evaluate('location.hash="#ejercicios/9"')
  page.wait_for_selector('#exercise-answer',timeout=10000)
  page.locator('#exercise-answer').fill('incorrecto')
  page.locator('#exercise-form button[type="submit"]').click()
  assert page.locator('#exercise-feedback').count()==1,(w,'sin feedback')
  assert page.locator('#exercise-feedback').evaluate('(node)=>document.activeElement===node'),(w,'pierde foco de teclado')
  assert not errs,(w,errs)
  results.append({'anchura':w,'modelos_examinados':2,'ficha_sin_y_con_solucion':True,'foco_autocorreccion':True,'teoria':True,'impresion_pdf_generada':len(pdf)>5000,'errores_js':0})
  page.close()
 browser.close()
(EVID/'chromium_T.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(results,ensure_ascii=False))
