const PREFIX = 'techcalc.v101.';
function read(key, fallback){ try {const s=localStorage.getItem(PREFIX+key);return s===null?fallback:JSON.parse(s);}catch{return fallback;} }
function write(key, value){try{localStorage.setItem(PREFIX+key,JSON.stringify(value));return true;}catch{return false;}}
export const data = {
  theme: ()=>read('theme','claro'), setTheme:v=>write('theme',v),
  favorites:()=>read('favorites',[]), setFavorites:v=>write('favorites',v),
  history:()=>read('history',[]), setHistory:v=>write('history',v.slice(0,100)),
  recent:()=>read('recent',[]), setRecent:v=>write('recent',v.slice(0,8)),
  settings:()=>read('settings',{digits:3}), setSettings:v=>write('settings',v),
  export:()=>({version:1,fecha:new Date().toISOString(),favoritos:data.favorites(),historial:data.history(),recientes:data.recent(),ajustes:data.settings()}),
  import(obj){
    if(!obj||obj.version!==1||!Array.isArray(obj.favoritos)||!Array.isArray(obj.historial)||!Array.isArray(obj.recientes))throw new Error('Formato de copia no reconocido.');
    if(obj.favoritos.length>100||obj.historial.length>1000||obj.recientes.length>100)throw new Error('La copia supera los límites permitidos.');
    const strings=v=>v.every(x=>typeof x==='string'&&x.length<100);
    if(!strings(obj.favoritos)||!strings(obj.recientes))throw new Error('La copia contiene identificadores incorrectos.');
    if(!obj.historial.every(x=>x&&typeof x.tool==='string'&&x.form&&typeof x.form==='object'&&!Array.isArray(x.form)))throw new Error('Historial incorrecto.');
    const digits=Number(obj.ajustes?.digits);
    const updates=[['favorites',obj.favoritos],['history',obj.historial.slice(0,100)],['recent',obj.recientes.slice(0,8)],['settings',{digits:Number.isInteger(digits)&&digits>=0&&digits<=8?digits:3}]];
    const old=updates.map(([key])=>[key,read(key,null)]);
    for (const [key,value] of updates){
      if(!write(key,value)){
        for(const [oldKey,oldValue] of old)try{
          if(oldValue===null)localStorage.removeItem(PREFIX+oldKey);
          else write(oldKey,oldValue);
        }catch{}
        throw Error('No se pudo restaurar la copia: almacenamiento bloqueado o sin espacio. Conserva el archivo de seguridad.');
      }
    }
    return true;
  }
};
export function downloadFile(name, content, type='application/json'){const blob=new Blob([content],{type});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
