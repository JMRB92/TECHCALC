"""Chromium ESM en memoria. Comprueba diagramas impresos, examen y recuperación; NO PWA HTTPS."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64, json, re
import fitz
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'Z';EVID.mkdir(parents=True,exist_ok=True)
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
 for w in (390,1440):
  context=browser.new_context(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390,accept_downloads=True)
  page=context.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero-new')
  # Ejercicio original con figura de motor, impresión de práctica antes de revelar
  page.evaluate('location.hash="#ejercicios/12/libro-f-b12-prony-peso"')
  page.wait_for_selector('[data-action="print-exercise"]',timeout=15000)
  page.locator('[data-action="print-exercise"]').click()
  paper=page.locator('#print-sheet');assert paper.locator('svg.exercise-svg').count()>=1,(w,'falta esquema del ejercicio')
  assert paper.locator('.exercise-print-solution').count()==0,(w,'solución prematura')
  assert paper.locator('.exercise-figure figcaption').count()>=1
  assert paper.locator('svg.exercise-svg[role="img"][aria-label]').count()>=1
  page_pdf=page.pdf(format='A4',print_background=True)
  (EVID/f'practica_Z_{w}.pdf').write_bytes(page_pdf)
  pdf=fitz.open(stream=page_pdf,filetype='pdf');pages_ex=len(pdf);assert pages_ex>=1
  pix=pdf[0].get_pixmap(matrix=fitz.Matrix(1,1),alpha=False)
  assert pix.width>500 and pix.height>750
  pdf.close()
  # Imprimir examen sin soluciones; se incluyen los esquemas didácticos propios
  page.evaluate('location.hash="#examen"');page.wait_for_selector('[data-action="exam-start"]')
  page.select_option('#exam-count','5')
  page.locator('[data-action="exam-start"]').click();page.wait_for_selector('#exam-form')
  page.locator('[data-action="exam-print"]').click()
  assert paper.locator('.exam-print-question').count()==5
  assert paper.locator('svg.exercise-svg').count()>=1,(w,'examen sin esquemas')
  assert 'Solución:' not in paper.inner_text(),(w,'soluciones prematuras')
  exam_pdf=page.pdf(format='A4',print_background=True)
  (EVID/f'examen_Z_{w}.pdf').write_bytes(exam_pdf)
  ep=fitz.open(stream=exam_pdf,filetype='pdf');pages_exam=len(ep);ep.close()
  assert 1<=pages_exam<=12,(w,pages_exam)
  # Backup incompatibilidad top-level. Inspección antes de confirmar: no toca datos.
  page.evaluate('location.hash="#ajustes"');page.wait_for_selector('#import-file',state='attached')
  page.evaluate('window.__tlocal.set("techcalc.v101.history", "[]")')
  invalid={'version':1,'favoritos':[],'historial':[],'recientes':[],'ajustes':{'digits':3},'informacionNueva':['dato ajeno']}
  page.locator('#import-file').set_input_files({'name':'copia-incompatible.json','mimeType':'application/json','buffer':json.dumps(invalid).encode('utf-8')})
  page.wait_for_function('document.querySelector(".toast")?.textContent?.includes("secciones desconocidas")')
  assert page.evaluate('window.__tlocal.get("techcalc.v101.history")')=='[]'
  page.on('dialog',lambda dialog:dialog.accept())
  valid={'version':1,'favoritos':['ohm3'],'historial':[{'tool':'ohm3','form':{'U':'12'},'value':'12'}],'recientes':['ohm3'],'ajustes':{'digits':4}}
  page.locator('#import-file').set_input_files({'name':'copia-valida.json','mimeType':'application/json','buffer':json.dumps(valid).encode()})
  page.wait_for_function('JSON.parse(window.__tlocal.get("techcalc.v101.history")||"[]").length===1')
  assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,'desborde')
  assert not errors,(w,errors)
  results.append(dict(width=w,diagram_exercise=True,diagram_exam=True,exam_questions=5,practice_pages=pages_ex,exam_pages=pages_exam,backup_invalid_rejected=True,backup_valid_imported=True,js_errors=0))
  context.close()
 browser.close()
(EVID/'chromium_Z.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
print(json.dumps(results,ensure_ascii=False))
