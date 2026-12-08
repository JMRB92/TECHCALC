/* Auditoría adicional: DOC originales que aportan procedimientos nuevos.
 * Fuente identificada por ruta exacta dentro del ZIP aportado.
 * Enunciados reformulados y resultados numéricos verificados con SI.
 */
const PI=Math.PI,G0=9.80665,CV=735.49875;
const fmt=n=>Number(n.toPrecision(11)).toLocaleString('es-ES',{maximumFractionDigits:8});
const tor=2*CV/(2*PI*250/60);
const shear=2*tor/(PI*.03**3);
const shearMax=400*98066.5;
const Mlim=shearMax*PI*.05**3/2;
const G=810000*98066.5;
const i0=.015*200000/(Math.sqrt(3)*6000);
const pf=950/(Math.sqrt(3)*6000*i0);
const swept=PI*.08**2/4*.08;
const ratio=(swept+44e-6)/(44e-6);
const files={
 shaft:'16 Esfuerzos en vigas y dimensionado. Isostática/Problemas/Problemas TORSIÓN.doc',
 transformer:'0 Examenes de oposición/examenes_ opo_tecno/Problema_transformador andalucia 98.doc',
 leon:'0 Examenes de oposición/examenes_ opo_tecno/Examen Oposiciones Tecnología León Junio-96.doc'
};
const inputs=[
 [1,7,'Torsión de eje macizo: tensión tangencial máxima',files.shaft,'Problema 1',
 'Un eje macizo de radio 0,03 m transmite 2 CV a 250 rpm. Calcula la tensión cortante máxima en Pa, suponiendo sección circular maciza y potencia mecánica íntegramente transmitida.',
 'Mt=P/ω; τmax=2Mt/(πr³)','Mt=(2·735,49875)/(2π·250/60); τmax=2Mt/(π·0,03³)',shear,'Pa',
 x=>Math.abs(x*PI*.03**3/2-tor)<1e-8,'τmax·J/r=Mt'],
 [2,7,'Torsión de eje macizo: ángulo de giro',files.shaft,'Problema 1',
 'El eje anterior tiene longitud 1 m, radio 0,03 m y módulo transversal G=810000 kp/cm². Con el par transmitido por 2 CV a 250 rpm, determina el ángulo de torsión en radianes.',
 'θ=Mt L/(GJ); J=πr⁴/2','θ=56,1879656·1 / [(810000·98066,5)·(π·0,03⁴/2)]',tor/(G*(PI*.03**4/2)),'rad',
 x=>Math.abs(x*G*PI*.03**4/2-tor)<1e-9,'θ G J/L=Mt'],
 [3,7,'Torsión: potencia máxima de un eje por tensión admisible',files.shaft,'Problema 2',
 'Un eje macizo de diámetro 10 cm gira a 450 rpm y admite una tensión cortante máxima de 400 kp/cm². Halla la potencia transmisible en CV, con 1 CV=735,49875 W.',
 'Mt=τadm πr³/2; P=Mt ω','P=(400·98066,5)·π·0,05³/2·(2π·450/60)/735,49875',Mlim*(2*PI*450/60)/CV,'CV',
 x=>Math.abs(x*CV/(2*PI*450/60)-Mlim)<1e-8,'P=Mt·ω'],
 [4,7,'Torsión de eje hueco: cortante máximo',files.shaft,'Problema 3',
 'Un eje tubular tiene diámetro exterior de 8 cm e interior de 4 cm. Soporta un par de 500 kp·m. Calcula la tensión tangencial máxima en Pa.',
 'τmax=Mt·R/Jp; Jp=π(De⁴−Di⁴)/32','τmax=(500·9,80665)·0,04/[π(0,08⁴−0,04⁴)/32]',(500*G0)*.04/(PI*(.08**4-.04**4)/32),'Pa',
 x=>Math.abs(x*(PI*(.08**4-.04**4)/32)/.04-500*G0)<1e-8,'τmax·Jp/R=Mt'],
 [5,13,'Transformador trifásico: intensidad de vacío',files.transformer,'Andalucía 1998',
 'Un transformador trifásico de 200 kVA y 6000 V entre fases (primario) consume en vacío el 1,5 % de la corriente nominal. Calcula la intensidad eficaz de vacío del primario.',
 'I1n=Sn/(√3·U1); I0=0,015·I1n','I0=0,015·200000/(√3·6000)',i0,'A',
 x=>Math.abs(x*Math.sqrt(3)*6000/.015-200000)<1e-8,'I0/In=0,015'],
 [6,13,'Transformador trifásico: desfase en ensayo de vacío',files.transformer,'Andalucía 1998',
 'El transformador trifásico anterior tiene ULL=6000 V, Snom=200 kVA, I0=1,5 % de la nominal y potencia medida P0=950 W. Halla el desfase φ0 a partir del factor de potencia de vacío.',
 'cosφ0=P0/(√3·ULL·I0); φ0=arccos(cosφ0)','φ0=arccos[950/(√3·6000·(0,015·200000/(√3·6000)))]·180/π',Math.acos(pf)*180/PI,'°',
 x=>Math.abs(Math.cos(x*PI/180)-pf)<1e-10,'√3·U·I0·cosφ0=P0'],
 [7,12,'Motor Otto: relación volumétrica de compresión',files.leon,'Problema 4',
 'Un motor monocilíndrico de cuatro tiempos tiene diámetro 80 mm, radio de cigüeñal 40 mm y cámara de combustión 44 cm³. Calcula la relación de compresión usando una carrera de 80 mm.',
 'ε=(Vc+Vdesplazado)/Vc; Vdesplazado=π D² carrera/4','ε=[44·10⁻⁶+π·0,08²·0,08/4]/(44·10⁻⁶)',ratio,'sin unidad',
 x=>Math.abs((x-1)*44e-6-swept)<1e-12,'Vc·(ε−1)=Vdesplazado'],
 [8,12,'Ciclo Otto ideal: rendimiento teórico',files.leon,'Problema 4',
 'Para un motor Otto ideal con relación de compresión calculada a partir de diámetro 80 mm, carrera 80 mm, cámara de 44 cm³ y exponente adiabático γ=1,33, calcula el rendimiento térmico ideal en porcentaje.',
 'ηOtto=100·(1−1/ε^(γ−1))','η=100·[1−1/(10,13917863^(1,33−1))]',100*(1-1/ratio**(.33)),'%',
 x=>Math.abs((1-x/100)*ratio**(.33)-1)<1e-10,'(1−η/100)·ε^(γ−1)=1'],
 [9,12,'Motor de pistón: velocidad media durante una carrera',files.leon,'Problema 4',
 'El pistón de un motor recorre una carrera de 80 mm. A 3000 revoluciones por minuto, calcula su velocidad lineal media en valor absoluto durante un recorrido completo de subida y bajada por vuelta.',
 'vm=2·carrera·rpm/60','vm=2·0,08·3000/60',2*.08*3000/60,'m/s',
 x=>Math.abs(x*60/(2*.08)-3000)<1e-9,'vm·60/(2·carrera)=rpm']
];
const vals=inputs.map(([idx,block,title,file,exercise,statement,formula,substitution,answer,unit,verify,check])=>{
 if(!Number.isFinite(answer)||!verify(answer))throw Error('Cálculo incorrecto en '+title);
 const id='TC-DOC-AUD-'+String(idx).padStart(3,'0');
 return Object.freeze({id,slug:'caso/'+id,kind:'verified-case',block,subject:title,title,level:'Avanzado',
 provenance:'REFERENCIA_DOCUMENTAL',sourceType:'ORIGINAL_REFORMULADO',
 sourcePage:'ZIP ++EJERCICIOS · '+file+' · '+exercise,
 keywords:[title,'documento Word','auditoría documental','modelo nuevo'],
 statement,assumptions:['Modelo y unidades reproducidos a partir del problema identificado.','Enunciado reformulado, con constantes y conversiones de unidades explícitas.'],
 hints:['Escribe las magnitudes disponibles y sus unidades.','Convierte todas las magnitudes al mismo sistema.','Aplica el despeje y comprueba la sustitución.'],
 steps:[
 {title:'Datos e incógnita',formula:'Relación física descrita',description:statement},
 {title:'Fórmula general',formula,description:'Relaciona las magnitudes del ejercicio.'},
 {title:'Sustitución numérica',formula,substitution,description:'Sustituye los valores ya convertidos.'},
 {title:'Resultado',formula:substitution,substitution:fmt(answer)+' '+unit,description:'Resultado numérico sin redondeo prematuro.'},
 {title:'Comprobación',formula:check,substitution:'La igualdad se verifica numéricamente.',description:'El cálculo recupera la condición original.'}
 ],answer,unit,question:title+' ('+unit+')',tolerance:Math.max(1e-5,Math.abs(answer)*1e-4)});
});
export const DOC_AUDIT_CASES=Object.freeze(vals);
export const DOC_AUDIT_COUNT=vals.length;
