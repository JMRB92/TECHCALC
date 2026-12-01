"""Prueba de integración en Chromium a partir de módulos web inyectados en memoria.
No equivale a desplegar GitHub Pages; captura el DOM/renderizado real sin URL local.
"""
from pathlib import Path
import base64,re,json
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parents[1]
html=(P/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(P/"css/styles.css").read_text()}</style>')
imports={}
for file in (P/'js').glob('*.js'):
 txt=file.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+file.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>const _cache=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>_cache.get(k)??null,setItem:(k,v)=>_cache.set(k,String(v)),removeItem:k=>_cache.delete(k)}});window.print=()=>{window.__printed=true};</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [390,1440]:
  page=browser.new_page(viewport={'width':width,'height':900},is_mobile=width<600,has_touch=width<600)
  errs=[];page.on('pageerror',lambda err:errs.append(str(err)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new')
  # Selector global de libros, preguntas y variantes.
  page.evaluate('location.hash="#ejercicios"')
  page.wait_for_selector('#exercise-collection')
  page.locator('#exercise-collection').select_option('repositorio')
  page.wait_for_selector('.exercise-provenance')
  opts=page.locator('#exercise-type option').count()
  assert opts==28,(width,opts)
  assert 'Volumen I' in page.locator('.exercise-provenance').inner_text()
  assert 'datos del problema original' in page.locator('.exercise-provenance').inner_text()
  assert page.locator('.exercise-figure').count()==0 # tabla de verdad completa: no confundir con un caso individual
  page.locator('#exercise-type').select_option('libro-paralelo-r')
  assert 'Tres resistencias en paralelo' in page.locator('.exercise-prompt').inner_text()
  assert page.locator('.exercise-svg').count()==1
  assert all(f'R{i}' in page.locator('.exercise-svg').text_content() for i in [1,2,3])
  page.locator('#exercise-answer').fill('2')
  page.locator('#exercise-form button[type=submit]').click()
  assert 'Respuesta correcta' in page.locator('.exercise-card').inner_text()
  assert 'Solución paso a paso' in page.locator('.exercise-card').inner_text()
  # No desvelar la solución en el primer intento erróneo de modo práctica.
  page.locator('#exercise-type').select_option('libro-mixto-r')
  page.locator('#exercise-answer').fill('99999')
  page.locator('#exercise-form button[type=submit]').click()
  assert 'Pista:' in page.locator('.exercise-card').inner_text()
  assert 'Resultado de referencia' not in page.locator('.exercise-card').inner_text()
  # En una selección por bloque, ningún ejercicio de otro bloque es visible.
  page.evaluate('location.hash="#ejercicios/2"');page.wait_for_selector('#exercise-type')
  labels=page.locator('#exercise-type optgroup').evaluate_all('(nodes)=>nodes.map(x=>x.label)')
  assert len(labels)==1 and labels[0].startswith('Bloque 2'),labels
  page.locator('#exercise-type').select_option('libro-rs-nand')
  assert 'NAND' in page.locator('.exercise-prompt').inner_text()
  assert 'adaptación didáctica' in page.locator('.exercise-provenance').inner_text().lower()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),f'desbordamiento horizontal en {width}px'
  assert not errs,errs
  (P/'tests'/f'captura_repositorio_{width}.png').unlink(missing_ok=True)
  page.screenshot(path=str(P/'tests'/f'captura_repositorio_{width}.png'),full_page=True)
  print(f'OK Chromium {width}px, filtros, fuentes, 28 opciones, diagramas, autocorrección, pistas, alcance por bloque; sin errores JS')
  page.close()
 browser.close()
