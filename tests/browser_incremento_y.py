"""Prueba de integración en Chromium con ESM en memoria. No certifica PWA HTTPS."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'Y';EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>', '', html)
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
  ctx=browser.new_context(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390,accept_downloads=True)
  page=ctx.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero-new')
  # Un control de historial antiguo no puede borrar bytes que cambiaron en otra pestaña.
  valid=json.dumps([{'tool':'ohm3','form':{'U':'12','I':'2'},'value':'6','unit':'V','time':'2026-11-30T12:00:00Z'}])
  page.evaluate('raw=>window.__tlocal.set("techcalc.v101.history",raw)',valid)
  page.evaluate('location.hash="#historial"');page.wait_for_selector('[data-action="clear-history"]')
  bad='[{broken'
  page.evaluate('raw=>window.__tlocal.set("techcalc.v101.history",raw)',bad)
  page.locator('[data-action="clear-history"]').click()
  page.wait_for_function('document.querySelector(".toast")?.textContent?.includes("No se puede vaciar un historial dañado")')
  assert page.evaluate('window.__tlocal.get("techcalc.v101.history")')==bad
  # Una copia con ajustes ajenos a la versión 1 no puede causar pérdida de configuración.
  page.evaluate('location.hash="#ajustes"');page.wait_for_selector('#import-file',state='attached')
  invalid={'version':1,'favoritos':[],'historial':[],'recientes':[],'ajustes':{'digits':3,'configuracionExterna':'dato-protegido'}}
  page.locator('#import-file').set_input_files({'name':'respaldo-incompatible.json','mimeType':'application/json','buffer':json.dumps(invalid).encode()})
  page.wait_for_function('document.querySelector(".toast")?.textContent?.includes("ajustes desconocidos")')
  assert page.evaluate('window.__tlocal.get("techcalc.v101.history")')==bad
  # Una restauración explícita de copia válida continúa permitida.
  page.on('dialog',lambda dialog:dialog.accept())
  valid_copy={'version':1,'favoritos':['ohm3'],'historial':[{'tool':'ohm3','form':{'U':'12','R':'4'},'value':'3'}],'recientes':['ohm3'],'ajustes':{'digits':4}}
  page.locator('#import-file').set_input_files({'name':'respaldo.json','mimeType':'application/json','buffer':json.dumps(valid_copy).encode()})
  page.wait_for_function('document.querySelector(".toast")?.textContent?.includes("Copia de seguridad restaurada")')
  assert len(json.loads(page.evaluate('window.__tlocal.get("techcalc.v101.history")')))==1
  # Borrado voluntario explícito: se solicita confirmación y se guarda correctamente.
  page.evaluate('location.hash="#historial"');page.wait_for_selector('[data-action="clear-history"]')
  page.locator('[data-action="clear-history"]').click()
  page.wait_for_function('window.__tlocal.get("techcalc.v101.history")==="[]"')
  # Exámenes del banco original: cinco preguntas, corrección conjunta y sin fuga previa.
  page.evaluate('location.hash="#examen"')
  page.wait_for_selector('[data-action="exam-start"]')
  page.select_option('#exam-count','5')
  page.locator('[data-action="exam-start"]').click()
  page.wait_for_selector('#exam-form')
  assert page.locator('[data-exam-answer]').count()==5,(w,'examen incompleto')
  assert page.locator('.exam-solution').count()==0,(w,'soluciones mostradas antes de corregir')
  page.locator('[data-exam-answer]').first.fill('0')
  page.locator('#exam-form button[type=submit]').click()
  page.wait_for_selector('#exam-summary')
  assert 'Resultado:' in page.locator('#exam-summary').inner_text()
  assert page.locator('.exam-solution').count()==5,(w,'faltan correcciones')
  page.locator('[data-action="exam-print"]').click()
  assert page.evaluate('window.__printCount')==1
  exam_pdf=page.pdf(format='A4',print_background=True)
  (EVID/f'examen_Y_{w}.pdf').write_bytes(exam_pdf)
  page.locator('[data-action="exam-new"]').click()
  page.wait_for_selector('[data-action="exam-start"]')
  assert page.locator('.exam-solution').count()==0
  # El modelo conserva impresión y navegación en dos anchos.
  page.evaluate('location.hash="#herramienta/ohm3"')
  page.wait_for_selector('#calculator-form button[type=submit]')
  page.locator('#calculator-form button[type=submit]').click()
  page.wait_for_selector('[data-action="print-result"]')
  page.locator('[data-action="print-result"]').click();assert page.evaluate('window.__printCount')==2
  pdf=page.pdf(format='A4',print_background=True)
  (EVID/f'calculo_Y_{w}.pdf').write_bytes(pdf)
  assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,'desborde horizontal')
  assert not errors,(w,errors)
  results.append({'anchura':w,'borrado_obsoleto_bloqueado':True,'copia_incompatible_rechazada':True,'copia_valida_restaurada':True,'borrado_voluntario':True,'impresion_A4_bytes':len(pdf),'examen_PDF_bytes':len(exam_pdf),'examen_5_preguntas':True,'errores_JS':len(errors)})
  ctx.close()
 browser.close()
(EVID/'chromium_Y.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(results,ensure_ascii=False))
