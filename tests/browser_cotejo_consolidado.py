"""Chromium: recorrido de los 12 cotejos de CC con módulos ES reales en memoria.
No equivale a PWA en HTTPS ni a pruebas NVDA/VoiceOver."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'cierre_consolidado'; EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />', f'<style>{(ROOT/"css/styles.css").read_text()}</style>')
imports={}
for f in (ROOT/'js').glob('*.js'):
 txt=f.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+f.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>window.__tlocal=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__tlocal.get(k)??null,setItem:(k,v)=>window.__tlocal.set(k,String(v)),removeItem:k=>window.__tlocal.delete(k)}});window.__printCount=0;window.print=()=>window.__printCount++;</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports})+'</script><script type="module">import "mod:app";</script>')
checks=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [390,1440]:
  ctx=browser.new_context(viewport={'width':width,'height':920},is_mobile=width==390,has_touch=width==390)
  page=ctx.new_page();errs=[];page.on('pageerror',lambda e: errs.append(str(e)));page.on('dialog',lambda dialog:dialog.accept())
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero-new',timeout=20000)
  page.evaluate('location.hash="#ejercicios/3/libro-serie-r"')
  page.wait_for_selector('#exercise-type',timeout=18000)
  # Dos clics: semilla inicial 20261122, al sumar 2 se recuperan los datos originales.
  for _ in range(2):page.locator('[data-action="new-exercise"]').click()
  page.wait_for_selector('.evidencia-cc',timeout=8000)
  assert 'datos de la fuente' in page.locator('.exercise-provenance').inner_text().lower()
  assert page.locator('.evidencia-cc tbody').count()==0,(width,'revela tabla antes de autorizar')
  page.locator('[data-action="guide"]').click()
  assert page.locator('.evidencia-cc tbody tr').count()==5,(width,'faltan resultados de serie')
  ids=['serie-r','serie-i','serie-u','serie-q','serie-p','paralelo-r','paralelo-i','paralelo-rama','paralelo-p','mixto-r','mixto-i','mixto-u']
  for slug in ids:
   kind='libro-'+slug
   page.locator('#exercise-type').select_option(kind)
   assert page.locator('#exercise-type').input_value()==kind,(width,kind)
   if 'Mostrar explicación' in page.locator('[data-action=guide]').inner_text():page.locator('[data-action=guide]').click()
   assert page.locator('.evidencia-cc tbody tr').count() in [4,5],(width,kind,'tabla sin resultados')
   assert 'Cotejo numérico independiente' in page.locator('.evidencia-cc summary').inner_text()
   assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 3'),(width,kind,'desbordamiento horizontal')
  page.locator('[data-action="print-exercise"]').click()
  assert 'Cotejo numérico con la fuente' in page.locator('#print-sheet').inner_text()
  path=EVID/f'practica_{width}.pdf';path.write_bytes(page.pdf(format='A4',print_background=True))
  # Nueva semilla adaptada; la tabla de resultados originales NO debe reutilizarse.
  page.locator('[data-action="new-exercise"]').click()
  assert page.locator('.evidencia-cc tbody').count()==0,(width,'variante con tabla original')
  page.locator('[data-action="guide"]').click()
  page.locator('[data-action="print-exercise"]').click()
  assert 'no son aplicables' in page.locator('#print-sheet').inner_text(),(width,'atribución incorrecta')
  assert not errs,(width,errs)
  checks.append({'ancho':width,'subtipos':12,'cotejo_original_oculto_hasta_autorizacion':True,'variantes_separadas':True,'pdf_bytes':path.stat().st_size,'errores_js':0})
  ctx.close()
 browser.close()
(EVID/'chromium_consolidado.json').write_text(json.dumps(checks,indent=2,ensure_ascii=False),encoding='utf-8')
print(json.dumps(checks,ensure_ascii=False))
