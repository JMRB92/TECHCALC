"""Prueba HTTP Chromium móvil y escritorio del modo multivariable, sin publicar."""
from pathlib import Path
import http.server, json, socketserver, threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*a,**k):super().__init__(*a,directory=str(ROOT),**k)
    def log_message(self,*a):pass
class S(socketserver.TCPServer):allow_reuse_address=True
httpd=S(("127.0.0.1",0),H)
thread=threading.Thread(target=httpd.serve_forever,daemon=True);thread.start()
url="http://127.0.0.1:"+str(httpd.server_address[1])+"/"
reports=[]
def fill(page,values):
    for k,v in values.items():
        page.locator('[data-problem-field="'+k+'"]').fill(str(v))
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(headless=True,executable_path="/usr/bin/chromium",args=["--no-sandbox","--disable-dev-shm-usage"])
  for width in (390,1440):
   ctx=browser.new_context(viewport={"width":width,"height":920},is_mobile=width==390,has_touch=width==390)
   page=ctx.new_page()
   errors=[]
   page.on("pageerror",lambda e: errors.append(str(e)))
   page.goto(url,wait_until="load")
   catalog=page.evaluate("""async () => {
    const {TOOLS}=await import('./js/catalog.js');
    const {supportsProblemMode}=await import('./js/problem-solver.js');
    return TOOLS.map(t=>[t.id,supportsProblemMode(t.id)]);
   }""")
   assert len(catalog)==60,catalog
   assert all(x[1] for x in catalog),[x for x in catalog if not x[1]]
   for id,available in catalog:
    page.goto(url+"#herramienta/"+id,wait_until="load")
    page.wait_for_selector("#calculator-form",timeout=12000)
    page.locator('[data-action="toggle-problem"][data-mode="problem"]').click()
    page.wait_for_selector("#calculator-form [data-problem-field]")
    fields=page.locator("#calculator-form [data-problem-field]").count()
    assert fields>0,(width,id)
    assert page.locator("#calculator-form [data-problem-target]").count()==fields,(width,id,"checklists")
    tick=page.locator("#calculator-form .problem-tick").first
   box=tick.bounding_box()
   assert box and 14<=box["width"]<=18 and 14<=box["height"]<=18,(width,id,"checkbox demasiado grande",box)
   label=page.locator("#calculator-form .problem-target-label").first
   lbox=label.bounding_box()
   assert lbox and lbox["height"]<38,(width,id,"texto y casilla separados",lbox)
   assert not page.evaluate("document.documentElement.scrollWidth>innerWidth+3"),(width,id,"horizontal overflow")
   page.goto(url+"#herramienta/cilindro8",wait_until="load")
   page.locator('[data-action="load-problem-example"]').click()
   assert page.locator('[data-problem-field="D"]').input_value()=="30"
   assert page.locator('[data-problem-field="D"]').evaluate("(el)=>el.closest('.problem-variable').classList.contains('is-valid')")
   page.locator('[data-problem-field="D"]').fill("texto")
   assert not page.locator('[data-problem-field="D"]').evaluate("(el)=>el.closest('.problem-variable').classList.contains('is-valid')")
   page.locator('[data-problem-field="D"]').fill("30")
   assert page.locator('[data-problem-field="D"]').evaluate("(el)=>el.closest('.problem-variable').classList.contains('is-valid')")
   page.locator('[data-problem-target="D"]').evaluate("(el)=>el.closest('label').click()")
   assert page.locator('[data-problem-field="D"]').input_value()==""
   assert not page.locator('[data-problem-field="D"]').evaluate("(el)=>el.closest('.problem-variable').classList.contains('is-valid')")
   page.goto(url+"#herramienta/cilindro8",wait_until="load")
   assert page.locator('[data-validation-version="av-20261204"]').count()==1,(width,"código AT no cargado")
   assert page.evaluate("document.querySelector('script[type=module]').src.includes('ax-20261204')"),(width,"JS sin versión")
   assert page.evaluate("document.querySelector('link[rel=stylesheet]').href.includes('ax-20261204')"),(width,"CSS sin versión")
   fill(page,{"D":"56","d":"56","A":"56","Ar":"56"})
   for key in ("D","d","A","Ar"):
    field=page.locator('[data-problem-field="'+key+'"]')
    assert field.evaluate("(el)=>el.closest('.problem-variable').classList.contains('is-invalid')"),(width,key,"no aparece rojo")
    assert field.get_attribute("aria-invalid")=="true",(width,key,"aria-invalid")
    assert field.evaluate("(el)=>getComputedStyle(el).borderTopColor") in ("rgb(195, 50, 67)","rgb(255, 127, 142)"),(width,key,"borde no rojo")
   page.locator("#calculator-form button[type=submit]").click()
   assert page.locator('[data-problem-field="d"]').evaluate("(el)=>el.closest('.problem-variable').classList.contains('is-invalid')"),(width,"rojo debe continuar tras calcular")
   page.locator('[data-problem-field="d"]').fill("10")
   page.locator('[data-problem-field="A"]').fill("2463.0086404143976")
   page.locator('[data-problem-field="Ar"]').fill("2384.4688240746525")
   for key in ("D","d","A","Ar"):
    field=page.locator('[data-problem-field="'+key+'"]')
    assert not field.evaluate("(el)=>el.closest('.problem-variable').classList.contains('is-invalid')"),(width,key,"no se limpia rojo")
   page.goto(url+"#herramienta/ohm3",wait_until="load")
   page.locator('[data-mode="problem"]').click()
   fill(page,{"U":12,"R":6,"t":10})
   page.locator('[data-problem-target="I"]').evaluate("(el)=>el.closest('label').click()")
   page.locator("#calculator-form button[type=submit]").click()
   page.wait_for_selector("#result-panel .result-value",timeout=10000)
   assert "2" in page.locator("#result-panel .result-value").inner_text()
   assert page.locator('[data-action="show-solution"]').is_visible()
   page.locator('[data-action="show-solution"]').click()
   assert page.locator('#solution-details').is_visible()
   assert page.locator('#solution-details').evaluate('(el)=>document.activeElement===el')
   assert "Fórmula general" in page.locator("#result-panel").inner_text()
   assert "Despeje de la incógnita" in page.locator("#result-panel").inner_text()
   assert "Sustitución numérica" in page.locator("#result-panel").inner_text()
   assert "Intensidad" in page.locator("#result-panel").inner_text()
   page.locator('[data-action="save-result"]').click()
   page.goto(url+"#historial",wait_until="load")
   page.wait_for_selector('[data-action="load-history"]')
   page.locator('[data-action="load-history"]').first.click()
   page.wait_for_selector('#calculator-form [data-problem-field="U"]')
   assert page.locator('[data-problem-field="U"]').input_value()=="12"
   page.goto(url+"#herramienta/bases",wait_until="load")
   page.locator('[data-mode="problem"]').click()
   fill(page,{"number":"173","from":"10","to":"2"})
   page.locator("#calculator-form button[type=submit]").click()
   assert "10101101" in page.locator("#result-panel").inner_text()
   page.goto(url+"#herramienta/gates",wait_until="load")
   page.locator('[data-mode="problem"]').click()
   page.locator('[data-problem-variant]').select_option('OR')
   fill(page,{"A":"1","Y":"1"})
   page.locator("#calculator-form button[type=submit]").click()
   assert "Sin determinar" in page.locator("#result-panel").inner_text()
   page.goto(url+"#herramienta/rlc13",wait_until="load")
   page.locator('[data-mode="problem"]').click()
   page.locator('[data-problem-variant]').select_option("RL")
   fill(page,{"U":"230","R":"20","f":"50","L":"100"})
   page.locator("#calculator-form button[type=submit]").click()
   assert "módulo de impedancia" in page.locator("#result-panel").inner_text().lower(),page.locator("#result-panel").inner_text()
   page.goto(url+"#ejercicios/3",wait_until="load")
   page.wait_for_selector('[data-action="guide"]')
   page.locator('[data-action="guide"]').click()
   page.wait_for_selector('.practice-pedagogy',timeout=10000)
   assert page.locator('.practice-pedagogy').is_visible(),(width,"sin desarrollo en ejercicios")
   assert page.locator('.practice-pedagogy').evaluate('(el)=>document.activeElement===el'),(width,"no se enfoca desarrollo")
   assert not errors,(width,errors)
   reports.append({"viewport":width,"forms_checked":len(catalog),"js_errors":len(errors),"functional_cases":4})
   ctx.close()
  browser.close()
finally:
 httpd.shutdown();httpd.server_close()
print(json.dumps(reports,ensure_ascii=False))
