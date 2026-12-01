"""Pruebas E2E Chromium en un documento en memoria.
No equivale a alojamiento HTTPS ni auditoría real con lectores de pantalla.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,re,json,math
ROOT=Path(__file__).resolve().parents[1]
EVID=ROOT/'evidencias'/'H';EVID.mkdir(parents=True,exist_ok=True)
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="icon"|rel="apple-touch-icon")[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./css/styles.css" />',f'<style>{(ROOT/"css/styles.css").read_text()}</style>')
imports={}
for f in (ROOT/'js').glob('*.js'):
 txt=f.read_text()
 txt=re.sub(r'from\s+([\'\"])\./([^\'\"/]+)\.js\1',lambda m:'from "mod:'+m.group(2)+'"',txt)
 imports['mod:'+f.stem]='data:text/javascript;base64,'+base64.b64encode(txt.encode()).decode()
shim='''<script>const _cache=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>_cache.get(k)??null,setItem:(k,v)=>_cache.set(k,String(v)),removeItem:k=>_cache.delete(k)}});window.print=()=>{window.__printed=true};</script>'''
html=html.replace('<script type="module" src="./js/app.js"></script>',shim+'<script type="importmap">'+json.dumps({'imports':imports},ensure_ascii=False)+'</script><script type="module">import "mod:app";</script>')
lengths={1:7,2:9,3:5,4:5,5:5,6:5,7:5,8:5,9:5,10:4,11:4,12:4,13:5}

def rgba(c):
 return list(map(int,re.findall(r'\d+',c)[:3]))
def luminance(color):
 return sum(f*(v/255/12.92 if v/255<=.04045 else ((v/255+.055)/1.055)**2.4) for f,v in zip((.2126,.7152,.0722),color))
def ratio(a,b):
 x,y=sorted((luminance(a),luminance(b)))
 return (y+.05)/(x+.05)
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in (390,1440):
  p=browser.new_page(viewport={'width':width,'height':920},is_mobile=width==390,has_touch=width==390,reduced_motion='reduce')
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_content(html,wait_until='load')
  p.wait_for_selector('.hero-new')
  p.keyboard.press('Tab');assert p.evaluate('document.activeElement.classList.contains("skip-to-content")'),('skip link',width)
  p.locator('.skip-to-content').focus();p.wait_for_function('document.querySelector(".skip-to-content").getBoundingClientRect().top>=0',timeout=2000)
  for id in range(1,14):
   p.evaluate('(id)=>{location.hash=`#bloque/${id}/teoria`}',id)
   p.wait_for_function('(n)=>document.querySelectorAll(".theory-deep-g").length===n',arg=lengths[id],timeout=15000)
   assert p.locator('.theory-h-source, .source-h').count()==1,(width,id,'provenance')
   assert p.locator('.theory-g-figure svg[role="img"]').count()==1
   assert p.locator('.theory-g-figure svg desc').count()==1
   assert p.locator('.theory-g-scroll[tabindex="0"]').count()==1
   desc=p.locator('.theory-g-figure svg desc').text_content()
   assert len(desc)>65,(width,id,'alt text')
   assert p.locator('.theory-g-figure figcaption').text_content().find(desc)>-1
   assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth+1'),(width,id,'horizontal overflow')
   assert p.locator('.tab[aria-current="page"]').count()==1,(width,id,'active nav')
   if width==390: assert p.locator('.theory-g-scroll').evaluate('(n)=>n.scrollWidth>n.clientWidth'),(width,id,'svg scrollable')
   p.locator('.theory-topic summary').nth(lengths[id]-1).click()
   assert p.locator('.theory-deep-g').nth(lengths[id]-1).is_visible()
   if id in (1,6,7,9,11,13):
    p.locator('.theory-g-diagram').screenshot(path=str(EVID/f'bloque{id:02d}_{width}.png'))
   p.evaluate('(id)=>{location.hash=`#bloque/${id}/formulario`}',id)
   p.wait_for_function('(n)=>document.querySelectorAll(".theory-g-formula-detail").length===n',arg=lengths[id],timeout=15000)
   assert p.locator('.tab[aria-current="page"]').count()==1
   results.append({'width':width,'block':id,'secciones':lengths[id],'svg_desc':True,'scroll':False})
  # contrasting colors in dark mode
  p.evaluate('location.hash="#inicio"')
  p.wait_for_selector('.hero-new')
  p.evaluate('document.body.dataset.theme="oscuro"')
  card=p.locator('.journey-card').first.evaluate('(n)=>({fg:getComputedStyle(n).color,bg:getComputedStyle(n).backgroundColor})')
  card_ratio=ratio(rgba(card['fg']),rgba(card['bg']))
  assert card_ratio>=4.5,(width,'dark card',card,card_ratio)
  color=p.locator('.hero-new .btn-primary').first.evaluate('(n)=>({fg:getComputedStyle(n).color,bg:getComputedStyle(n).backgroundColor})')
  contrast=ratio(rgba(color['fg']),rgba(color['bg']))
  assert contrast>=4.5,(width,'dark contrast',color,contrast)
  p.screenshot(path=str(EVID/f'inicio_oscuro_{width}.png'),full_page=False)
  print('OK',width,'13 bloques, 68 temas, SVG/texto, navegación, skip, contraste',round(contrast,2),'tarjetas',round(card_ratio,2),'errores',errors,flush=True)
  assert not errors,(width,errors)
  p.close()
 browser.close()
(EVID/'PRUEBAS_NAVEGADOR_H.json').write_text(json.dumps(results,indent=2,ensure_ascii=False),encoding='utf-8')
