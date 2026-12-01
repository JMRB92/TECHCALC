"""Chromium DOM sobre módulos ES en memoria: busca, abre, imprime, restaura copia.
No equivale a instalar la PWA en HTTPS ni a navegar en servidor público."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'U';EVID.mkdir(parents=True,exist_ok=True)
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
  page=context.new_page();errs=[];dialogs=[];page.on('pageerror',lambda err: errs.append(str(err)))
  page.on('dialog',lambda dialog:(dialogs.append(dialog.message),dialog.accept()))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new',timeout=20000)
  page.locator('#home-q').fill('prony')
  page.locator('#home-search button[type="submit"]').click()
  page.wait_for_selector('.exercise-search-list',timeout=12000)
  links=page.locator('.exercise-search-link');assert links.count()>0,(w,'falta búsqueda por problemas')
  expected=links.first.get_attribute('href');links.first.click()
  page.wait_for_selector('#exercise-type',timeout=12000)
  assert page.evaluate('location.hash')=='#'+expected[1:],(w,'enlace no navegable')
  selected=page.locator('#exercise-type').input_value();assert selected==expected.split('/')[-1],(w,'tipo diferente')
  # Cambio desde un enlace profundo: no debe revertirse al tipo original.
  opts=page.locator('#exercise-type option').evaluate_all('(nodes)=>nodes.map(n=>n.value)')
  next_value=next(v for v in opts if v!=selected)
  page.locator('#exercise-type').select_option(next_value)
  assert page.locator('#exercise-type').input_value()==next_value,(w,'selector no persistente')
  assert page.evaluate('location.hash').endswith(next_value),(w,'ruta del selector no persistente')
  page.locator('[data-action="print-exercise"]').click()
  assert 'Resolución guiada' not in page.locator('#print-sheet').inner_text(),(w,'solución prematura')
  page.locator('[data-action="guide"]').click()
  page.locator('[data-action="print-exercise"]').click()
  assert 'Resolución guiada' in page.locator('#print-sheet').inner_text(),(w,'impresión sin solución autorizada')
  pdf=page.pdf(format='A4',print_background=True)
  (EVID/f'practica_{w}.pdf').write_bytes(pdf)
  # Restauración: validar copia de memoria y recuperar favoritos/historial.
  page.evaluate('location.hash="#ajustes"')
  page.wait_for_selector('#import-file',state='attached',timeout=10000)
  backup={'version':1,'favoritos':['ohm3'],'historial':[{'tool':'ohm3','form':{'U':'12','I':'2'},'value':'6','unit':'Ω','time':'2026-11-30T12:00:00Z'}],'recientes':['ohm3'],'ajustes':{'digits':5}}
  page.locator('#import-file').set_input_files({'name':'copia.json','mimeType':'application/json','buffer':json.dumps(backup).encode()})
  page.wait_for_function("JSON.parse(window.__tlocal.get('techcalc.v101.settings') || '{}').digits === 5",timeout=7000)
  assert 'Se restaurarán 1 cálculos y 1 favoritos' in ' '.join(dialogs),(w,'sin confirmación informada')
  # Archivo malformado: no debe alterar copia válida.
  page.locator('#import-file').set_input_files({'name':'mal.json','mimeType':'application/json','buffer':b'{"version":1,"favoritos":[],"historial":[{"tool":"x","form":{"a":{}}}],"recientes":[]}'})
  page.wait_for_selector('.toast',timeout=6000)
  assert page.evaluate("JSON.parse(window.__tlocal.get('techcalc.v101.settings')).digits") ==5,(w,'importación fallida alteró ajustes')
  page.evaluate('''() => {window.__tlocal.set('techcalc.v101.theme','"oscuro"');window.dispatchEvent(new StorageEvent('storage',{key:'techcalc.v101.theme',newValue:'"oscuro"'}));}''')
  assert page.locator('body').get_attribute('data-theme')=='oscuro',(w,'no se sincroniza tema entre pestañas')
  assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,'desborde horizontal')
  assert page.evaluate('window.__printCount')==2,(w,'imprimir no ejecuta')
  assert not errs,(w,errs)
  result={'ancho':w,'busqueda':True,'enlace_directo':True,'selector_actualiza_enlace':True,'copia_correcta':True,'copia_invalida_rechazada':True,'sincronizacion_tema':True,'PDF_bytes':len(pdf),'errores_JS':len(errs)}
  results.append(result);context.close()
 browser.close()
(EVID/'chromium_U.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(results,ensure_ascii=False))
