#!/usr/bin/env python3
"""Regeneración reproducible de oráculos Q.
Los datos se han transcrito de páginas del PDF original mediante revisión visual;
ningún archivo PDF original forma parte de este paquete ni se autoriza su redistribución.
Los valores no se obtienen del motor JS: solo se usan las respuestas existentes para compararlas.
"""
from pathlib import Path
import csv, json, math, hashlib
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/'auditoria_Q'
REF={x['id']:x for x in csv.DictReader(open(ROOT/'auditoria_P/TRAZABILIDAD_192_P.csv',encoding='utf-8-sig',newline=''))}
rows=[]
def add(id, vol, sheet, printed, problem, formula, expected, observation, status='DATOS VISUALES O FÓRMULA ORIGINAL; DESGLOSE DIDÁCTICO'):
    r=REF[id]
    actual=r['respuesta_semilla0']
    isnum=not isinstance(expected,str)
    if isnum:
        val=float(expected)
        if not math.isfinite(val):raise ValueError(id)
        matches=math.isclose(val,float(actual),rel_tol=1e-8,abs_tol=1e-8)
    else:
        val=expected
        matches=(str(actual).strip().upper()==expected.strip().upper())
    if not matches: raise ValueError(f'{id} expected independent {val} vs {actual}')
    rows.append(dict(id=id,bloque=int(r['bloque']),titulo=r['titulo'],volumen=vol,hoja_pdf=sheet,pagina_impresa=printed,problema=problem,formula_o_tabla_revisada=formula,resultado_independiente=val,respuesta_actual_P=actual,unidad=r['unidad_semilla0'],comparacion='COINCIDE' if matches else 'DIVERGE',fuente_directa_Q='HOJA ORIGINAL RENDERIZADA E INSPECCIONADA',naturaleza=status,observacion_documental=observation,certifica_transcripcion_integral='NO',certifica_figuras_completas='NO',certifica_solucion_integral='NO',autorizacion_redistribucion='NO ACREDITADA'))

# I, hoja 64, impresa pp.126-127, problema 4; interpolación lineal de la tabla original.
Xs=[0,20,40,60,80,100]
LIQ=[1200,1170,1115,1045,945,835]
SOL=[1200,1080,1005,935,880,835]
def interp(x,Y):
    i=next(i for i in range(len(Xs)-1) if Xs[i]<=x<=Xs[i+1])
    return Y[i]+(x-Xs[i])*(Y[i+1]-Y[i])/(Xs[i+1]-Xs[i])
for x in [10,30,50,70,90]:
 for name,YS,desc in [('liq',LIQ,'líquidus'),('sol',SOL,'sólidus')]:
    i=next(i for i in range(5) if Xs[i]<=x<=Xs[i+1]); y=interp(x,YS)
    add(f'libro-d-{name}-{x}', 'I',64,'127','4',f'Interpolación de {desc}: ({Xs[i]} % A,{YS[i]} °C) a ({Xs[i+1]} % A,{YS[i+1]} °C) para {x} % A',y,'Interpolación lineal del tramo tabulado; el libro pide también construir el diagrama completo.','TABLA ORIGINAL + INTERPOLACIÓN DIDÁCTICA; NO GRÁFICO ÍNTEGRO')
# I hojas 82-84, impresa 163-167, problemas 20 y 21.
C0=1.2; CE=.77; CA=.02; CFE=6.67
wpro=(C0-CE)/(CFE-CE)*100
wcem=(C0-CA)/(CFE-CA)*100
waus=100-wpro
steel={
 'cem20':(wpro,'(1,20−0,77)/(6,67−0,77)·100'),
 'aus20':(waus,'100−cementita proeutectoide'),
 'cemtotal20':(wcem,'(1,20−0,02)/(6,67−0,02)·100'),
 'ferrita20':(100-wcem,'100−cementita total'),
 'cemeut20':(wcem-wpro,'cementita total−cementita proeutectoide'),
 'perlita20':(waus,'austenita previa→perlita como microconstituyente')
}
for key,(v,formula) in steel.items():
 sheet=82 if key in ['cem20','aus20'] else 83
 add('libro-d-'+key,'I',sheet,'163-165','20',formula,v,'El original redondea fracciones a dos decimales; TECHCALC conserva precisión de entradas 0,77 y 0,02 % C.','REGLA DE LA PALANCA; RESULTADOS DEL LIBRO REDONDEADOS')
C0=4.30; CG=2.11; CE=.77;CA=.02;CFE=6.67
weut=(C0-CG)/(CFE-CG)*100
wtot=(C0-CE)/(CFE-CE)*100
cast={
 'cem21':(weut,'(4,30−2,11)/(6,67−2,11)·100'),
 'aus21':(100-weut,'100−cementita eutéctica'),
 'cem2-21':(wtot,'(4,30−0,77)/(6,67−0,77)·100'),
 'pro21':(wtot-weut,'cementita total−cementita eutéctica'),
 'ferrita21':((CFE-C0)/(CFE-CA)*100,'(6,67−4,30)/(6,67−0,02)·100')}
for key,(v,formula) in cast.items():
 sheet=83 if key in ('cem21','aus21') else 84
 add('libro-d-'+key,'I',sheet,'165-167','21',formula,v,'Comprobar denominadores y fases antes/después de eutéctico/eutectoide. Valores a precisión completa, frente a redondeos impresos.','REGLA PALANCA Y FASES; FRACCIÓN BAJO CONDICIONES DEL PROBLEMA')
# I hoja 87, impresa pp 172-173: tabla TTT 600 °C; gráfico complementario pp 170-173.
start,end=1.58,8.91
for key,formula,val in [
 ('tiempo-inicio','tabla 600 °C: inicio 1,58 s',start),
 ('tiempo-fin','tabla 600 °C: fin 8,91 s',end),
 ('dura','8,91−1,58',end-start),
 ('log-inicio','log10(1,58 s /1 s)',math.log10(start)),
 ('log-fin','log10(8,91 s /1 s)',math.log10(end)),
 ('situacion','1,58 s < 3 s < 8,91 s','ENTRE'),
 ('familia','600 °C dentro de 540–727 °C: perlita (isoterma cualitativa)','PERLITA')]:
    sheet=86 if key=='familia' else 87
    add('libro-d-'+key,'I',sheet,'172-173','2',formula,val,'La coordenada logarítmica es adimensional: x=log10(t/(1 s)); no debe interpretarse como logaritmo físico de una unidad.', 'TTT: DATOS/CURVAS DEL ORIGINAL; NO CCT')
# II hojas 69-70, impresa 137-139, Routh y diagrama de bloques.
for key,formula,v in [
 ('k-min','3·13−(5−k)>0 ⇒ k>−34',-34),
 ('k-max','5−k>0 ⇒ k<5',5),
 ('coef-const','D(s), k=0 ⇒ 5−0',5),
 ('coef-s2','coeficiente de s² en D(s)=s³+3s²+13s+5−k',3),
 ('fila-s1','(3·13−(5−0))/3', (39-5)/3),
 ('estable','−34<0<5','SI'),
 ('bloques-serie','G1·G2=2·3',6),
 ('bloques-paralelo','G1·G2+G3=2·3+4',10),
 ('bloques-lazo','G0/(1+H1·G0), G0=10, H1=0,25',10/(1+.25*10)),
 ('bloques-error','1/(1+H1·G0)=1/3,5',1/(1+.25*10)),
 ('bloques-retro','H1·G0=0,25·10',.25*10)]:
  sheet=69 if key in ('coef-const','coef-s2') else 70
  status='TOPOLOGÍA DEL LIBRO; GANANCIAS NUMÉRICAS INVENTADAS EN TECHCALC' if 'bloques-' in key else 'POLINOMIO ROUTH DEL ORIGINAL Y DESGLOSE'
  add('libro-f-b11-'+key,'II',sheet,'137-139','10 / 12',formula,v,'Las cinco ganancias numéricas del bloque 12 se declaran como adaptación; el libro representa solo las variables G₁,G₂,G₃,H₁.' if 'bloques-' in key else 'Rango abierto −34<k<5: extremos excluidos; comprobar primera columna estrictamente positiva.',status)
# II hoja 91 impresa 181 problema 19, freno Prony m=0.87, brazo 0.955, n=4000 rpm.
g=9.81;m=.87;arm=.955;n=4000;F=m*g;M=F*arm;omega=2*math.pi*n/60;Pu=M*omega;Pi=Pu/.85
Pbar=12*9.81*1e4
# Motor dos tiempos monocilindrico: potencia indicada Pi=pmi*Vd*(n/60); Vd en cm3 multiplicar por 1e6.
Vd=Pi/(Pbar*(n/60))*1e6
for key,formula,v in [
 ('peso','m·g=0,87·9,81',F),('par','m·g·l',M),
 ('omega','2π·4000/60',omega),('potencia','(m·g·l)·(2πn/60)',Pu),
 ('indicada','P_útil/0,85',Pi),('perdidas','P_indicada−P_útil',Pi-Pu),
 ('presion','12 kgf/cm²·9,81 N/kgf·10⁴ cm²/m²',Pbar),
 ('cilindrada','P_indicada/(p_mi·(n/60))·10⁶ [cm³]',Vd)]:
  add('libro-f-b12-prony-'+key,'II',91,'181','19',formula,v,'No introducir a la vez el factor 1/2 de un motor de cuatro tiempos: el problema es de dos tiempos. El libro redondea par 8,15 N·m y potencia útil 3413,86 W; la aplicación calcula antes de redondear.','ORIGINAL: DATOS/GEOMETRÍA Y FÓRMULA; REDONDEOS EXPLÍCITOS')
# II hoja 94 impresa 187 problema 4: esquema sin números. Todos los datos numéricos de TECHCALC son adaptados.
QF,W,LOSS=1000,300,80;QC=QF+W-LOSS
for key,formula,v in [
 ('foco-caliente','Q_c=Q_f+W−pérdidas=1000+300−80',QC),
 ('cop-frigorifico','COP_f=Q_f/W=1000/300',QF/W),
 ('cop-bomba','COP_b=Q_c/W=1220/300',QC/W),
 ('trabajo','W=Q_c+pérdidas−Q_f',QC+LOSS-QF),
 ('perdida','pérdidas=Q_f+W−Q_c',QF+W-QC)]:
  add('libro-f-b12-bomba-'+key,'II',94,'187','4',formula,v,'Los valores 1000/300/80/1220 W NO están en el original; se utilizan únicamente para ilustrar el balance del diagrama Sankey.', 'ADAPTACIÓN NUMÉRICA; SOLO EL BALANCE/DIAGRAMA ES DEL ORIGINAL')
# II hojas 101-103 impresas 201-205, problemas R, RL, RC. El origen redondea reactancia a 10 Ω.
R,U,X=10,220,10;Z=math.hypot(R,X);I=U/Z;P=I*I*R
for key,formula,v in [
 ('r-resistencia','R=10 Ω',R),
 ('r-intensidad','I=U/R=220/10',U/R),
 ('r-potencia-activa','P=U²/R',U*U/R),
 ('r-potencia-reactiva','Q=0 var para carga resistiva pura',0),
 ('rl-impedancia','|Z|=√(R²+X_L²), X_L redondeada a 10 Ω',Z),
 ('rl-intensidad','I=U/|Z|=220/√200',I),
 ('rl-potencia-activa','P=I²·R',P),
 ('rl-potencia-reactiva','Q=+I²·X_L',P),
 ('rl-desfase','φ=atan2(X_L,R) en grados',math.degrees(math.atan2(X,R))),
 ('rc-impedancia','|Z|=√(R²+X_C²), |X_C| redondeada a 10 Ω',Z),
 ('rc-intensidad','I=U/|Z|',I),
 ('rc-potencia-activa','P=I²·R',P),
 ('rc-potencia-reactiva','Q=−I²·|X_C|',-P),
 ('rc-desfase','φ=−atan2(|X_C|,R)',-math.degrees(math.atan2(X,R)))]:
  sheet=101 if key.startswith('r-') else (102 if key.startswith('rl-') else 103)
  add('libro-f-b13-'+key,'II',sheet,'201-205','R / RL / RC',formula,v,'Para el circuito RL, L=0,032 H implica X_L≈10,053 Ω; para RC, C=318 μF implica |X_C|≈10,0097 Ω. La aplicación sigue el redondeo explícito de X=10 Ω; no son los resultados no redondeados de L/C originales.', 'MODELO Y FÓRMULAS ORIGINALES CON REACTANCIAS REDONDEADAS')
# La lista de Q es explícita para evitar fingir cotejos completos o seleccionar tipos automáticamente.
assert len(rows)==66, (len(rows),[(r['id'],r['bloque']) for r in rows])
assert len({r['id'] for r in rows})==len(rows)
assert {r['bloque'] for r in rows}=={5,6,11,12,13}
# Referencias visuales: páginas realmente renderizadas del original, exceptuando algunos de los 66 casos.
# Los pares de páginas con el mismo escaneo abarcan dos páginas impresas consecutivas.
cols=list(rows[0]);
with open(BASE/'COTEJO_CIENTIFICO_66_TIPOS_Q.csv','w',encoding='utf-8-sig',newline='') as f:
 w=csv.DictWriter(f,fieldnames=cols);w.writeheader();w.writerows(rows)
with open(BASE/'ORACULOS_INDEPENDIENTES_66_Q.json','w',encoding='utf8') as f:
 json.dump({r['id']:{'expected':r['resultado_independiente'],'unit':r['unidad'],'reference':f"vol {r['volumen']} PDF {r['hoja_pdf']}", 'formula':r['formula_o_tabla_revisada']} for r in rows},f,ensure_ascii=False,indent=2)
# Archivo estático consumible directamente por el navegador; nunca inserta contenido no escapado.
js={r['id']:{'source':f"Vol. {r['volumen']} · hoja PDF {r['hoja_pdf']} · pp. {r['pagina_impresa']} · problema {r['problema']}",'check':r['formula_o_tabla_revisada'],'limitation':r['observacion_documental'],'status':r['naturaleza']} for r in rows}
(ROOT/'js/trazabilidad-q.js').write_text('''// Incremento Q. Los 66 cotejos confirman relaciones y datos PUNTUALES, nunca transcripciones completas.
export const COTEJO_Q='''+json.dumps(js,ensure_ascii=False,separators=(',',':'))+''';
export function renderEvidenceQ(id,esc){
 const r=COTEJO_Q[id];if(!r)return '';
 return `<details class="evidencia-l evidencia-q"><summary>Incremento Q: cotejo científico de fórmula y valores (parcial)</summary><div class="evidence-body"><p><strong>Referencia:</strong> ${esc(r.source)}</p><p><strong>Relación comprobada:</strong> ${esc(r.check)}</p><p><strong>Tipo:</strong> ${esc(r.status)}</p><p><strong>Advertencia:</strong> ${esc(r.limitation)}</p><p><strong>Límite de auditoría:</strong> el cotejo puntual no certifica el enunciado literal, todos los gráficos, ni la solución íntegra, ni autoriza la reproducción del libro.</p></div></details>`;
}
''',encoding='utf8')
# Estado de las 192 entradas y de las 68 referencias, conservando el no-certificado de las anteriores.
with open(BASE/'ESTADO_192_Q.csv','w',encoding='utf-8-sig',newline='') as f:
 cols=['id','bloque','tipo','recalculado_independientemente_Q','fuente_P','nota_Q','certificacion_literal_integral','licencia']
 w=csv.DictWriter(f,fieldnames=cols);w.writeheader()
 evid={x['id']:x for x in rows}
 for r in REF.values():
  e=evid.get(r['id'])
  w.writerow(dict(id=r['id'],bloque=r['bloque'],tipo=r['titulo'],recalculado_independientemente_Q='SI' if e else 'NO - HEREDADO',fuente_P=r['fuente_aplicacion'],nota_Q=e['observacion_documental'] if e else 'No existe una nueva revisión científica directa en Q',certificacion_literal_integral='NO',licencia='SIN AUTORIZACIÓN ACREDITADA'))
# De 68 ejemplos, no elevar referencia temática a cita exacta.
with open(BASE/'BIBLIOGRAFIA_68_ESTADO_Q.csv','w',encoding='utf-8-sig',newline='') as f:
 reader=csv.DictReader(open(ROOT/'auditoria_P/BIBLIOGRAFIA_68_P.csv',encoding='utf-8-sig',newline=''))
 fields=reader.fieldnames+['revisión_Q','cita_literal_individual_acreditada_Q']
 w=csv.DictWriter(f,fields);w.writeheader()
 for r in reader:
  r['revisión_Q']='Referencia temática heredada, sin certificación literal individual nueva en Q'
  r['cita_literal_individual_acreditada_Q']='NO'
  w.writerow(r)
summary={'version':'v1.15-Q','new_independent_partial_checks':len(rows),'book_pages_total':216,'full_book_page_certifications_new':0,'fully_verified_literal_exercises_new':0,'full_bibliography_verified_new':0,'historical_files_authorized_for_redistribution':0,'types_per_block':{str(b):sum(x['bloque']==b for x in rows) for b in sorted({x['bloque'] for x in rows})}}
(BASE/'RESUMEN_AUDITORIA_Q.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding='utf8')
print(summary)
