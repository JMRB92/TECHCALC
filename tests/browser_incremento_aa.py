"""Chromium real con importmap de módulos en memoria; NO valida HTTPS/PWA ni NVDA."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
import fitz
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'AA';EVID.mkdir(parents=True,exist_ok=True)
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
  page.on('dialog',lambda dialog:dialog.accept())
  page.set_content(html,wait_until='load');page.wait_for_selector('.hero-new',timeout=20000)
  page.evaluate('location.hash="#ejercicios/4"');page.wait_for_selector('#exercise-collection',timeout=10000)
  page.select_option('#exercise-collection','repositorio')  # semilla original divisible por 4
  # Estudio original de motor y los dos circuitos: explicación independiente en la app.
  for block,kind,fragment in [
   (4,'libro-d-raiz13','CONTRASTE CON LA RESOLUCIÓN IMPRESA'),
   (13,'libro-f-b13-rl-potencia-activa','COMPROBACIÓN FÍSICA SIN REDONDEO'),
   (13,'libro-f-b13-rc-potencia-activa','COMPROBACIÓN FÍSICA SIN REDONDEO')]:
   page.evaluate("route=>location.hash='#ejercicios/'+route[0]+'/'+route[1]",[block,kind])
   page.wait_for_function("route=>document.querySelector('#exercise-type')?.value===route[1]",arg=[block,kind],timeout=15000)
   page.locator('[data-action="guide"]').click()
   
   
   try: page.wait_for_function("needle=>Array.from(document.querySelectorAll('.step')).some(el=>el.textContent.includes(needle))",arg=fragment,timeout=3500)
   except Exception as e:
    print('DEBUG_KIND',w,kind,'steps',page.locator('.step').count(),'guided',page.locator('[data-action=guide]').inner_text(),'matches',page.locator('.step').all_inner_texts()[-3:]);raise
   assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(w,kind,'desborde')
   if kind.endswith('rc-potencia-activa'):
    page.locator('[data-action="print-exercise"]').click()
    assert fragment in page.locator('#print-sheet').inner_text()
    paper=page.pdf(format='A4',print_background=True)
    (EVID/f'circuito_rc_aa_{w}.pdf').write_bytes(paper)
    d=fitz.open(stream=paper,filetype='pdf');pages=len(d);d.close()
    assert 1<=pages<=4,(w,pages)
  # Gráfico físico accesible del capítulo de CA.
  page.evaluate('location.hash="#bloque/13/teoria"')
  page.wait_for_selector('.page-title',timeout=10000)
  assert 'capacitivo' in page.locator('main').inner_text().lower()
  # Copia de seguridad con tema, restauración y copia anterior sin tema.
  page.evaluate('location.hash="#ajustes"');page.wait_for_selector('#import-file',state='attached',timeout=10000)
  page.evaluate('window.__tlocal.set("techcalc.v101.theme",JSON.stringify("claro"))')
  data={'version':1,'favoritos':['ohm3'],'historial':[{'tool':'ohm3','form':{'U':'12'},'value':'12'}],'recientes':['ohm3'],'ajustes':{'digits':4},'tema':'oscuro'}
  page.locator('#import-file').set_input_files({'name':'respaldo-aa.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
  page.wait_for_function('window.__tlocal.get("techcalc.v101.theme")==="\\\"oscuro\\\""',timeout=7000)
  assert page.evaluate('document.body.dataset.theme')=='oscuro',(w,'tema no sincronizado')
  assert page.evaluate('JSON.parse(window.__tlocal.get("techcalc.v101.history")||"[]").length')==1
  assert not errors,(w,errors)
  results.append(dict(width=w,motor_imprecisiones=True,rl_rc_modelos=True,teoria_signos=True,tema_restablecido=True,historial_restablecido=True,pdf_rc_paginas=pages,js_errors=0))
  context.close()
 browser.close()
(EVID/'chromium_AA.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps(results,ensure_ascii=False))
