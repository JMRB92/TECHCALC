"""Chromium real DOM inyectado en memoria. NO es HTTPS, instalación real de PWA ni lector de pantalla."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,re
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
shim='''<script>window.__cacheM=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__cacheM.get(k)??null,setItem:(k,v)=>window.__cacheM.set(k,String(v)),removeItem:k=>window.__cacheM.delete(k)}})</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
ids=['libro-or','libro-bcd','libro-serie-r','libro-d-fem','libro-d-liq-10','libro-d-tiempo-inicio','libro-e-b7-ratio','libro-e-b8-single-force-ideal','libro-e-b9-area','libro-f-b10-uni-luz','libro-f-b11-k-max','libro-f-b12-prony-peso','libro-f-b13-r-resistencia']
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  page=browser.new_page(viewport={'width':w,'height':920},is_mobile=w==390,has_touch=w==390)
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new')
  page.evaluate('location.hash="#ejercicios"')
  page.wait_for_selector('#exercise-type',timeout=8000)
  checked=[]
  for n,typ in enumerate(ids):
   page.locator('#exercise-type').select_option(typ)
   page.wait_for_selector('.evidencia-m',state='attached',timeout=10000)
   detail=page.locator('details.evidencia-l:not(.evidencia-n):not(.evidencia-o)');summary=detail.locator('summary')
   assert detail.count()==1,(w,typ)
   evidence_n=page.locator('.evidencia-n')
   assert evidence_n.count()==1,(w,typ,'falta ficha N')
   summary_n=evidence_n.locator('summary')
   summary_n.focus();assert summary_n.evaluate('(node)=>document.activeElement===node')
   page.keyboard.press('Enter');assert evidence_n.get_attribute('open') is not None
   assert 'no consta equivalencia literal individual' in evidence_n.inner_text().lower()
   summary.focus();assert summary.evaluate('(node)=>document.activeElement===node')
   page.keyboard.press('Enter');assert detail.get_attribute('open') is not None
   text=detail.inner_text()
   assert 'Cotejo M:' in text,(w,typ,text[:300])
   assert 'no se certifica coincidencia literal' in text.lower(),(w,typ)
   assert not page.evaluate('document.documentElement.scrollWidth>window.innerWidth+3'),(w,typ,'overflow')
   checked.append(typ)
   if n==0:page.screenshot(path=str(EVID/f'FICHA_N_{w}.png'),full_page=False)
  assert not errs,errs
  results.append({'anchura':w,'tipos_probados':len(checked),'ids':checked,'teclado_y_aria':'comprobado parcialmente','desbordamiento_horizontal':'no','errores_js':errs,'metodo':'Chromium real con módulos ES en memoria; no prueba de SW instalado'})
  page.close()
 browser.close()
(EVID/'PRUEBAS_NAVEGADOR_N.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps([{'ancho':r['anchura'],'tipos':r['tipos_probados'],'errores':len(r['errores_js'])} for r in results],ensure_ascii=False))
