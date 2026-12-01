from pathlib import Path
import csv,json,math,hashlib
r=Path(__file__).resolve().parents[1]; out=r/'auditoria_R';out.mkdir(exist_ok=True)
pi=math.pi
entries={}
def add(id, value, vol, sheet, printed, equation, observation, model):
 assert id not in entries
 entries[id]={'id':id,'expected':value,'volumen':vol,'hoja_pdf':sheet,'pagina_impresa':printed,'modelo':model,'ecuacion_contrastada':equation,'observacion':observation,'certificacion_literal_integral':'NO','figura_original_reproducida':'NO','derechos_publicacion':'NO ACREDITADOS'}
# Fuente: volumen II, PDF hojas 9-10, problema 3, 3000 rpm, d1=0.10, d2=0.30, M1=500 N·m y rendimiento 0.9
pulleys='Problema 3 del libro; entradas originales 3000 rpm, 0,10/0,30 m, 500 N·m y η=0,90. Cálculos desglosados; no transcripción del problema completo.'
for id,v,e,pg in [
 ('ratio',3,'i=d₂/d₁=0,30/0,10',9),('rpm',1000,'n₂=n₁/i',9),('torque',1350,'M₂=η·i·M₁',9),
 ('power-in',500*2*pi*3000/60,'P₁=M₁·2π·n₁/60',9),('power-out',1350*2*pi*1000/60,'P₂=M₂·2π·n₂/60',9),
 ('output-1500',100*.30/(3000/1500),'d₁=100·d₂/(n₁/n₂) [cm]',10),('output-675',100*.10*(675/(.9*500)),'d₂=100·d₁·M₂/(η·M₁) [cm]',10)]:
 add(f'libro-e-b7-{id}',v,'II',pg,17 if pg==9 else 18,e,pulleys,'CÁLCULO ANALÍTICO DE DATOS DEL LIBRO')
plan='El libro emplea Zcorona=42, Zsolar=21, Zsatélite=12; la condición coaxial estándar 42=21+2·12 no se cumple. Willis se aplica idealmente, pero no verifica la geometría física dibujada.'
for suffix,v,eq in [('planet-carrier',4000*42/(42+21),'n_porta=n_corona·Zcorona/(Zcorona+Zsolar)'),('planet-ratio',4000/(4000*42/63),'i=n_entrada/n_salida'),('planet-ring',4000*63/42,'n_corona=n_porta·(Zcorona+Zsolar)/Zcorona'),('planet-geometry',21+2*12,'Zcorona_coaxial=Zsolar+2·Zsatélite')]:
 add(f'libro-e-b7-{suffix}',v,'II',18,35,eq,plan,'RELACIÓN IDEAL; GEOMETRÍA ORIGINAL NO REALIZABLE')
# B8 volumen II páginas 61-62 (hojas 31-32).
D=.03;d=.01;L=.05;p=8e5;eta=.85;n=8; spring=50
A=pi*D*D/4;Ar=pi*(D*D-d*d)/4
Vi=A*L; Vr=Ar*L
b8='Cálculo a partir de diámetro 30 mm, presión manométrica 8 bar, carrera 50 mm, 8 ciclos/min y η=0,85; para gas a 1 bar se usa presión absoluta 9 bar y proceso isotermo ideal.'
for suffix,v,eq in [
 ('single-force-ideal',p*A-spring,'F=(p·πD²/4)−50 N'),('single-force-real',eta*(p*A-spring),'F_real=η·F_ideal'),
 ('single-volume',Vi*1e3,'V=πD²L/4'),('single-flow',Vi*1e3*n,'Q=V·8 ciclos/min'),
 ('single-normal',Vi*1e3*n*9,'Q_1bar=Q_9bar·9/1'),('single-power',eta*p*Vi*n/60,'P_convención_libro=ηpQ, Q en m³/s')]:
 obs=b8+((' ADVERTENCIA: la potencia ηpQ no resta el trabajo del muelle; si se modela la potencia neta η(pA−Fmuelle)·L·8/60 se obtiene 2,92109 W, distinta de 3,20442 W.' ) if suffix=='single-power' else '')
 add('libro-e-b8-'+suffix,v,'II',31,61,eq,obs,'DATOS Y FÓRMULAS COTEJADOS; APROXIMACIONES')
for suffix,v,eq in [
 ('double-advance',p*A,'F_av=p·πD²/4'),('double-return',p*Ar,'F_re=p·π(D²−d²)/4'),
 ('double-force-real',eta*p*Ar,'F_real_ret=ηp·π(D²−d²)/4'),('double-volume',(Vi+Vr)*1e3,'V_ciclo=L(A_pistón+A_anular)'),
 ('double-flow',(Vi+Vr)*1e3*n,'Q=V_ciclo·8'),('double-normal',(Vi+Vr)*1e3*n*9,'Q_norm=Q_9bar·9/1')]:
 add('libro-e-b8-'+suffix,v,'II',32,62,eq,b8+' El libro también incluye potencia del ciclo completo, no modelada en los seis subapartados actuales del ejercicio.', 'DATOS Y FÓRMULAS COTEJADOS; SUBAPARTADO DESGLOSADO')
# B9 vol2 hoja 48 libro pag94-95; curva E. Hoja 52 p102-103.
A0=pi*45**2/4;sig=111330/A0; E=207000
b91='Problema 2: original D=45 mm, L=300 mm, F=111,33 kN, tensión proporcional 89 MPa, E ≈207·10³ MPa. La aplicación calcula el subapartado de la zona proporcional y no simula la deformación plástica de los demás casos.'
for suffix,v,eq in [
 ('area',A0,'A₀=π·45²/4'),('stress',sig,'σ=111330/A₀ (N/mm²=MPa)'),('strain',sig/E,'ε=σ/207000'),
 ('elongation',sig/E*300,'ΔL=ε·300 mm'),('length',300+sig/E*300,'L=L₀+ΔL'),('allowable',89*A0,'F_máx_proporcional=89 MPa·A₀ (sin coeficiente de seguridad)')]:
 add('libro-e-b9-'+suffix,v,'II',48,95,eq,b91+(' El libro pide, en otro apartado, aplicar un coeficiente de seguridad 1,8; este tipo de TECHCALC pregunta la fuerza en el límite proporcional sin ese coeficiente. Tampoco debe confundirse 89 MPa con el límite elástico 130 MPa.' if suffix=='allowable' else ''),'DATOS ORIGINALES CON DESGLOSE Y APROXIMACIÓN E')
A1=pi*12.8**2/4
b92='Problema 6: d₀=12,8 mm, L₀=50,8 mm, d_u=10,9 mm, L_u=54,1 mm, Q=(ε=0,01;σ=82,5 MPa), σ₀,₂=118,5 MPa y R=157,5 MPa. Se utiliza la curva del libro, no se extrapola Hooke en plasticidad.'
for suffix,v,eq in [
 ('young',82.5/.01,'E=σ_Q/ε_Q'),('yield',118.5*A1,'F_0,2=118,5·A₀'),('rupture',157.5*A1,'F_R=157,5·A₀'),
 ('ductility',100*(54.1-50.8)/50.8,'A%=100·(54,1−50,8)/50,8'),('necking',100*(1-(10.9/12.8)**2),'Z%=100·[1−(10,9/12,8)²]'),
 ('resilience',.5*8250e6*.016**2,'U=½·E(Pa)·ε² con ε=0,016')]:
 obs=b92+(' ADVERTENCIA: el área triangular ideal hasta ε=0,016 implica σ=132 MPa, superior al límite convencional 118,5 MPa; es una idealización del libro, no una energía elástica recuperable certificada.' if suffix=='resilience' else '')
 add('libro-e-b9-'+suffix,v,'II',52,103,eq,obs,'DATOS Y FÓRMULA DEL LIBRO; CASO IDEALIZADO' if suffix=='resilience' else 'DATOS ORIGINALES; SUBAPARTADO DESGLOSADO')
assert len(entries)==35,len(entries)
# enrich with app source fields via previously generated seeds (no answer used to calculate expected)
seeds=json.loads((r/'auditoria_N/SEMILLAS0_192_N.json').read_text(encoding='utf8'))
print('seeds',type(seeds),str(seeds)[:350]);
for id,row in entries.items():
 # use only source metadata from indexed seeds, or from imported mapping; never calculate from the app
 row['oraculo']='CÁLCULO PYTHON INDEPENDIENTE SOBRE DATOS LITERALMENTE LEÍDOS DE ESCANEOS'
 row['evidencia_imagen']=f'Volumen {row["volumen"]}, hoja {row["hoja_pdf"]} del PDF, página impresa {row["pagina_impresa"]}'
 # The manual visual check is limited to parts printed on the scan.
 row['verificacion_de_figuras']='INSPECCIÓN VISUAL PARCIAL DEL ORIGINAL; NO CERTIFICACIÓN INTEGRAL'
with (out/'COTEJOS_INDEPENDIENTES_35_R.csv').open('w',newline='',encoding='utf-8-sig') as f:
 w=csv.DictWriter(f,fieldnames=list(next(iter(entries.values())).keys()),extrasaction='ignore');w.writeheader();w.writerows(entries.values())
(out/'ORACULOS_35_R.json').write_text(json.dumps(entries,ensure_ascii=False,indent=2),encoding='utf8')
# snapshot only of original scan volume checks (not redistribution)
for i in [1,2]:
 src=r/'originales_no_distribuidos'/f'Libro_volumen_{i}.pdf'
 print('scan original opcional',i,hashlib.sha256(src.read_bytes()).hexdigest() if src.exists() else 'NO INCLUIDO POR DERECHOS')
print('entries',len(entries))
