"""Chromium e2e AE. ES modules en memoria, NO acredita HTTPS/PWA instalada."""
from pathlib import Path
import base64,json,re
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parents[1]
EVID=Path('/mnt/data/TECHCALC_FINAL_browser');EVID.mkdir(exist_ok=True)
html=(P/'index.html').read_text('utf8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(P/"css/styles.css").read_text()}</style>')
imports={}
for f in (P/'js').glob('*.js'):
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
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new',timeout=20000)
  page.evaluate('location.hash="#ejercicios/4/libro-d-corriente-n"')
  page.wait_for_function("document.querySelector('#exercise-type')?.value==='libro-d-corriente-n'",timeout=15000)
  page.locator('#exercise-collection').select_option('repositorio')
  assert page.locator('.evidencia-ad').count()==1
  assert '726,666' not in page.locator('.evidencia-ad').inner_text()
  page.locator('[data-action="practice-mode"][data-mode="aprender"]').click()
  page.locator('.evidencia-ad summary').click()
  assert '726,666' in page.locator('.evidencia-ad').inner_text(),page.locator('.evidencia-ad').inner_text()[-800:]
  txt=page.locator('.evidencia-ad').inner_text()
  assert '10,6' in txt and '1 V por escobilla' in txt,txt[-400:]
  # comprobar la impresión en la app real
  page.locator('[data-action="print-exercise"]').click()
  assert page.evaluate('window.__printCount')==1
  sheet=page.locator('#print-sheet').inner_text()
  assert '726,666' in sheet and '10,6' in sheet
  pdf=page.pdf(format='A4',print_background=True)
  out=EVID/f'AE_motor_bifurcacion_{w}.pdf';out.write_bytes(pdf)
  # calculadora real: suma de escobillas debe interpretarse como total
  page.evaluate('location.hash="#herramienta/arranque4"')
  page.wait_for_selector('#calculator-form',timeout=12000)
  fields=page.locator('#calculator-form [data-field]').evaluate_all('(nodes)=>nodes.map(x=>x.dataset.field)')
  assert 'brush' in fields,fields
  assert 'TOTAL' in page.locator('#calculator-form').inner_text()
  for field,val in {'U':'220','R':'0,3','brush':'2','maxI':'20'}.items():
   page.locator(f'#calculator-form [data-field="{field}"]').fill(val)
  page.locator('#calculator-form button[type=submit]').click()
  page.wait_for_selector('.result-panel, .result-card, .result-box',timeout=15000)
  output=page.locator('body').inner_text()
  assert '10,6' in output,output[-800:]
  assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,'desborde horizontal')
  assert not errs,errs
  results.append({'anchura':w,'modelo_2V_escobillas':True,'tabla_revelacion':True,'impresion':True,'calculadora_arranque':True,'errores_js':0,'bytes_pdf':len(pdf)})
  page.close()
 browser.close()
(EVID/'chromium_AE.json').write_text(json.dumps(results,indent=2,ensure_ascii=False),encoding='utf8')
print(json.dumps(results,ensure_ascii=False))
