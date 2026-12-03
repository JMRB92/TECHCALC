"""Prueba de aceptación de TECHCALC en HTTP real y caché PWA, Chromium.
No sustituye pruebas HTTPS públicas ni accesibilidad humana.
"""
from pathlib import Path
import http.server, json, socketserver, threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
    def log_message(self,*args):pass
class S(socketserver.TCPServer):allow_reuse_address=True
httpd=S(("127.0.0.1",0),H)
thread=threading.Thread(target=httpd.serve_forever,daemon=True);thread.start()
url="http://127.0.0.1:"+str(httpd.server_address[1])+"/"
result=[]
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(headless=True,executable_path="/usr/bin/chromium",args=["--no-sandbox","--disable-dev-shm-usage"])
  for width in (390,1440):
   ctx=browser.new_context(viewport={"width":width,"height":920},is_mobile=width==390,has_touch=width==390,accept_downloads=True)
   page=ctx.new_page()
   errors=[]
   page.on("pageerror",lambda e: errors.append(str(e)))
   page.goto(url,wait_until="load")
   page.wait_for_selector(".hero-new",timeout=20000)
   catalog=page.evaluate("""async () => {
    const m=await import('./js/catalog.js');
    return {blocks:m.BLOCKS.map(b=>b.id),tools:m.TOOLS.map(t=>t.id)}
   }""")
   assert len(catalog["blocks"])==13,catalog
   assert len(catalog["tools"])==60,catalog
   page_routes=["inicio","bloques","calculadoras","ejercicios","examen","favoritos","historial","ajustes","buscar","guardados"]
   for route in page_routes:
    page.evaluate("(r)=>location.hash='#'+r",route)
    page.wait_for_timeout(60)
    assert page.locator("#app").inner_text().strip(),(width,route,"pantalla vacía")
   checked=0
   for block in catalog["blocks"]:
    for sub in ("teoria","formulario","calculadoras"):
     route="bloque/"+str(block)+"/"+sub
     page.evaluate("(r)=>location.hash='#'+r",route)
     page.wait_for_timeout(40)
     assert page.locator("#app").inner_text().strip(),(width,route)
   for tool in catalog["tools"]:
    page.evaluate("(t)=>location.hash='#herramienta/'+t",tool)
    page.wait_for_selector("#calculator-form",timeout=10000)
    assert page.locator("#calculator-form [data-field], #calculator-form [data-problem-field]").count()>0,(width,tool,"formulario sin campos")
    page.locator("#calculator-form button[type=submit]").click()
    assert page.locator("#result-panel").count()==1,(width,tool,"no hay panel")
    checked+=1
   assert not errors,(width,errors)
   assert not page.evaluate("document.documentElement.scrollWidth>innerWidth+3"),(width,"desbordamiento horizontal")
   page.goto(url,wait_until="load")
   page.wait_for_function("navigator.serviceWorker.controller!==null",timeout=30000)
   registration=page.evaluate("""async () => {
    const reg=await navigator.serviceWorker.ready;
    return {scope:reg.scope,active:reg.active?.state}
   }""")
   assert registration["active"]=="activated",registration
   ctx.set_offline(True)
   page.reload(wait_until="load",timeout=15000)
   page.wait_for_selector(".hero-new",timeout=15000)
   page.evaluate("location.hash='#herramienta/ohm3'")
   page.wait_for_selector("#calculator-form",timeout=10000)
   page.locator("#calculator-form button[type=submit]").click()
   assert page.locator("#result-panel").count()==1
   ctx.set_offline(False)
   assert not errors,(width,errors)
   result.append({"width":width,"pages":len(page_routes),"block_views":len(catalog["blocks"])*3,"tool_forms":checked,"pwa_http_offline":True,"js_errors":len(errors)})
   ctx.close()
  browser.close()
finally:
 httpd.shutdown();httpd.server_close()
print(json.dumps(result,ensure_ascii=False))
