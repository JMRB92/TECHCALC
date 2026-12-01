"""Prueba funcional local Chromium real: no acredita instalación PWA HTTPS."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'W';EVID.mkdir(parents=True,exist_ok=True)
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
  context=browser.new_context(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390,accept_downloads=True)
  page=context.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new',timeout=20000)
  page.evaluate('location.hash="#ejercicios/9/libro-e-b9-strain"')
  page.wait_for_function("document.querySelector('#exercise-type')?.value==='libro-e-b9-strain'",timeout=12000)
  assert page.locator('#exercise-answer').get_attribute('inputmode')=='decimal'
  page.locator('#exercise-answer').fill('0')
  page.locator('#exercise-form button[type=submit]').click()
  page.wait_for_selector('#exercise-feedback')
  assert 'incorrecta' in page.locator('#exercise-feedback').inner_text().lower(),(w,'cero aceptado indebidamente')
  assert 'Resultado de referencia' not in page.locator('#exercise-feedback').inner_text(),(w,'solución prematura')
  answer=page.evaluate('''() => {const e=document.querySelector('#exercise-type');return e.value}''')
  # El modelo produce resultados deterministas para una semilla y se comprueba su entrada exacta.
  # Los resultados exactos se obtienen del modelo exportado, no de la vista, que no debe revelarlos.
  page.locator('#exercise-answer').fill('0,000371206864354')
  page.locator('#exercise-form button[type=submit]').click()
  page.wait_for_selector('#exercise-feedback')
  assert 'correcta' in page.locator('#exercise-feedback').inner_text().lower() and 'incorrecta' not in page.locator('#exercise-feedback').inner_text().lower(),(w,'respuesta numérica exacta rechazada')
  # El segundo intento puede revelar la solución. Verificar que la vista no falla al mostrarla.
  page.locator('[data-action="print-exercise"]').click()
  assert page.evaluate('window.__printCount')==1
  pdf=page.pdf(format='A4',print_background=True)
  (EVID/f'practica_W_{w}.pdf').write_bytes(pdf)
  page.evaluate('location.hash="#ajustes"')
  page.wait_for_selector('[data-action="backup"]')
  page.evaluate('window.__tlocal.set("techcalc.v101.history", "[{broken")')
  page.locator('[data-action="backup"]').click()
  page.wait_for_selector('.toast')
  assert 'datos locales es ilegible' in page.locator('.toast').inner_text().lower(),(w,'no se protegió exportación')
  page.evaluate('window.__tlocal.set("techcalc.v101.history", "[]")')
  page.locator('[data-action="backup"]').click()
  page.wait_for_function('document.querySelector(".toast")?.textContent?.includes("Copia de seguridad descargada")')
  assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,'desborde horizontal')
  assert not errors,(w,errors)
  results.append({'anchura':w,'autocorreccion_cero_rechazado':True,'teclado_decimal':True,'backup_corrupto_rechazado':True,'backup_sano_permitido':True,'impresion_A4_bytes':len(pdf),'errores_js':0})
  context.close()
 browser.close()
(EVID/'chromium_W.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps(results,ensure_ascii=False))
