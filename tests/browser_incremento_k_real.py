"""Prueba local real por localhost si Chromium lo permite. No equivale a GitHub Pages público."""
from pathlib import Path
import http.server,threading,contextlib,json,sys,time
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
class H(http.server.SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(root),**kwargs)
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),H)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
res={'origen':url,'publico':False,'publicacion_verificada':False,'no_equivale_a_PWA_https_publica':True}
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--no-proxy-server'])
  context=browser.new_context(viewport={'width':390,'height':844},service_workers='allow',accept_downloads=True)
  page=context.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  try:
   page.goto(url,wait_until='domcontentloaded',timeout=12000)
   res['http']='CARGA_OK';res['title']=page.title()
   page.wait_for_selector('.hero-new',timeout=6000)
   res['ui']='OK'
   page.evaluate("localStorage.setItem('techcalc.v101.stress_K',JSON.stringify({uno:1}))")
   page.reload();page.wait_for_selector('.hero-new',timeout=6000)
   res['persistencia_reinicio_tab']=page.evaluate("JSON.parse(localStorage.getItem('techcalc.v101.stress_K')).uno===1")
   sw=page.evaluate('''async()=>{ if(!('serviceWorker' in navigator))return {supported:false};const r=await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready;return {supported:true,active:r.active?.state,scope:r.scope}}''')
   res['service_worker']=sw
   page.reload();page.wait_for_selector('.hero-new',timeout=6000)
   res['controlada_por_sw']=page.evaluate('Boolean(navigator.serviceWorker.controller)')
   cachekeys=page.evaluate('caches.keys()');res['caches']=cachekeys
   page.context.set_offline(True)
   page.reload(wait_until='domcontentloaded',timeout=10000)
   res['navegacion_sin_red']=page.locator('.hero-new').count()>0
   page.context.set_offline(False)
   res['errores_js']=errs
  except Exception as e:
   res['fallo_entorno_o_navegador']=str(e)[:450]
  context.close();browser.close()
finally:
 server.shutdown()
(root/'evidencias/K').mkdir(parents=True,exist_ok=True)
(root/'evidencias/K/PRUEBAS_HTTP_LOCAL_K.json').write_text(json.dumps(res,ensure_ascii=False,indent=2))
print(json.dumps(res,ensure_ascii=False,indent=2))
