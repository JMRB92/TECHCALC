/* Casos cotejados directamente con páginas escaneadas de Castaño y Morán.
 * Se reformulan enunciados, se declaran hipótesis y se recalcula sin redondeo
 * prematuro. Nunca transcribe literalmente diagramas o páginas originales.
 */
const pi=Math.PI;
const format=n=>Number(n.toPrecision(10)).toLocaleString('es-ES',{maximumFractionDigits:7});
const Xc=1/(2*pi*50*318e-6);
const Zrc=Math.hypot(10,Xc);
const Irc=220/Zrc;
const M=1500*(219.2/212)*.985;
const T=200.1*.82*.85;
const args=[
 ['II',18,35,'17',7,'Tren epicicloidal: velocidad del portasatélites','La corona de 42 dientes gira a 4000 rpm, el planetario central tiene 21 dientes y el portasatélites está inicialmente bloqueado. Calcula la velocidad de salida cuando se hace girar la corona y el planetario queda inmóvil.','n2=n3·Z3/(Z3+Z1)','n2=4000·42/(42+21)',4000*42/63,'rpm','Comprobación de Willis: (n3−n2)/(n1−n2)=−Z1/Z3 con n1=0.',x=>Math.abs((4000-x)/(-x)+21/42)<1e-10],
 ['II',18,35,'17',7,'Tren epicicloidal: multiplicación por el portasatélites','Se alimenta el eje del portasatélites a 4000 rpm; la corona de 42 dientes y el planetario de 21 dientes giran según la configuración del problema original, con planetario bloqueado. Calcula la velocidad de la corona cuando el mecanismo multiplica el giro.','n3=n2·(Z3+Z1)/Z3','n3=4000·(42+21)/42',4000*63/42,'rpm','Verificación de la relación de Willis para la corona.',x=>Math.abs(x*42/63-4000)<1e-9],
 ['I',47,92,'5',4,'Motor CC derivación: velocidad en vacío','Un motor en derivación gira a 1500 rpm en carga; tensión 220 V, corriente de inducido 40 A, resistencia 0,2 Ω. En vacío toma 4 A de inducido; la reacción del inducido reduce en carga el flujo un 1,5 % respecto al vacío. Determina la velocidad sin carga.','n0=n·(E0/Ec)·(Φc/Φ0)','n0=1500·[(220−0,2·4)/(220−0,2·40)]·0,985',M,'rpm','La relación de fuerzas contraelectromotrices satisface E=k·n·Φ.',x=>Math.abs((x/1500)/(.985)-(219.2/212))<1e-9],
 ['I',47,92,'5',4,'Motor CC derivación: regulación de velocidad','Con el motor en derivación del problema 5 del volumen I, la velocidad de carga es 1500 rpm y la velocidad calculada en vacío es aproximadamente 1527,679 rpm. Halla la regulación porcentual respecto a la velocidad en carga.','Regulación(%)=100·(n0−nc)/nc','100·(1527,679245−1500)/1500',(M-1500)/1500*100,'%','Se comprueba que n0=nc·(1+regulación/100).',x=>Math.abs(1500*(1+x/100)-M)<1e-9],
 ['I',63,124,'2',5,'Regla de la palanca: fracción sólida','Una aleación contiene 12 g de A y 8 g de B; a 850 °C coexisten sólido (63,5 % de A) y líquido (53 % de A). Halla la fracción en masa de la fase sólida mediante la composición total.','C0=12/(12+8)·100=60%; fs=(C0−CL)/(Cs−CL)','fs=(60−53)/(63,5−53)',(60-53)/(63.5-53),'fracción','Balance de composición: 60 = fs·63,5+(1−fs)·53.',x=>Math.abs(x*63.5+(1-x)*53-60)<1e-10],
 ['I',63,124,'2',5,'Regla de la palanca: fracción líquida','Para el sistema binario del problema 2: composición global 60 % A, líquido 53 % A y sólido 63,5 % A. Determina la fracción másica de líquido.','fl=(Cs−C0)/(Cs−CL)','fl=(63,5−60)/(63,5−53)',(63.5-60)/(63.5-53),'fracción','El resultado complementa a la fase sólida y las fracciones suman uno.',x=>Math.abs(x+(60-53)/(63.5-53)-1)<1e-10],
 ['II',55,108,'12',9,'Charpy: resiliencia de una probeta a −5 °C','Ensayo Charpy con sección 80 mm², péndulo de 40 kg, longitud 3 m, altura inicial 1,53 m y ángulo de elevación posterior 42,83°. Calcula la resiliencia absorbida en J/m² para la probeta a −5 °C.','KCV=m·g·[h1−L(1−cos α)]/S','KCV=40·9,81·[1,53−3(1−cos 42,83°)]/(80·10⁻⁶)',40*9.81*(1.53-3*(1-Math.cos(42.83*pi/180)))/(80e-6),'J/m²','La energía absorbida es positiva y la unidad del área pasa de mm² a m².',x=>Math.abs(x*80e-6-40*9.81*(1.53-3*(1-Math.cos(42.83*pi/180))))<1e-7],
 ['II',103,204,'4',13,'Circuito RC: reactancia capacitiva','Circuito RC serie alimentado con tensión eficaz de 220 V, resistencia de 10 Ω, capacidad 318 μF y frecuencia 50 Hz. Determina el valor de la reactancia capacitiva sin redondear prematuramente.','Xc=1/(2πfC)','Xc=1/(2π·50·318·10⁻⁶)',Xc,'Ω','Se verifica Xc·2π·50·318·10⁻⁶=1.',x=>Math.abs(x*2*pi*50*318e-6-1)<1e-10],
 ['II',103,204,'4',13,'Circuito RC: intensidad eficaz','Para el circuito RC serie de 220 V eficaces, R=10 Ω, C=318 μF y f=50 Hz, determina la intensidad eficaz.','Z=√(R²+Xc²); I=U/Z','I=220/√[10²+(1/(2π·50·318·10⁻⁶))²]',Irc,'A','La magnitud de Z multiplicada por I reproduce 220 V.',x=>Math.abs(x*Zrc-220)<1e-9],
 ['II',103,204,'4',13,'Circuito RC: potencia activa','Calcula la potencia activa de la resistencia de 10 Ω del circuito RC serie alimentado a 220 V y 50 Hz con C=318 μF. Usa la intensidad eficaz obtenida con el condensador.','P=R·I²','P=10·[220/√(10²+Xc²)]²',10*Irc*Irc,'W','Se verifica P=U·I·cosφ, donde cosφ=R/Z.',x=>Math.abs(x-220*Irc*(10/Zrc))<1e-8],
 ['II',103,204,'4',13,'Circuito RC: potencia reactiva capacitiva','En el circuito RC serie del problema 4 (220 V eficaces, 10 Ω, 318 μF, 50 Hz), halla la potencia reactiva, con el signo capacitivo.','Q=−Xc·I²','Q=−[1/(2π·50·318·10⁻⁶)]·[220/Z]²',-Xc*Irc*Irc,'var','El signo negativo identifica un circuito capacitivo; S²=P²+Q².',x=>Math.abs((220*Irc)**2-(10*Irc*Irc)**2-x*x)<1e-5],
 ['II',88,175,'15',12,'Motor Stirling: rendimiento teórico','Motor Stirling: el trabajo ideal por ciclo es 200,1 J y el calor recibido de foco caliente 268,4 J. Calcula el rendimiento térmico del ciclo teórico.','ηt=100·Wt/Qc','ηt=100·200,1/268,4',100*200.1/268.4,'%','La multiplicación ηt·Qc/100 recupera 200,1 J.',x=>Math.abs(x*268.4/100-200.1)<1e-9],
 ['II',89,176,'15',12,'Motor Stirling: trabajo útil por ciclo','En el motor Stirling del problema 15, el ciclo ideal desarrolla 200,1 J. El trabajo indicado representa el 82 % del ideal y las pérdidas mecánicas son el 15 % del indicado. Calcula el trabajo útil por ciclo.','Wu=Wt·ηd·ηm','Wu=200,1·0,82·0,85',T,'J','El trabajo útil es menor que el indicado 164,082 J.',x=>x>0&&x<200.1*.82&&Math.abs(x/.85-200.1*.82)<1e-9],
 ['II',89,176,'15',12,'Motor Stirling: potencia útil a 400 rpm','Un motor Stirling realiza un ciclo por revolución y entrega un trabajo útil de 139,4697 J por ciclo. A 400 rpm, calcula la potencia útil media en vatios.','P=Wu·n/60 (un ciclo/revolución)','P=139,4697·400/60',T*400/60,'W','La potencia por 60/400 reproduce el trabajo por ciclo.',x=>Math.abs(x*60/400-T)<1e-9]
];
export const BOOK_CASES=Object.freeze(args.map((a,i)=>{
 const [vol,pdf,page,prob,block,title,statement,formula,subst,answer,unit,check,verify]=a;
 if(!Number.isFinite(answer)||!verify(answer))throw Error('Falló contraste '+title);
 const id='TC-LIB-'+vol+'-'+String(pdf).padStart(3,'0')+'-'+String(i+1).padStart(2,'0');
 return Object.freeze({id,slug:'caso/'+id,kind:'verified-case',block,subject:title,title,
  level:'Avanzado',provenance:'REFERENCIA_DOCUMENTAL',sourceType:'ORIGINAL_REFORMULADO',
  sourcePage:'Volumen '+vol+' · p. '+page+' (PDF, hoja '+pdf+') · problema '+prob,
  keywords:[title,'problema de libro','fuente cotejada',vol,'original'],
  statement,assumptions:['Modelo y datos del problema contrastados con la página escaneada.','Enunciado reformulado y resultados recalculados conservando precisión.'],
  hints:['Identifica las magnitudes y anota las unidades antes de operar.','Escribe la fórmula general, con signos y constantes.','Sustituye los datos y realiza después la comprobación.'],
  steps:[
   {title:'Interpretación del enunciado',formula:'Magnitudes y condiciones del ejercicio',description:statement},
   {title:'Fórmula general y despeje',formula,description:'Se identifica la relación matemática aplicable a la incógnita del ejercicio.'},
   {title:'Sustitución con datos',formula,substitution:subst,description:'Los valores de la página original se sustituyen con unidades coherentes.'},
   {title:'Resolución numérica',formula:subst,substitution:format(answer)+' '+unit,description:'El cálculo se efectúa sin redondeos intermedios que alteren la respuesta final.'},
   {title:'Comprobación del resultado',formula:check,substitution:'La identidad de control se verifica numéricamente.',description:'El modelo inverso o principio de conservación es consistente con los datos.'}
  ],
  answer,unit,question:title+' ('+unit+')',tolerance:Math.max(1e-4,Math.abs(answer)*0.0001)
 });
}));
export const BOOK_CASE_COUNT=BOOK_CASES.length;
