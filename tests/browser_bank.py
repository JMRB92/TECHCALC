"""Prueba end-to-end del prototipo Banco de Ejercicios, móvil y escritorio."""
from pathlib import Path
import http.server, threading, socketserver, json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class Handler(http.server.SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
 def log_message(self,*a):pass
class Server(socketserver.TCPServer):allow_reuse_address=True
httpd=Server(("127.0.0.1",0),Handler)
threading.Thread(target=httpd.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{httpd.server_address[1]}/"
results=[]
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(headless=True,executable_path="/usr/bin/chromium",args=["--no-sandbox","--disable-dev-shm-usage"])
  for width in [390,1440]:
   context=browser.new_context(viewport={"width":width,"height":920},is_mobile=width==390,has_touch=width==390)
   page=context.new_page()
   errors=[]
   page.on('pageerror',lambda e: errors.append(str(e)))
   page.goto(url+'#banco',wait_until='load')
   page.wait_for_selector('#bank-search')
   assert 'Banco de Ejercicios' in page.locator('#contenido-principal').inner_text()
   assert page.locator('.bank-topic').count()==13
   assert 'Electrónica digital básica' in page.locator('.bank-topic').first.inner_text()
   assert 'Neumática e hidráulica' in page.locator('[data-action="bank-select-block"][data-block="8"]').inner_text()
   assert 'Neumática e hidráulica' in page.locator('#bank-block').inner_text()
   page.locator('[data-action="bank-select-block"][data-block="8"]').click()
   assert page.locator('#bank-block').input_value()=='8'
   assert page.locator('.bank-card').count()>=1
   assert 'Neumática e hidráulica' in page.locator('.bank-card .bank-category').first.inner_text()
   page.locator('[data-action="bank-clear"]').click()
   assert page.locator('#bank-block').input_value()=='todos'
   assert page.locator('.bank-card').count()==24
   assert '467 modalidades/fichas' in page.locator('#bank-results').inner_text()
   assert page.locator('[data-action="bank-more"]').count()==1
   page.locator('#bank-search').fill('piston')
   assert page.locator('.bank-card').count()==1
   page.locator('#bank-search').fill('fluidos inexistentes')
   assert page.locator('.bank-card').count()==0
   page.locator('#bank-search').fill('cilindro')
   page.locator('a[href="#banco/tc-08-014"]').click()
   page.wait_for_selector('.bank-layout')
   assert '438,164' in page.locator('.bank-problem').inner_text()
   assert page.locator('.bank-diagram').is_visible()
   assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+3'),(width,'horizontal overflow')
   page.locator('[data-action="bank-next"]').click()
   assert page.locator('.bank-step').count()==1
   assert 'Fórmula general' in page.locator('.bank-step').first.inner_text()
   page.locator('[data-action="bank-all"]').click()
   assert page.locator('.bank-step').count()==7
   page.locator('[data-action="bank-mode"][data-mode="practicar"]').click()
   assert page.locator('#bank-answer-form').is_visible()
   page.locator('[data-action="bank-hint"]').click()
   assert 'Pista 1' in page.locator('.bank-workspace').inner_text()
   page.locator('#bank-answer').fill('30')
   page.locator('#bank-answer-form button[type=submit]').click()
   assert 'Correcto' in page.locator('.bank-workspace').inner_text()
   page.locator('[data-action="bank-mode"][data-mode="examen"]').click()
   assert page.locator('[data-action="bank-hint"]').count()==0
   page.locator('#bank-answer').fill('25')
   page.locator('#bank-answer-form button[type=submit]').click()
   assert 'Todavía no coincide' in page.locator('.bank-workspace').inner_text()
   page.goto(url+'#banco',wait_until='load')
   page.wait_for_selector('#bank-block')
   page.locator('#bank-search').fill('')
   page.locator('#bank-origin').select_option('documentales')
   assert '189 modalidades/fichas' in page.locator('#bank-results').inner_text(),(width,page.locator('#bank-origin').input_value(),page.locator('#bank-results').inner_text()[:150])
   page.locator('#bank-search').fill('resistencia')
   assert page.locator('.bank-card').count()>0
   page.locator('#bank-block').select_option('3')
   assert page.locator('.bank-card').count()>0
   page.goto(url+'#banco/tipo/libro-serie-r',wait_until='load')
   page.wait_for_selector('.bank-layout')
   assert 'Enunciado' in page.locator('.bank-problem').inner_text()
   assert 'Origen del ejercicio' in page.locator('.bank-problem').inner_text()
   page.locator('[data-action="bank-next"]').click()
   assert page.locator('.bank-step').count()==1
   page.locator('[data-action="bank-mode"][data-mode="practicar"]').click()
   assert page.locator('#bank-answer-form').is_visible()
   page.locator('[data-action="bank-hint"]').click()
   assert 'Pista 1' in page.locator('.bank-workspace').inner_text()
   page.goto(url+'#banco',wait_until='load')
   assert page.locator('.bank-groups').count()==1
   page.goto(url+'#banco/grupo/3-I-1',wait_until='load')
   page.wait_for_selector('.bank-group')
   assert 'Apartados disponibles' in page.locator('.bank-group').inner_text()
   assert 'Circuitos de corriente continua' in page.locator('.bank-group').inner_text()
   page.goto(url+'#banco/caso/TC-DOC-II-12-03',wait_until='load')
   page.wait_for_selector('.bank-layout')
   page.locator('[data-action="bank-next"]').click()
   assert page.locator('.bank-step').count()==1
   page.locator('[data-action="bank-mode"][data-mode="practicar"]').click()
   page.locator('#bank-answer').fill('13,176')
   page.locator('#bank-answer-form button[type=submit]').click()
   assert 'Resultado correcto' in page.locator('.bank-workspace').inner_text()
   page.goto(url+'#banco/tc-08-014',wait_until='load')
   page.locator('[data-action="bank-load-calculator"]').click()
   page.wait_for_selector('[data-problem-field="Fadv"]')
   assert page.locator('[data-problem-field="Fadv"]').input_value()=='438.164'
   assert page.locator('[data-problem-field="p"]').input_value()=='8'
   assert page.locator('[data-problem-target="D"]').is_checked()
   assert not errors,(width,errors)
   results.append({"viewport":width,"search":"ok","7_steps":"ok","modes":"ok","calculator_transfer":"ok","errors":len(errors)})
   context.close()
  browser.close()
finally:
 httpd.shutdown();httpd.server_close()
print(json.dumps(results,ensure_ascii=False))
