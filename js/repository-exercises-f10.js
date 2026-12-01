import {item,pack,choose} from './repository-exercises-f-common.js';
export const TYPES_F10=[
 item(10,'uni-luz','Interruptor unipolar: estado de lámpara',117,59,1,'Básico',true),
 item(10,'uni-fase','Conductor que debe cortar el mando unipolar',117,59,1,'Básico'),
 item(10,'bipolar-polos','Interruptor bipolar: contactos simultáneos',118,60,2,'Básico'),
 item(10,'bipolar-luz','Interruptor bipolar: continuidad del circuito',118,60,2,'Básico',true),
 item(10,'toma-independiente','Circuito de tomas independiente del alumbrado',119,60,3,'Básico'),
 item(10,'toma-proteccion','Protección de una base de enchufe',119,60,3,'Intermedio'),
 item(10,'dos-mandos','Punto de luz conmutado desde dos sitios',120,61,4,'Básico'),
 item(10,'dos-estado','Conmutada: estado con dos selectores',120,61,4,'Intermedio',true),
 item(10,'tres-mandos','Punto de luz conmutado desde tres sitios',121,61,5,'Básico'),
 item(10,'tres-cruce','Conmutada de tres puntos: número de cruces',121,61,5,'Intermedio')
];
const REG=new Map(TYPES_F10.map(x=>[x.id,x]));
export function exerciseF10(id,seed){
 const m=REG.get(id);if(!m||!Number.isInteger(seed)||seed<0)throw Error('Tipo/semilla B10 no válido');
 const key=id.split('b10-')[1];let prompt,answer,unit='',steps=[],model='',diagram;
 const state=choose(seed,1,[0,1,0]);const a=choose(seed,0,[1,0,1]);const b=choose(seed,0,[0,1,1]);const c=choose(seed,0,[1,0,1]);
 if(key==='uni-luz') {answer=state?'ENCENDIDA':'APAGADA';unit='estado';prompt=`En un punto de luz didáctico controlado con interruptor unipolar, el contacto está ${state?'CERRADO':'ABIERTO'}. Escribe ENCENDIDA o APAGADA para el estado de la lámpara.`;steps=['El mando unipolar interrumpe únicamente la fase de la rama de alumbrado.',`Contacto ${state?'cerrado: circula corriente':'abierto: no existe camino cerrado'}.`,`Lámpara ${answer}.`];}
 else if(key==='uni-fase'){answer='FASE';unit='conductor';prompt='Según el esquema funcional del problema 1, ¿qué conductor debe interrumpir el interruptor unipolar para controlar la lámpara? Responde FASE o NEUTRO.';steps=['La fuente entra por fase L y neutro N.','El símbolo del interruptor S aparece en serie con el conductor L.','Por tanto, el contacto se dispone en la FASE.'];}
 else if(key==='bipolar-polos'){answer=2;unit='polos';prompt='En el circuito de un punto de luz con interruptor BIPOLAR del problema 2, ¿cuántos conductores se abren simultáneamente al desconectar?';steps=['Un interruptor bipolar dispone de dos contactos mecánicamente vinculados.','Ambos contactos actúan juntos.','Se abren 2 conductores simultáneamente.'];}
 else if(key==='bipolar-luz'){answer=state?'ENCENDIDA':'APAGADA';unit='estado';prompt=`El mando bipolar de un punto de luz tiene sus dos contactos ${state?'CERRADOS':'ABIERTOS'}. ¿La lámpara queda ENCENDIDA o APAGADA?`;steps=['Para establecer corriente deben existir tanto alimentación como retorno.',`Ambos polos están ${state?'cerrados':'abiertos'}.`,`Resultado: ${answer}.`];}
 else if(key==='toma-independiente'){answer='SI';unit='respuesta SI/NO';prompt='En el esquema del problema 3, la lámpara se apaga con S. ¿Puede seguir alimentada la toma X, cuya alimentación es independiente del alumbrado? Responde SI o NO.';steps=['La lámpara E tiene un mando unipolar propio.','La base X pertenece a otra rama independiente en el esquema.','El mando de la lámpara no interrumpe la alimentación de X: SI.'];}
 else if(key==='toma-proteccion'){answer='TIERRA';unit='conductor';prompt='En el material del problema 3 se menciona una base de enchufe con TT. ¿Qué función adicional debe identificarse en esa toma: TIERRA o SEGUNDA FASE?';steps=['La sigla TT en el material significa toma de tierra.','La figura omite la línea de protección en parte del dibujo; no significa que pueda suprimirse.','Respuesta: TIERRA.'];}
 else if(key==='dos-mandos'){answer=2;unit='puntos';prompt='El circuito del problema 4 permite encender y apagar una lámpara desde ¿cuántos puntos de mando?';steps=['El diagrama contiene conmutadores simples S1 y S2.','Cualquiera de los dos puede modificar el camino eléctrico.','Son 2 puntos de mando.'];}
 else if(key==='dos-estado'){answer=a===b?'ENCENDIDA':'APAGADA';unit='estado';prompt=`MODELO DIDÁCTICO: dos conmutadores de dos vías, unidos con viajeros rectos. Selector S1 en posición ${a}; selector S2 en ${b}. ¿La lámpara está ENCENDIDA o APAGADA?`;steps=['Con viajeros rectos se establece continuidad cuando ambos conmutadores seleccionan el mismo viajero.',`Se compara ${a} con ${b}.`,`Resultado ${answer}. Este convenio de posiciones se declara aquí; no se deduce del dibujo espacial del libro.`];}
 else if(key==='tres-mandos'){answer=3;unit='puntos';prompt='¿Desde cuántos puntos puede gobernarse la lámpara en el problema 5 del volumen II?';steps=['Se identifican los mandos S1, S2 y S3.','Los extremos son conmutadores y el central incorpora el cruce.','Se controla desde 3 puntos.'];}
 else if(key==='tres-cruce'){answer=1;unit='conmutadores de cruce';prompt='Para controlar una lámpara desde tres puntos como en el problema 5, ¿cuántos conmutadores de cruce hay entre los dos extremos?';steps=['Hay dos conmutadores simples en los extremos.','Para añadir un tercer mando se utiliza un conmutador de cruce en medio.','Resultado: 1 cruzamiento.'];}
 else throw Error('B10 sin implementación');
 const sourceMaterial={
  'uni-luz':'Materiales descritos en el problema 1: alimentación histórica de 220 V, interruptor unipolar, portalámparas, lámpara y conductor flexible de 1,5 mm².',
  'uni-fase':'Materiales descritos en el problema 1: alimentación histórica de 220 V, interruptor unipolar, portalámparas, lámpara y conductor flexible de 1,5 mm².',
  'bipolar-polos':'Materiales descritos en el problema 2: dos conductores de fase L1/L2 a 220 V históricos, interruptor bipolar de dos polos, portalámparas, lámpara y conductor flexible de 1,5 mm².',
  'bipolar-luz':'Materiales descritos en el problema 2: dos conductores de fase L1/L2 a 220 V históricos, interruptor bipolar de dos polos, portalámparas, lámpara y conductor flexible de 1,5 mm².',
  'toma-independiente':'Materiales descritos en el problema 3: alimentación y protección separadas para luz y toma, interruptor, portalámparas, lámpara, base con toma de tierra, conductores citados de 1,5 mm² (luz) y 2,5 mm² (tomas).',
  'toma-proteccion':'Materiales descritos en el problema 3: alimentación y protección separadas para luz y toma, interruptor, portalámparas, lámpara, base con toma de tierra, conductores citados de 1,5 mm² (luz) y 2,5 mm² (tomas).',
  'dos-mandos':'Materiales descritos en el problema 4: dos conmutadores de dos vías, portalámparas, lámpara y conductor flexible histórico de 1,5 mm².',
  'dos-estado':'Materiales descritos en el problema 4: dos conmutadores de dos vías, portalámparas, lámpara y conductor flexible histórico de 1,5 mm².',
  'tres-mandos':'Materiales descritos en el problema 5: dos conmutadores extremos, uno de cruce, lámpara, portalámparas, toma de corriente y conductores históricos de 1,5 mm² (luz) y 2,5 mm² (toma).',
  'tres-cruce':'Materiales descritos en el problema 5: dos conmutadores extremos, uno de cruce, lámpara, portalámparas, toma de corriente y conductores históricos de 1,5 mm² (luz) y 2,5 mm² (toma).'
 };
 diagram={kind:'installation-f',key,state,a,b,c};model='Circuito funcional ideal, sin instrucciones de ejecución en instalaciones reales';
 steps.push(sourceMaterial[key]);
 if(key==='dos-mandos'||key==='dos-estado')steps.push('La topología incluye dos conductores viajeros. Dos interruptores simples en serie NO sustituyen a los conmutadores de dos vías.');
 if(key==='tres-mandos'||key==='tres-cruce')steps.push('La topología incluye dos viajeros y un elemento de cruce central; no son tres simples interruptores en serie.');
 steps.push('Los dibujos originales utilizan ejemplos históricos de 220 V y listados de materiales de la época: no constituyen una guía normativa de montaje.');
 return pack(m,seed,{prompt,answer,answerType:typeof answer==='string'?'text':'number',unit,steps,diagram,model});
}
