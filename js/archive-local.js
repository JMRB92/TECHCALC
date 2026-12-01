// Biblioteca privada de documentos: importa un ZIP del usuario, nunca lo transmite.
// Se conserva separado de las claves localStorage techcalc.v101.* del alumnado.
const DB_NAME='techcalc.documentos-local.v1', STORE='fuente';
const html=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let sourceBlob=null, entries=[],persistent=false,activeURL=null,dbPromise=null;
let query='',group='todos',category='todos',block='todos';
const nestedStack=[];
const txt=new TextDecoder('utf-8',{fatal:false});
const groupOf=path=>path.split('/').slice(1,-1).join(' / ')||'Raíz';
export function guessBlock(path){const s=normalize(String(path).split('/').at(-1));const rules=[
 [1,/electr[oó]nica digital|logica digital|boole|puertas logicas/],
 [2,/biestable|secuencial|multiplex|contador|decodificador/],
 [4,/motores?\s*(de\s*)?corriente continua|motorescc|motorcc/],
 [3,/corriente continua|ley de ohm|kirchhoff|circuitos cc/],
 [5,/diagramas?.*(fases|equilibrio)|equilibrio de fases/],
 [6,/tratamientos termicos|diagrama ttt/],
 [7,/engranaj|polea|transmision de movimiento/],
 [8,/neumatic|hidraulic/],
 [9,/ensayos|traccion|flexion|vigas|propiedades tecnologicas/],
 [10,/instalaciones electricas.*vivienda|electricidad.*vivienda/],
 [11,/sistemas automaticos|servosistemas|sistemas de control|control automatico/],
 [12,/maquinas termicas|termodinamic|frigorific|motores termicos/],
 [13,/sistemas trifasicos|corriente alterna|transformadores|motores.*corriente alterna/]
 ];return rules.find(([,re])=>re.test(s))?.[0]??0;}
export function guessBlocks(path){const s=normalize(String(path).split('/').at(-1));
 if(/libro ejercicios repaso volumen\s*1\.pdf/.test(s))return [1,2,3,4,5,6];
 if(/libro ejercicios repaso volumen\s*2\.pdf/.test(s))return [7,8,9,10,11,12,13];
 const b=guessBlock(path);return b?[b]:[];
}
const extension=path=>(path.split('/').at(-1).match(/\.([a-z0-9]+)$/i)?.[1]||'otro').toLowerCase();
const kind=path=>{const e=extension(path);return e==='pdf'?'PDF':e==='doc'?'Word (.doc)':e==='jpg'||e==='gif'||e==='png'?'Imagen':e==='collab'?'Clase (.collab)':e==='zip'||e==='rar'?'Comprimido':e==='msi'||e==='lnk'?'Programa/enlace':e==='ini'?'Metadatos':'Otros';};
const allCategories=['todos','PDF','Word (.doc)','Imagen','Clase (.collab)','Comprimido','Programa/enlace','Metadatos','Otros'];
const number=n=>new Intl.NumberFormat('es-ES').format(n);
const size=n=>n>=1048576?(n/1048576).toFixed(1)+' MB':(n/1024).toFixed(0)+' KB';
const knownSafe=path=>!path.startsWith('/')&&!/^[a-zA-Z]:[\\/]/.test(path)&&!path.split(/[\\/]/).includes('..')&&!path.includes('\0');
function check(condition,message){if(!condition)throw Error(message);}
export async function inspectZip(blob){
 check(blob&&typeof blob.slice==='function'&&blob.size>=22,'Selecciona un ZIP válido.');
 check(blob.size<2*1024**3,'ZIP superior al máximo de 2 GB.');
 const tailSize=Math.min(blob.size,65557);
 const tail=new Uint8Array(await blob.slice(blob.size-tailSize).arrayBuffer());
 const tailData=new DataView(tail.buffer);
 let last=-1;
 for(let i=tail.length-22;i>=0;i--){
  if(tailData.getUint32(i,true)===0x06054b50 && i+22+tailData.getUint16(i+20,true)===tail.length){last=i;break;}
 }
 check(last>=0,'Directorio ZIP no encontrado o incompleto.');
 check(tailData.getUint16(last+4,true)===0 && tailData.getUint16(last+6,true)===0,'ZIP multidisco no admitido.');
 const total=tailData.getUint16(last+10,true),bytes=tailData.getUint32(last+12,true),offset=tailData.getUint32(last+16,true);
 check(total!==65535&&bytes!==0xffffffff&&offset!==0xffffffff,'ZIP64 no compatible con esta biblioteca.');
 check(total<=5000 && offset+bytes<=blob.size,'Directorio ZIP incorrecto o demasiado grande.');
 const buffer=await blob.slice(offset,offset+bytes).arrayBuffer(),dv=new DataView(buffer);
 let cursor=0,sum=0;
 const result=[];
 for(let i=0;i<total;i++){
  check(cursor+46<=dv.byteLength && dv.getUint32(cursor,true)===0x02014b50,'Entrada ZIP corrupta.');
  const flags=dv.getUint16(cursor+8,true),method=dv.getUint16(cursor+10,true);
  const crc=dv.getUint32(cursor+16,true),compressed=dv.getUint32(cursor+20,true),original=dv.getUint32(cursor+24,true);
  const nameLength=dv.getUint16(cursor+28,true),extraLength=dv.getUint16(cursor+30,true),commentLength=dv.getUint16(cursor+32,true);
  const local=dv.getUint32(cursor+42,true),end=cursor+46+nameLength+extraLength+commentLength;
  check(end<=dv.byteLength && original!==0xffffffff && compressed!==0xffffffff,'Entrada ZIP64 o truncada.');
  const path=txt.decode(new Uint8Array(buffer,cursor+46,nameLength));
  check(knownSafe(path),'Ruta insegura dentro del ZIP.');
  check(!(flags&1),'Contiene archivos cifrados: no se pueden importar.');
  check(method===0||method===8,'Método de compresión no admitido.');
  check(original<150*1024**2,'Un archivo supera el límite de seguridad de 150 MB.');
  if(!path.endsWith('/')){
   sum+=original;
   check(sum<2*1024**3,'El ZIP supera el límite de contenido descomprimido.');
   result.push({path,compressed,original,crc,method,local,group:groupOf(path),kind:kind(path),block:guessBlock(path),blocks:guessBlocks(path)});
  }
  cursor=end;
 }
 check(cursor===dv.byteLength,'El directorio ZIP tiene bytes o entradas inesperados.');
 return result;
}
function db(){
 if(!('indexedDB' in window))return Promise.reject(Error('El navegador no dispone de IndexedDB.'));
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open(DB_NAME,1);
  req.onupgradeneeded=()=>req.result.createObjectStore(STORE);
  req.onsuccess=()=>resolve(req.result);
  req.onerror=()=>reject(req.error);
 });
 return dbPromise;
}
async function load(key){
 const database=await db();
 return new Promise((resolve,reject)=>{
  const tx=database.transaction(STORE,'readonly'),request=tx.objectStore(STORE).get(key);
  request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);
 });
}
async function putAll(file,list){
 const database=await db();
 return new Promise((resolve,reject)=>{
  const tx=database.transaction(STORE,'readwrite');
  tx.objectStore(STORE).put(file,'zip');tx.objectStore(STORE).put(list,'index');
  tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
 });
}
async function erase(){
 const database=await db();
 return new Promise((resolve,reject)=>{
  const tx=database.transaction(STORE,'readwrite');tx.objectStore(STORE).clear();
  tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
 });
}
function status(message,error=false){
 const target=document.getElementById('archive-status');
 if(target){target.textContent=message;target.setAttribute('role',error?'alert':'status');}
}
function rows(){
 const host=document.getElementById('archive-rows');if(!host)return;
 const q=normalize(query);
 const filtered=entries.map((item,index)=>({item,index})).filter(({item})=>(group==='todos'||item.group===group)&&(category==='todos'||item.kind===category)&&(block==='todos'||(block==='0'?!(item.blocks?.length??(item.block?1:0)):(item.blocks||[item.block]).includes(Number(block))))&&(!q||normalize(item.path).includes(q)));
 const groups=[...new Set(entries.map(e=>e.group))].sort((a,b)=>a.localeCompare(b,'es'));
 const select=document.getElementById('archive-group');
 if(select){const old=select.value;select.innerHTML='<option value="todos">Todas las carpetas</option>'+groups.map((g,i)=>'<option value="'+i+'">'+html(g)+'</option>').join('');select.value=old==='todos'?'todos':String(groups.indexOf(group));}
 const counter=document.getElementById('archive-count');if(counter)counter.textContent=number(filtered.length)+' de '+number(entries.length)+' archivos';
 host.innerHTML=filtered.slice(0,250).map(({item,index})=>
  '<li class="archive-item"><button type="button" class="archive-open" data-archive-open="'+index+'" title="Abrir archivo"><strong>'+html(item.path.split('/').at(-1))+'</strong><span>'+html(item.group)+'</span><small>'+html(item.kind)+' · '+size(item.original)+(item.blocks?.length?' · Bloques relacionados '+item.blocks.join(', '):item.block?' · Posible bloque '+item.block:'')+'</small></button></li>'
 ).join('')+(filtered.length>250?'<li class="small subtle">Mostrando 250 de '+number(filtered.length)+'. Refina la búsqueda.</li>':'');
 if(!filtered.length)host.innerHTML='<li>No hay coincidencias con estos filtros.</li>';
}
export function archivePage(blockNumber=0){
 block=Number.isInteger(blockNumber)&&blockNumber>=1&&blockNumber<=13?String(blockNumber):'todos';
 return '<div class="archive-library">'+
 '<div class="eyebrow">BIBLIOTECA PRIVADA</div><h1 class="page-title">Documentos y ejercicios originales</h1>'+
 '<p class="intro">Carga tu archivo ZIP de ejercicios para consultar su contenido en TECHCALC. Nada se envía al servidor: el ZIP permanece en este navegador. Los ejercicios autocorregibles existentes siguen siendo independientes.</p>'+
 '<section class="panel"><label for="archive-file"><strong>Seleccionar archivo ZIP de ejercicios</strong></label><input id="archive-file" type="file" accept=".zip,application/zip" />'+
 '<p class="small subtle">Se guardará una copia local en IndexedDB si hay espacio suficiente; si no, estará disponible durante esta sesión. Importar otro ZIP reemplaza solo la biblioteca, no el historial ni los favoritos.</p>'+
 '<div id="archive-status" role="status">Comprobando biblioteca local…</div><div class="form-actions"><button type="button" class="btn btn-outline small" id="archive-back" hidden>Volver al ZIP principal</button><button type="button" class="btn btn-outline small" id="archive-clear">Vaciar solo la biblioteca privada</button></div></section>'+
 '<section class="panel"><h2>Explorar los documentos</h2><div class="archive-filters"><label for="archive-query">Buscar por nombre o carpeta</label><input id="archive-query" type="search" placeholder="Ej.: máquinas térmicas, EBAU, electrónica…" value="'+html(query)+'"/>'+
 '<label for="archive-kind">Formato</label><select id="archive-kind">'+allCategories.map(c=>'<option value="'+html(c)+'" '+(category===c?'selected':'')+'>'+html(c)+'</option>').join('')+'</select>'+
 '<label for="archive-block">Bloque sugerido por nombre de archivo</label><select id="archive-block"><option value="todos">Todos los temas</option>'+Array.from({length:13},(_,i)=>'<option value="'+(i+1)+'" '+(block===String(i+1)?'selected':'')+'>Bloque '+(i+1)+'</option>').join('')+'<option value="0">No clasificables por nombre</option></select>'+ 
 '<label for="archive-group">Carpeta de origen</label><select id="archive-group"><option value="todos">Todas las carpetas</option></select></div><p id="archive-count" role="status"></p><ul id="archive-rows" class="archive-items"></ul></section>'+
 '<section class="panel" id="archive-preview" aria-live="polite"><h2>Vista previa</h2><p>Selecciona un PDF, imagen o archivo de texto. Word y otros formatos se descargan para abrirlos en sus programas.</p></section>'+
 '<p class="small subtle">La biblioteca reproduce los archivos seleccionados por su propietario. No valida automáticamente el contenido científico, no convierte los PDF en ejercicios autocorregibles ni acredita licencias de terceros. Los ejecutables no se ejecutan.</p></div>';
}
export async function mountArchive(){
 if(!document.getElementById('archive-rows'))return;
 try {
  if(!sourceBlob){const [saved,index]=await Promise.all([load('zip'),load('index')]);if(saved&&Array.isArray(index)){sourceBlob=saved;entries=index;persistent=true;}}
  if(!document.getElementById('archive-rows'))return;
  const back=document.getElementById('archive-back');if(back)back.hidden=nestedStack.length===0;
  status(sourceBlob?number(entries.length)+' archivos disponibles '+(persistent?'sin conexión en este navegador.':'durante esta sesión.'):'No hay biblioteca cargada. Selecciona tu ZIP.');
  rows();
 } catch(err){status('Biblioteca local no disponible: '+err.message,true);}
}
function releasePreview(){if(activeURL){URL.revokeObjectURL(activeURL);activeURL=null;}}
const lookupMime=e=>({pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',txt:'text/plain',xml:'text/plain',ini:'text/plain',collab:'text/plain'})[e]||'application/octet-stream';
export async function readArchiveEntry(blob,entry){
 const h=await blob.slice(entry.local,entry.local+30).arrayBuffer(),v=new DataView(h);
 check(h.byteLength===30&&v.getUint32(0,true)===0x04034b50,'Cabecera de archivo ZIP corrupta.');
 const offset=entry.local+30+v.getUint16(26,true)+v.getUint16(28,true);
 check(offset+entry.compressed<=blob.size,'Archivo comprimido truncado.');
 const part=blob.slice(offset,offset+entry.compressed);
 const output=entry.method===8?await new Response(part.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob():part;
 check(output.size===entry.original,'El archivo no coincide con su tamaño original.');
 const content=new Uint8Array(await output.arrayBuffer());
 let crc=0xffffffff;
 for(const byte of content){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^(crc&1?0xedb88320:0);}
 check(((crc^0xffffffff)>>>0)===entry.crc,'CRC32 no coincide: archivo dañado.');
 return new Blob([content],{type:lookupMime(extension(entry.path))});
}
async function preview(index){
 if(!sourceBlob||!entries[index])return;
 const item=entries[index],node=document.getElementById('archive-preview');
 if(!node)return;
 node.innerHTML='<h2>Abriendo documento…</h2>';releasePreview();
 try{
  const blob=await readArchiveEntry(sourceBlob,item);
  if(!document.getElementById('archive-preview'))return;
  const ext=extension(item.path),filename=item.path.split('/').at(-1);
  if(ext==='msi'||ext==='lnk'){node.innerHTML='<h2>'+html(filename)+'</h2><p>Archivo de instalación o acceso directo: no se abre ni ejecuta desde TECHCALC.</p>';return;}
  if(ext==='zip'){
   const children=await inspectZip(blob);check(children.length>0,'Este archivo ZIP interno está vacío.');
   nestedStack.push({sourceBlob,entries});sourceBlob=blob;entries=children;query='';group='todos';category='todos';block='todos';
   const search=document.getElementById('archive-query');if(search)search.value='';
   const kindEl=document.getElementById('archive-kind');if(kindEl)kindEl.value='todos';
   const blockEl=document.getElementById('archive-block');if(blockEl)blockEl.value='todos';
   const back=document.getElementById('archive-back');if(back)back.hidden=false;
   status('ZIP interno: '+filename+' · '+children.length+' elementos.');rows();
   node.innerHTML='<h2>ZIP interno abierto</h2><p>'+html(filename)+'</p>';return;
  }
  activeURL=URL.createObjectURL(blob);
  const link='<a class="btn btn-outline small" href="'+html(activeURL)+'" download="'+html(filename)+'">Descargar archivo original</a>';
  const allow=['pdf','png','gif','jpg','jpeg','txt','xml','ini','collab'];
  let visual='<p>Este formato se abre con una aplicación externa.</p>';
  if(ext==='pdf')visual='<iframe class="archive-pdf" title="'+html(filename)+'" src="'+html(activeURL)+'"></iframe>';
  else if(['png','gif','jpg','jpeg'].includes(ext))visual='<img class="archive-image" alt="Vista previa del documento '+html(filename)+'" src="'+html(activeURL)+'"/>';
  else if(['txt','xml','ini','collab'].includes(ext))visual='<pre class="archive-text">'+html((await blob.text()).slice(0,150000))+'</pre>';
  node.innerHTML='<h2>'+html(filename)+'</h2><p class="small subtle">'+html(item.path)+' · '+size(item.original)+'</p>'+link+visual;
  node.scrollIntoView({block:'start',behavior:'smooth'});
 }catch(err){node.innerHTML='<h2>Archivo no disponible</h2><p role="alert">'+html(err.message)+'</p>';}
}
export function enableArchiveEvents(){
 if(typeof document?.addEventListener!=='function')return; // tolera el DOM mínimo de los tests unitarios.
 document.addEventListener('change',async ev=>{
  if(ev.target.id==='archive-kind'){category=ev.target.value;rows();return;}
  if(ev.target.id==='archive-group'){
   const groups=[...new Set(entries.map(e=>e.group))].sort((a,b)=>a.localeCompare(b,'es'));
   group=ev.target.value==='todos'?'todos':groups[Number(ev.target.value)]||'todos';rows();return;
  }
  if(ev.target.id!=='archive-file'||!ev.target.files?.length)return;
  const selected=ev.target.files[0];ev.target.value='';
  status('Leyendo el índice del ZIP…');
  try{
   const index=await inspectZip(selected);
   check(index.length>0,'El ZIP no contiene archivos.');
   // Evitar pérdida por ZIP incompleto: índice primero; persistencia en transacción única.
   sourceBlob=selected;entries=index;query='';group='todos';category='todos';persistent=false;
   try{await putAll(selected,index);persistent=true;await navigator.storage?.persist?.().catch(()=>false);}
   catch(err){status('El navegador no pudo guardar los '+size(selected.size)+' de forma persistente. Disponible durante esta sesión: '+err.message);}
   if(!document.getElementById('archive-rows'))return;
   document.getElementById('archive-query').value='';document.getElementById('archive-kind').value='todos';
   status(number(entries.length)+' archivos importados. '+(persistent?'Copia privada local guardada.':'Copia disponible en esta sesión; conserva el ZIP original.'));
   rows();
  }catch(err){status('ZIP rechazado: '+err.message,true);}
 });
 document.addEventListener('input',ev=>{if(ev.target.id==='archive-query'){query=ev.target.value;rows();}});
 document.addEventListener('click',async ev=>{
  const open=ev.target.closest?.('[data-archive-open]');
  if(open){await preview(Number(open.dataset.archiveOpen));return;}
  if(ev.target.closest?.('#archive-back')){
   const prior=nestedStack.pop();if(!prior)return;
   releasePreview();sourceBlob=prior.sourceBlob;entries=prior.entries;query='';group='todos';category='todos';block='todos';
   const q=document.getElementById('archive-query');if(q)q.value='';
   const k=document.getElementById('archive-kind');if(k)k.value='todos';
   const b=document.getElementById('archive-block');if(b)b.value='todos';
   document.getElementById('archive-preview').innerHTML='<h2>Biblioteca original</h2><p>Selecciona un documento.</p>';
   await mountArchive();return;
  }
  if(ev.target.closest?.('#archive-clear')){
   if(!window.confirm('Se borrará únicamente el ZIP de la biblioteca privada de TECHCALC, nunca el historial ni los favoritos. ¿Continuar?'))return;
   try{await erase();releasePreview();nestedStack.length=0;entries=[];sourceBlob=null;persistent=false;query='';group='todos';category='todos';block='todos';await mountArchive();}catch(err){status('No se pudo vaciar la biblioteca: '+err.message,true);}
  }
 });
}
