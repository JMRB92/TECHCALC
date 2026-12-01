"""Pruebas reales de interacción Chromium sobre documento en memoria.
No equivale a PWA en HTTPS/Pages. Pruebas de PDF generadas desde print CSS.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,re,json,fitz
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'N';EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(ROOT/"css/styles.css").read_text()}</style>')
imports={}
for f in (ROOT/'js').glob('*.js'):
 txt=f.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+f.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>window.__cacheI=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__cacheI.get(k)??null,setItem:(k,v)=>window.__cacheI.set(k,String(v)),removeItem:k=>window.__cacheI.delete(k)}});window.print=()=>{window.__printedI=true};</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
res=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  page=browser.new_page(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390,accept_downloads=True)
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new')
  page.evaluate('location.hash="#herramienta/ohm3"')
  page.wait_for_selector('#calculator-form')
  assert page.locator('#calculator-form [data-field]').count()>0
  page.locator('#calculator-form button').first.click()
  page.wait_for_selector('.result-value')
  assert page.locator('.result-value').is_visible()
  page.locator('[data-action="save-result"]').click()
  assert len(page.evaluate('[...window.__cacheI.keys()].filter(k=>k.includes("history"))'))>=1
  page.locator('[data-action="print-result"]').click()
  assert page.evaluate('window.__printedI===true')
  assert page.locator('#print-sheet .print-head').count()==1
  pdf=page.pdf(format='A4',print_background=True)
  out=EVID/f'IMPRESION_PDF_OHM_{w}.pdf';out.write_bytes(pdf)
  doc=fitz.open(stream=pdf,filetype='pdf');pages=len(doc);extracted=' '.join(p.get_text() for p in doc)
  assert pages>=1 and 'TECHCALC' in extracted and 'Resolución explicada' in extracted,(pages,extracted[:400])
  assert 'fuera del dominio' not in extracted
  page.evaluate('location.hash="#ajustes"');page.wait_for_selector('#settings-digits')
  page.locator('#settings-digits').select_option('5')
  assert page.evaluate('JSON.parse(localStorage.getItem("techcalc.v101.settings")).digits')==5
  with page.expect_download() as info:
   page.locator('[data-action="backup"]').click()
  dl=info.value;out_json=EVID/f'COPIA_TEST_{w}.json';dl.save_as(str(out_json));obj=json.loads(out_json.read_text());assert obj['ajustes']['digits']==5 and len(obj['historial'])>=1
  page.evaluate('location.hash="#historial"');page.wait_for_selector('.page-title')
  assert page.locator('[data-action="load-history"]').count()>0
  assert not errs,errs
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth+2')
  res.append({'ancho':w,'calculo':'ok','historial':'ok','backup':'ok','impresion_pdf':f'{pages} páginas','errores_js':errs})
  page.screenshot(path=str(EVID/f'INTERFAZ_ULTIMA_RUTA_{w}.png'))
  page.close()
 browser.close()
(EVID/'PRUEBAS_FUNCIONALES_N.json').write_text(json.dumps(res,indent=2,ensure_ascii=False),encoding='utf-8')
print(json.dumps(res,indent=2,ensure_ascii=False))
