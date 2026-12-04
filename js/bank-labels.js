// Fuente única de nombres académicos de los 13 bloques: nunca mostrar números aislados.
import {BLOCKS} from './catalog.js';
const byId=new Map(BLOCKS.map(x=>[Number(x.id),x]));
export function blockInfo(id){return byId.get(Number(id))??null;}
export function blockName(id){return blockInfo(id)?.title??'Bloque sin identificar';}
export function blockLabel(id){const b=blockInfo(id);return b?'Bloque '+String(b.id).padStart(2,'0')+' · '+b.title:'Bloque sin identificar';}
export function blockOption(id){const b=blockInfo(id);return b?b.title:'Bloque sin identificar';}
export function blockGroup(id){return blockInfo(id)?.group??'Sin clasificar';}
export function blockDescription(id){return blockInfo(id)?.description??'';}
export function getBankBlocks(){return BLOCKS.map(b=>({...b,count:0}));}
