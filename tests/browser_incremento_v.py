"""Prueba de Chromium real sobre módulos ES locales cargados en memoria.
No equivale a PWA instalada en GitHub Pages o a NVDA/VoiceOver."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'V';EVID.mkdir(parents=True,exist_ok=True)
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
result=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  context=browser.new_context(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390,accept_downloads=True)
  page=context.new_page();errs=[];page.on('pageerror',lambda err:errs.append(str(err)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new',timeout=20000)
  # Comprueba foco en cada cambio de bloque y que las fichas no desbordan.
  for b in range(1,14):
   page.evaluate("n=>location.hash='#bloque/'+n+'/calculadoras'",str(b));page.wait_for_selector('.page-title',timeout=8000)
   assert page.locator('#contenido-principal').get_attribute('tabindex')=='-1',(w,b,'main sin foco programático')
   assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,b,'desborde bloque')
  # Las sesenta calculadoras deben ser visitables y mostrar formulario.
  ids=page.evaluate('''() => [...document.querySelectorAll('#block-jump option')].slice(1).length''');assert ids==13
  import subprocess
  tool_ids=subprocess.check_output(['node','--input-type=module','-e',"import {TOOLS} from './js/catalog.js';console.log(JSON.stringify(TOOLS.map(t=>t.id)))"],cwd=str(ROOT),text=True)
  tool_ids=json.loads(tool_ids)
  for tool in tool_ids:
   page.evaluate("id=>location.hash='#herramienta/'+id",tool)
   page.wait_for_function("name=>document.querySelector('#calculator-form')&&location.hash.endsWith(name)",arg=tool,timeout=8000)
   links=page.locator('aside[aria-label="Ejercicios del mismo bloque"] a')
   assert 1<=links.count()<=3,(w,tool,'no aparece práctica relacionada')
   assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,tool,'desborde herramienta')
  # Todos los bloques tienen ejercicios con calculadoras asociadas y navegación bidireccional.
  for b in range(1,14):
   page.evaluate("n=>location.hash='#ejercicios/'+n",str(b))
   page.wait_for_function("block=>location.hash.endsWith('/'+block)&&!!document.querySelector('#exercise-type')",arg=str(b),timeout=8000)
   links=page.locator('aside[aria-label="Calculadoras del mismo bloque"] a')
   assert 1<=links.count()<=3,(w,b,'sin recomendación de calculadora')
   assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,b,'desborde ejercicios')
  # Los 192 enlaces profundos existentes deben ser navegables en navegador real.
  exercise_ids=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {TYPES} from './js/exercises.js';console.log(JSON.stringify(TYPES.map(t=>[t.block,t.id])))"],cwd=str(ROOT),text=True))
  assert len(exercise_ids)==192
  for b,t in exercise_ids:
   page.evaluate("route=>location.hash='#ejercicios/'+route[0]+'/'+route[1]",[b,t]);
   page.wait_for_function("route=>location.hash==='#ejercicios/'+route[0]+'/'+route[1]&&document.querySelector('#exercise-type')?.value===route[1]",arg=[b,t],timeout=8000)
   assert page.locator('aside[aria-label="Calculadoras del mismo bloque"] a').count()>0,(w,t,'sin herramienta relacionada')
   assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,t,'desborde ejercicio')
  # Navegación real, con retorno a práctica.
  page.evaluate('location.hash="#ejercicios/9/libro-e-b9-area"')
  page.wait_for_function('location.hash==="#ejercicios/9/libro-e-b9-area"&&!!document.querySelector("aside.related-tools-v a")',timeout=8000)
  page.locator('aside[aria-label="Calculadoras del mismo bloque"] a').first.click()
  page.wait_for_selector('aside[aria-label="Ejercicios del mismo bloque"] a',timeout=8000)
  assert page.evaluate('location.hash.startsWith("#herramienta/")'),(w,'enlace a herramienta falló')
  page.locator('aside[aria-label="Ejercicios del mismo bloque"] a').first.click()
  page.wait_for_selector('#exercise-type',timeout=8000)
  assert page.evaluate('location.hash.startsWith("#ejercicios/9/")'),(w,'enlace de vuelta falló')
  # Focus en navegación principal, y protección de soluciones en impresión.
  page.evaluate('location.hash="#bloques"')
  page.wait_for_function('location.hash==="#bloques"&&document.activeElement?.id==="contenido-principal"',timeout=8000)
  page.locator('a.skip-to-content').focus()
  page.keyboard.press('Enter')
  assert page.evaluate('location.hash==="#bloques" && document.activeElement?.id==="contenido-principal"'),(w,'saltar al contenido alteró la ruta SPA')
  page.evaluate('location.hash="#ejercicios/9/libro-e-b9-area"')
  page.wait_for_selector('[data-action="print-exercise"]',timeout=8000)
  page.locator('[data-action="print-exercise"]').click()
  assert 'Resolución guiada' not in page.locator('#print-sheet').inner_text(),(w,'respuesta revelada')
  out=page.pdf(format='A4',print_background=True);(EVID/f'ejercicio_v_{w}.pdf').write_bytes(out)
  page.on('dialog',lambda dialog:dialog.accept())
  page.locator('[data-action="guide"]').click()
  page.locator('[data-action="print-exercise"]').click()
  assert 'Resolución guiada' in page.locator('#print-sheet').inner_text(),(w,'respuesta no visible en modo explicado')
  assert page.evaluate('window.__printCount')==2
  assert not errs,(w,errs)
  result.append({'ancho':w,'bloques_navegados':13,'calculadoras_navegadas':len(tool_ids),'bloques_ejercicios':13,'tipos_individuales':len(exercise_ids),'enlaces_bidi':True,'foco_teclado':True,'PDF_bytes':len(out),'sin_desbordamiento':True,'errores_JS':len(errs)})
  context.close()
 browser.close()
(EVID/'chromium_V.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps(result,ensure_ascii=False))
