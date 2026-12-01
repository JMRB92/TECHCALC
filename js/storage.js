const PREFIX = 'techcalc.v101.';
function read(key, fallback){ try {const s=localStorage.getItem(PREFIX+key);return s===null?fallback:JSON.parse(s);}catch{return fallback;} }
function write(key, value){try{const encoded=JSON.stringify(value);if(typeof encoded!=='string')return false;localStorage.setItem(PREFIX+key,encoded);return localStorage.getItem(PREFIX+key)===encoded;}catch{return false;}}
const arrayOfStrings=(value,max=100)=>Array.isArray(value)?value.filter(x=>typeof x==='string'&&x.length>0&&x.length<=100).slice(0,max):[];
const safeHistory=value=>Array.isArray(value)?value.filter(x=>x&&typeof x==='object'&&typeof x.tool==='string'&&x.form&&typeof x.form==='object'&&!Array.isArray(x.form)).slice(0,100):[];
const validDigit=value=>Number.isInteger(value)&&value>=0&&value<=8;
/** Lectura estricta para operaciones que modifican una colección ya existente.
 * Las lecturas de presentación pueden ser tolerantes, pero guardar sobre una
 * colección dañada convertiría una incidencia recuperable en pérdida de datos. */
function strictCollection(key,limit,validate){
  const raw=localStorage.getItem(PREFIX+key);
  const entries=raw===null?[]:JSON.parse(raw);
  if(!Array.isArray(entries)||entries.length>limit||!entries.every(validate))
    throw Error(`Los datos de ${key} no son seguros para sobrescribir. Conserva los datos originales.`);
  return entries;
}
const validIdentifier=value=>typeof value==='string'&&value.length>0&&value.length<=100;
function strictHistory(){
  const entries=strictCollection('history',100,row=>row&&typeof row==='object'&&!Array.isArray(row));
  inspectBackup({version:1,favoritos:[],historial:entries,recientes:[]});
  return entries;
}
/** Inspección sin escribir. Valida la copia completa ANTES de pedir permiso al usuario. */
export function inspectBackup(obj){
 if(!obj||typeof obj!=='object'||Array.isArray(obj)||obj.version!==1||!Array.isArray(obj.favoritos)||!Array.isArray(obj.historial)||!Array.isArray(obj.recientes))throw Error('Formato de copia no reconocido.');
 // No descartar silenciosamente secciones de versiones futuras o archivos manipulados.
 const fields=new Set(['version','fecha','favoritos','historial','recientes','ajustes','tema']);
 if(Object.keys(obj).some(key=>!fields.has(key)))throw Error('La copia contiene secciones desconocidas. Importarla descartaría datos; conserva el archivo original.');
 if(obj.fecha!==undefined&&(typeof obj.fecha!=='string'||obj.fecha.length>70))throw Error('Fecha de copia incorrecta.');
 if(obj.tema!==undefined&&!['claro','oscuro'].includes(obj.tema))throw Error('Tema de copia incorrecto; no se han descartado preferencias.');
 if(obj.favoritos.length>100||obj.historial.length>100||obj.recientes.length>8)throw Error('La copia supera los límites de almacenamiento: máximo 100 cálculos, 100 favoritos y 8 recientes. No se ha descartado ningún registro.');
 const strings=v=>v.every(x=>typeof x==='string'&&x.length>0&&x.length<=100);
 if(!strings(obj.favoritos)||!strings(obj.recientes))throw Error('La copia contiene identificadores incorrectos.');
 const forbidden=new Set(['__proto__','prototype','constructor']);
 for(const row of obj.historial){
  if(!row||typeof row!=='object'||Array.isArray(row)||typeof row.tool!=='string'||row.tool.length<1||row.tool.length>100||!row.form||typeof row.form!=='object'||Array.isArray(row.form))throw Error('Historial incorrecto.');
  const fields=Object.entries(row.form);
  if(fields.length>100)throw Error('El historial tiene demasiados campos.');
  for(const [key,value] of fields){
   if(forbidden.has(key)||!/^[a-zA-Z][a-zA-Z0-9_-]{0,99}$/.test(key)||!(typeof value==='string'&&value.length<=50000||typeof value==='number'&&Number.isFinite(value)||typeof value==='boolean'||value===null))throw Error('La copia contiene campos de cálculo incorrectos.');
  }
  if(row.time!==undefined&&(typeof row.time!=='string'||row.time.length>70))throw Error('Fecha incorrecta en el historial.');
  if(row.value!==undefined&&!(typeof row.value==='string'&&row.value.length<=5000||typeof row.value==='number'&&Number.isFinite(row.value)))throw Error('Resultado incorrecto en el historial.');
  if(row.unit!==undefined&&(typeof row.unit!=='string'||row.unit.length>100))throw Error('Unidad incorrecta en el historial.');
 }
 if(obj.ajustes!==undefined&&(!obj.ajustes||typeof obj.ajustes!=='object'||Array.isArray(obj.ajustes)))throw Error('Ajustes incorrectos.');
 // El formato v1 solo define digits. Antes se admitían campos extra que la
 // importación luego descartaba silenciosamente. Rechazarlos mantiene la copia
 // intacta y obliga a convertir explícitamente otras versiones si aparecen.
 if(obj.ajustes&&Object.keys(obj.ajustes).some(key=>key!=='digits'))throw Error('La copia contiene ajustes desconocidos que se perderían al importar. Conserva el archivo original.');
 if(obj.ajustes?.digits!==undefined&&!validDigit(obj.ajustes.digits))throw Error('Número de decimales incorrecto; no se han reemplazado ajustes en silencio.');
 return {favoritos:obj.favoritos.length,historial:Math.min(obj.historial.length,100),recientes:Math.min(obj.recientes.length,8)};
}
export const data = {
  theme: ()=>read('theme','claro')==='oscuro'?'oscuro':'claro', setTheme:v=>write('theme',v),
  favorites:()=>arrayOfStrings(read('favorites',[])),
  setFavorites:v=>Array.isArray(v)&&v.length<=100&&v.every(validIdentifier)?write('favorites',v):false,
  toggleFavorite(id){
    try{
      if(!validIdentifier(id))return false;
      const existing=strictCollection('favorites',100,validIdentifier);
      const updated=existing.includes(id)?existing.filter(item=>item!==id):[id,...existing];
      return updated.length<=100&&write('favorites',updated);
    }catch{return false;}
  },
  history:()=>safeHistory(read('history',[])),
  setHistory:v=>{
    try{
      inspectBackup({version:1,favoritos:[],historial:v,recientes:[]});
      return write('history',v);
    }catch{return false;}
  },
  /** Nunca sobreescribe automáticamente un historial ilegible, alterado o completo. */
  appendHistory(entry){
    let previous;
    try{
      previous=strictHistory();
      if(previous.length>=100)return {ok:false,reason:'El historial tiene 100 cálculos: exporta una copia JSON antes de vaciarlo o sustituir registros.'};
      const next=[entry,...previous];
      inspectBackup({version:1,favoritos:[],historial:next,recientes:[]});
      return write('history',next)?{ok:true}:{ok:false,reason:'No se pudieron guardar los datos. Comprueba el espacio disponible.'};
    }catch{return {ok:false,reason:'El historial local contiene registros dañados o no se puede leer. No se ha sobrescrito. Conserva los datos actuales.'};}
  },
  /** El control visual puede estar obsoleto cuando otra pestaña modifica el historial.
   * Nunca destruir registros dañados al confirmar un borrado de una vista antigua.
   * La restauración voluntaria import() sigue siendo la vía para reemplazar bytes ilegibles. */
  clearHistory(){
    try{ strictHistory(); return write('history',[]); }
    catch{return false;}
  },
  historyStatus(){
    try{return {ok:true,count:strictHistory().length};}
    catch{return {ok:false,reason:'Se han encontrado datos del historial ilegibles, incompletos o excesivos. No se guardarán cálculos nuevos sobre ellos. Revisa una copia anterior o los datos del navegador.'};}
  },
  recent:()=>arrayOfStrings(read('recent',[]),8),
  setRecent:v=>Array.isArray(v)&&v.length<=8&&v.every(validIdentifier)?write('recent',v):false,
  addRecent(id){
    try{
      if(!validIdentifier(id))return false;
      const previous=strictCollection('recent',8,validIdentifier);
      return write('recent',[id,...previous.filter(item=>item!==id)].slice(0,8));
    }catch{return false;}
  },
  settings:()=>{const v=read('settings',{digits:3});return {digits:validDigit(v?.digits)?v.digits:3};},
  setSettings:v=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===1&&validDigit(v.digits))&&write('settings',{digits:v.digits}),
  export(){
    // Leer los bytes locales sin filtrar ni truncar: una copia aparentemente correcta no
    // debe perder cálculos si una entrada del historial se ha corrompido.
    let source={};
    try{
      for(const [key,name] of [['favorites','favoritos'],['history','historial'],['recent','recientes'],['settings','ajustes'],['theme','tema']]){
        const raw=localStorage.getItem(PREFIX+key);
        source[name]=raw===null?(key==='settings'?{digits:3}:key==='theme'?'claro':[]):JSON.parse(raw);
      }
    }catch{throw Error('No se puede generar una copia segura: alguno de los datos locales es ilegible. Conserva los archivos existentes.');}
    const backup={version:1,fecha:new Date().toISOString(),...source};
    try{inspectBackup(backup);}catch{throw Error('No se puede generar una copia completa: hay datos locales dañados o fuera de los límites. No se ha descartado ningún registro.');}
    return backup;
  },
  inspectBackup,
  import(obj){
    inspectBackup(obj);
    const digits=Number(obj.ajustes?.digits);
    const updates=[['favorites',obj.favoritos],['history',obj.historial.slice(0,100)],['recent',obj.recientes.slice(0,8)],['settings',{digits:validDigit(digits)?digits:3}],...(obj.tema===undefined?[]:[['theme',obj.tema]])];
    // Snapshot de los bytes originales: un fallo a mitad de importación no debe perder el historial.
    let previous;
    try{previous=updates.map(([key])=>[key,localStorage.getItem(PREFIX+key)]);}
    catch{throw Error('No se pudo acceder al almacenamiento local. Conserva la copia de seguridad.');}
    try{
      for(const [key,value] of updates){
        if(!write(key,value))throw Error('No se pudieron guardar todos los datos.');
      }
    }catch{
      let rollbackFailed=false;
      for(const [key,oldValue] of previous){
        try{if(oldValue===null)localStorage.removeItem(PREFIX+key);else localStorage.setItem(PREFIX+key,oldValue);}
        catch{rollbackFailed=true;}
      }
      throw Error(rollbackFailed?'No se pudo restaurar la copia ni revertir por completo el almacenamiento. Conserva el archivo de seguridad.':'No se pudo restaurar la copia: se han recuperado los datos locales anteriores.');
    }
    return true;
  }
};
export function downloadFile(name, content, type='application/json'){const blob=new Blob([content],{type});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
