"""Chromium de las 16 familias B1/B2: módulos reales sin servidor; NO prueba instalación PWA HTTPS."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'cierre-logica-digital';EVID.mkdir(parents=True,exist_ok=True)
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
ids=['or','and','not','nor','nand','xor','xnor','mux2','mux4','suma','sumador-s','sumador-c','bcd','segmentos','rs-nor','rs-nand']
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [390,1440]:
  ctx=browser.new_context(viewport={'width':width,'height':920},is_mobile=width==390,has_touch=width==390)
  page=ctx.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.on('dialog',lambda d:d.accept())
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero-new',timeout=20000)
  # Semilla inicial = 20261122 % 4 = 2. Dos cambios llevan a datos originales.
  page.evaluate('location.hash="#ejercicios/1/libro-or"');page.wait_for_selector('details.evidencia-digital',timeout=12000)
  page.locator('[data-action="new-exercise"]').click();page.locator('[data-action="new-exercise"]').click()
  checked=0
  for name in ids:
   kind='libro-'+name;block=1 if name in ids[:7] else 2
   page.evaluate("route=>location.hash='#ejercicios/'+route[0]+'/'+route[1]",[block,kind])
   page.wait_for_function("route=>document.querySelector('#exercise-type')?.value===route[1]&&location.hash==='#ejercicios/'+route[0]+'/'+route[1]",arg=[block,kind],timeout=8000)
   assert page.locator('details.evidencia-digital').count()==1,(width,kind,'sin cotejo')
   assert page.locator('details.evidencia-digital tbody').count()==0,(width,kind,'tabla filtrada')
   assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(width,kind,'desbordamiento horizontal')
   if kind=='libro-suma':assert '010001 + 011011' in page.locator('.exercise-prompt').inner_text()
   if kind=='libro-segmentos':assert 'problema 4' in page.locator('.exercise-provenance').inner_text()
   page.locator('[data-action="print-exercise"]').click()
   assert 'Cotejo de lógica digital' not in page.locator('#print-sheet').inner_text(),(width,kind,'impresión filtra respuestas')
   page.locator('[data-action="guide"]').click()
   page.locator('[data-action="print-exercise"]').click()
   assert 'Cotejo de lógica digital' in page.locator('#print-sheet').inner_text()
   assert ('<tbody>' in page.locator('details.evidencia-digital').inner_html())==(name in ['or','and','not','nor','nand','xor','xnor','suma']),(width,kind,'tabla de libro en adaptación')
   if kind=='libro-suma':
    pdf=page.pdf(format='A4',print_background=True)
    (EVID/f'suma_resuelta_{width}.pdf').write_bytes(pdf)
   page.locator('[data-action="guide"]').click()
   checked+=1
  assert not errors,(width,errors)
  results.append({'ancho':width,'tipos_cotejados':checked,'PDF_A4':str(EVID/f'suma_resuelta_{width}.pdf'),'errores_JS':len(errors),'desbordamientos':0,'soluciones_ocultas':True,'variantes_no_asignadas_a_la_fuente':True})
  ctx.close()
 browser.close()
(EVID/'chromium_logica_digital.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps(results,ensure_ascii=False))
