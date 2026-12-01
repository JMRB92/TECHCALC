"""Chromium e2e en HTML con módulos ES incrustados en memoria.
No equivale a PWA ni HTTPS real publicado. """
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
counts={7:11,8:12,9:12}
examples={7:'libro-e-b7-rpm',8:'libro-e-b8-double-return',9:'libro-e-b9-young'}
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [390,1440]:
  page=browser.new_page(viewport={'width':width,'height':930},is_mobile=width<600,has_touch=width<600)
  errs=[];page.on('pageerror',lambda err:errs.append(str(err)))
  page.set_content(html,wait_until='load')
  page.wait_for_selector('.hero-new')
  for block,count in counts.items():
   page.evaluate(f'location.hash="#ejercicios/{block}"')
   page.wait_for_selector('#exercise-collection')
   page.locator('#exercise-collection').select_option('repositorio')
   assert page.locator('#exercise-type option').count()==count,(block,page.locator('#exercise-type option').count())
   group=page.locator('#exercise-type optgroup').evaluate_all('(nodes)=>nodes.map(n=>n.label)')
   assert len(group)==1 and group[0].startswith(f'Bloque {block}'),group
   options=page.locator('#exercise-type option').evaluate_all('(nodes)=>nodes.map(n=>n.value)')
   for option in options:
    page.locator('#exercise-type').select_option(option)
    assert 'Volumen II' in page.locator('.exercise-provenance').inner_text(),option
    assert page.locator('.exercise-svg[role="img"]').count()==1,option
    assert page.locator('.exercise-figure figcaption').count()==1,option
    assert page.locator('#exercise-form').count()==1
    assert not page.locator('.exercise-figure').inner_text().count('undefined')
   page.locator('#exercise-type').select_option(examples[block])
   page.locator('.exercise-figure').screenshot(path=str(P/'tests'/f'E_bloque{block}_{width}.png'))
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(width,block,'overflow')
   if width==390:assert page.locator('.exercise-figure').evaluate('(n)=>n.scrollWidth>n.clientWidth'),(block,'svg-mobile-scroll')
   page.locator('#exercise-answer').fill('999999999')
   page.locator('#exercise-form button[type=submit]').click()
   assert page.locator('.exercise-card .callout').count()==1
  assert not errs,errs
  print(f'OK Chromium {width}: 35 tipos E, 3 diagramas y autocorrección, sin errores ni desbordamiento de página')
  page.close()
 browser.close()
