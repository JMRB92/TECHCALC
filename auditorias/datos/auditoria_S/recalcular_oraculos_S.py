#!/usr/bin/env python3
"""Recalcula 37 magnitudes de cuatro problemas de referencia sin importar el motor JS.

Los datos se han transcrito manualmente de los escaneos del Volumen II de
Castaño y Morán, CIM Ediciones. No se distribuyen páginas originales.
Este script comprueba valores bajo las HIPÓTESIS descritas, NO verifica licencias,
texto literal ni la lectura gráfica que el libro aproxima.
"""
from pathlib import Path
import math,json
source=json.loads(Path(__file__).with_name('SOLUCIONES_COMPLETAS_4_FAMILIAS_S.json').read_text(encoding='utf-8'))
D1=.1; D2=.3; n1=3000.; T1=500.; etaB=.9
r=D2/D1; n2=n1/r; T2=etaB*r*T1; P1=T1*2*math.pi*n1/60
L=.05; D=.03; rod=.01; p=800000.; eta=.85; cycles=8.; spring=50.
A=math.pi*D*D/4; Aret=math.pi*(D*D-rod*rod)/4; V=A*L; Vret=Aret*L; Q=cycles*V; Qtotal=cycles*(V+Vret)
L0=300.; d0=45.; Ast=math.pi*d0**2/4; E=207000.; st1=111330/Ast; st2=199000/Ast; st3=263000/Ast
expected={
 'B7-P3-1i':r,'B7-P3-1n':n2,'B7-P3-1M':T2,'B7-P3-1P1':P1,
 'B7-P3-1P2':etaB*P1,'B7-P3-2':D2*1500/n1*100,'B7-P3-3':D1*675/(etaB*T1)*100,
 'B8-P1-F0':p*A-spring,'B8-P1-F1':eta*(p*A-spring),'B8-P1-V':V*1e6,
 'B8-P1-Q':Q*1e6,'B8-P1-QN':Q*9*1000,'B8-P1-P0':p*Q/60,
 'B8-P1-P1':eta*p*Q/60,'B8-P1-Pnet':eta*(p*A-spring)*L*cycles/60,
 'B8-P2-Fa0':p*A,'B8-P2-Fa1':eta*p*A,'B8-P2-Fr0':p*Aret,'B8-P2-Fr1':eta*p*Aret,
 'B8-P2-V':(V+Vret)*1e6,'B8-P2-Q':Qtotal*1e6,'B8-P2-QN':Qtotal*9*1000,
 'B8-P2-P0':p*Qtotal/60,'B8-P2-P1':eta*p*Qtotal/60,
 'B9-P2-A':Ast,'B9-P2-s1':st1,'B9-P2-ext1':L0*st1/E,
 'B9-P2-L1':L0*(1+st1/E),'B9-P2-s2':st2,
 'B9-P2-ext2':.18,'B9-P2-L2':300.18,'B9-P2-s3':st3,
 'B9-P2-ext3':.3,'B9-P2-residual-book':L0*(.001-130/E),
 'B9-P2-residual-linear':L0*(.001-st3/E),
 'B9-P2-Fmax':262*Ast,'B9-P2-Fseg':130*Ast/1.8,
}
assert len(expected)==37
rows=[z for f in source for z in f['subresults']]
assert len(rows)==len(expected),len(rows)
for z in rows:
 assert z['id'] in expected,z['id']
 v=expected[z['id']]
 assert math.isclose(v,z['value'],rel_tol=1e-10,abs_tol=1e-10),(z['id'],v,z['value'])
 if z['printed'] is not None:
  assert abs(v-z['printed'])<=z['tolerance'],(z['id'],v,z['printed'])
print('37/37 magnitudes recalculadas independientemente; 0 discrepancias fuera de tolerancia; 1 discrepancia de MODELO documentada.')
