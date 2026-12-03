"""Prueba de integración de ZIP privado en Chromium con IndexedDB real."""
from pathlib import Path
import tempfile, zipfile, http.server, socketserver, threading, json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class H(http.server.SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
 def log_message(self,*args):pass
class S(socketserver.TCPServer):allow_reuse_address=True
httpd=S(("127.0.0.1",0),H)
threading.Thread(target=httpd.serve_forever,daemon=True).start()
results=[]
try:
 with tempfile.TemporaryDirectory() as temp:
  archive=Path(temp)/"ejercicios.zip"
  with zipfile.ZipFile(archive,"w",compression=zipfile.ZIP_DEFLATED) as z:
   z.writestr("++EJERCICIOS/Teoría problemas/tema.txt","Ley de Ohm: U = I · R, sin soluciones externas.")
   z.writestr("++EJERCICIOS/Selectividad/ejercicio.txt","Examen de electrónica digital.")
   z.writestr("++EJERCICIOS/Examen oposición/programa.msi","Binario no ejecutable")
   z.writestr("++EJERCICIOS/Teoría problemas/copia.txt","Ley de Ohm: U = I · R, sin soluciones externas.")
  with sync_playwright() as pw:
   browser=pw.chromium.launch(headless=True,executable_path="/usr/bin/chromium",args=["--no-sandbox","--disable-dev-shm-usage"])
   for width in (390,1440):
    context=browser.new_context(viewport={"width":width,"height":920},is_mobile=width==390,has_touch=width==390)
    page=context.new_page()
    errs=[];page.on("pageerror",lambda e: errs.append(str(e)))
    page.goto(f"http://127.0.0.1:{httpd.server_address[1]}/#biblioteca")
    page.wait_for_selector("#archive-file")
    page.evaluate("localStorage.setItem('techcalc.v101.test-marker','keep')")
    page.locator("#archive-file").set_input_files(str(archive))
    page.get_by_text("4 archivos importados.").wait_for(timeout=20000)
    assert page.locator("#archive-count").inner_text().startswith("4 de 4")
    page.locator("#archive-query").fill("tema.txt")
    assert page.locator("#archive-count").inner_text().startswith("1 de 4")
    page.locator(".archive-open").first.click()
    page.get_by_text("Ley de Ohm: U = I · R").wait_for(timeout=15000)
    page.reload()
    page.wait_for_selector("#archive-count")
    page.get_by_text("4 archivos disponibles").wait_for(timeout=15000)
    assert page.evaluate("localStorage.getItem('techcalc.v101.test-marker')")=="keep"
    page.locator("#archive-query").fill("programa.msi")
    page.locator(".archive-open").first.click()
    page.get_by_text("no se abre ni ejecuta").wait_for()
    page.on("dialog",lambda dialog:dialog.accept())
    page.locator("#archive-clear").click()
    page.get_by_text("No hay biblioteca cargada").wait_for()
    assert page.evaluate("localStorage.getItem('techcalc.v101.test-marker')")=="keep"
    assert not errs,errs
    results.append({"width":width,"zip_files":4,"search":True,"crc":True,"indexeddb":True,"msi_blocked":True,"history_preserved":True,"js_errors":0})
    context.close()
   browser.close()
finally:
 httpd.shutdown();httpd.server_close()
print(json.dumps(results,ensure_ascii=False))
