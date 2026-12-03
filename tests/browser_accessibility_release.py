"""Accesibilidad básica E2E. No sustituye evaluación humana WCAG/NVDA.
Comprueba rutas y controles con un servidor HTTP local, no HTML en memoria.
"""
from pathlib import Path
import http.server, json, socketserver, threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class Handler(http.server.SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
 def log_message(self,*args):pass
class Server(socketserver.TCPServer):allow_reuse_address=True
httpd=Server(("127.0.0.1",0),Handler)
threading.Thread(target=httpd.serve_forever,daemon=True).start()
url="http://127.0.0.1:"+str(httpd.server_address[1])+"/"
result=[]
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(headless=True,executable_path="/usr/bin/chromium",args=["--no-sandbox","--disable-dev-shm-usage"])
  for width in (390,1440):
   ctx=browser.new_context(viewport={"width":width,"height":920},is_mobile=width==390,has_touch=width==390)
   page=ctx.new_page()
   errors=[]
   page.on("pageerror",lambda e: errors.append(str(e)))
   page.goto(url)
   page.wait_for_selector(".hero-new")
   routes=["inicio","bloques","calculadoras","ejercicios","examen","historial","ajustes","herramienta/ohm3","bloque/5/teoria","buscar"]
   unlabeled=[]
   for route in routes:
    page.evaluate("(r)=>location.hash='#'+r",route)
    page.wait_for_selector("main#contenido-principal",timeout=12000)
    assert page.locator("main#contenido-principal h1").count()>0,(width,route,"sin título h1")
    assert page.locator(".skip-to-content[href='#contenido-principal']").count()==1,(width,route,"sin salto accesible")
    assert page.locator("nav[aria-label='Navegación principal']").count()==1,(width,route,"sin navegación etiquetada")
    issues=page.evaluate("""() => [...document.querySelectorAll('main input:not([type="hidden"]),main textarea,main select')].filter(el=>!el.disabled).filter(el=>{
      if(el.getAttribute('aria-label')?.trim()||el.getAttribute('aria-labelledby')?.trim())return false;
      if(el.id&&document.querySelector('label[for="'+CSS.escape(el.id)+'"]'))return false;
      if(el.closest('label'))return false;
      return true;
    }).map(el=>({tag:el.tagName,id:el.id,html:el.outerHTML.slice(0,180)}))""")
    for item in issues: unlabeled.append({"route":route,**item})
   page.evaluate("location.hash='#inicio'")
   page.wait_for_selector(".skip-to-content")
   page.evaluate("document.body.tabIndex=-1;document.body.focus()")
   page.keyboard.press("Tab")
   assert page.evaluate("document.activeElement?.classList.contains('skip-to-content')"),(width,"primer tab no lleva a salto")
   page.keyboard.press("Enter")
   assert page.evaluate("document.activeElement?.id")== "contenido-principal",(width,"saltar al contenido no enfoca main")
   assert not errors,(width,errors)
   assert not unlabeled,(width,unlabeled[:20])
   result.append({"width":width,"routes":len(routes),"inputs_sin_etiqueta":0,"salto_teclado":True,"errores_js":0})
   ctx.close()
  browser.close()
finally:
 httpd.shutdown();httpd.server_close()
print(json.dumps(result,ensure_ascii=False))
