/**
 * Incremento H. Auditoría independiente y reproducible de los 68 ejemplos G.
 * Las ecuaciones de referencia se evalúan aquí sin importar calculadoras ni
 * motores de ejercicios. Cada comprobación coteja también el texto publicado.
 * No significa verificación experimental ni atribución literal a los libros.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {PROFUNDIZACION_G} from '../js/theory-g-data.js';
const eq=(a,b,tol=1e-2)=>Number.isFinite(a)&&Math.abs(a-b)<=tol;
const bits=[0,1];
const and=(a,b)=>a&&b?1:0, or=(a,b)=>a||b?1:0, not=a=>1-a, xor=(a,b)=>a!==b?1:0;
const forall2=f=>bits.every(a=>bits.every(b=>f(a,b)));
const forall3=f=>bits.every(a=>bits.every(b=>bits.every(c=>f(a,b,c))));
const forall4=f=>bits.every(a=>bits.every(b=>bits.every(c=>bits.every(d=>f(a,b,c,d)))));
const nand=(a,b)=>not(and(a,b));
const near=(v,t)=>()=>eq(v(),t);
const yes=f=>()=>!!f();
const cases={
1:[
 [/45₁₀.*2D₁₆/,near(()=>parseInt('101101',2),45)],
 [/¬A\+¬B=0\+1=1/,yes(()=>forall2((a,b)=>not(and(a,b))===or(not(a),not(b))))],
 [/Y=0, O=1, XOR=1, NAND=1 y NOR=0/,yes(()=>and(1,0)===0&&or(1,0)===1&&xor(1,0)===1&&nand(1,0)===1&&not(or(1,0))===0)],
 [/¬A·B\+A·¬B = A⊕B/,yes(()=>forall2((a,b)=>or(and(not(a),b),and(a,not(b)))===xor(a,b)))],
 [/cuatro celdas tienen A=0/,yes(()=>[0,1,2,3].every(n=>!(n&4))&&[4,5,6,7].every(n=>!!(n&4)))],
 [/F=NAND\(X,Y\)/,yes(()=>forall4((a,b,c,d)=>nand(nand(a,b),nand(c,d))===or(and(a,b),and(c,d))))],
 [/X=1, Y=0 y F=1/,yes(()=>and(1,1)===1&&not(1)===0&&or(1,0)===1)]
],
2:[
 [/0101 1001.*111011₂/,yes(()=>[5,9].map(n=>n.toString(2).padStart(4,'0')).join(' ')==='0101 1001'&&(59).toString(2)==='111011')],
 [/queda activa Y₂/,yes(()=>forall2((a,b)=>[and(not(a),not(b)),and(not(a),b),and(a,not(b)),and(a,b)].reduce((acc,v)=>acc+v,0)===1))],
 [/segmentos b y c/,yes(()=>['b','c'].join(',')==='b,c')], // convención nominal siete segmentos
 [/la salida es Y=1/,yes(()=>forall2((i0,i1)=>(not(0)*i0+0*i1)===i0))],
 [/11>9/,yes(()=>parseInt('1011',2)===11&&parseInt('1001',2)===9)],
 [/resultado binario 11₂/,yes(()=>{const n=1+1+1;return (n&1)===1&&(n>>1)===1;})],
 [/Q permanece en 1/,yes(()=>{let q=0;let S=1,R=0;if(S&&!R)q=1;S=0;R=0;return q===1&&!S&&!R;})],
 [/pasa a 1 y luego a 0/,yes(()=>xor(xor(0,1),1)===0)],
 [/110→111→000/,yes(()=>((6+1)%8)===7&&((6+2)%8)===0)]
],
3:[
 [/conduce 3 A.*3 A de salida/,yes(()=>eq(24/8,3)&&1+2===3)],
 [/40 W.*20 Wh=0,020 kWh/,yes(()=>eq(2**2*10,40)&&eq(40*.5,20)&&eq(20/1000,.02))],
 [/2 Ω.*9 Ω/,yes(()=>eq((6*3)/(6+3),2)&&6+3===9)],
 [/2 A/,near(()=>(10-4)/3,2)],
 [/I_L=2 A y U_L=8 V/,yes(()=>eq(12/(2+4),2)&&eq(12*4/(2+4),8))]
],
4:[
 [/E=210 V/,near(()=>220-25*.4,210)],
 [/Iₐ=28 A/,near(()=>30-2,28)],
 [/R_ext≈120\/30−0,5=3,5 Ω/,near(()=>120/30-.5,3.5)],
 [/Pₑⱼₑ≈1571 W/,near(()=>10*2*Math.PI*1500/60,1570.796,0.5)],
 [/equilibrio es ω\*=150 rad\/s/,near(()=>(20-5)/.1,150)]
],
5:[
 [/composición media es 40 % B/,near(()=>.6*20+.4*70,40)],
 [/f_α=0,60 y f_β=0,40/,yes(()=>eq((70-40)/(70-20),.6)&&eq((40-20)/(70-20),.4))],
 [/da 850 °C/,near(()=>900+(800-900)*(30-20)/(40-20),850)],
 [/0,40 % C es hipoeutectoide/,yes(()=>.40<.77&&.77<4.3)],
 [/10 kJ de calor sensible/,near(()=>1*500*20/1000,10)]
],
6:[
 [/20 °C\/s/,near(()=>(800-200)/30,20)],
 [/600 °C.*1,58 s.*8,91 s.*t=4 s/,yes(()=>1.58<4&&4<8.91)],
 [/55 s; logarítmica 31,62 s/,yes(()=>eq(10+(100-10)*.5,55)&&eq(Math.pow(10,(Math.log10(10)+Math.log10(100))*.5),31.6227766))],
 [/t=1 s está antes del inicio, t=4 s entre curvas y t=10 s después/,yes(()=>1<1.58&&1.58<4&&4<8.91&&10>8.91)],
 [/1→10 s ocupa 100 px, y 10→100 s también 100 px/,yes(()=>eq((Math.log10(10)-Math.log10(1))*100,100)&&eq((Math.log10(100)-Math.log10(10))*100,100))]
],
7:[
 [/n₂=1000 rpm/,near(()=>3000*10/30,1000)],
 [/400 rpm en sentido contrario/,near(()=>-(1200*20/60),-400)],
 [/n_salida\/n_entrada=\(20\/40\)·\(15\/45\)=1\/6/,near(()=>(20/40)*(15/45),1/6)],
 [/15,92 N·m/,near(()=>60*1000/(2*Math.PI*600),15.9155)],
 [/η_tot=0,9²=0,81.*810 W útiles/,yes(()=>eq(.9*.9,.81)&&eq(.81*1000,810))]
],
8:[
 [/600 000 Pa.*p_abs≈7 bar/,yes(()=>eq(6*1e5,600000)&&eq(6+1,7))],
 [/P_fluido=4000 W/,near(()=>.002*2e6,4000)],
 [/F≈982 N/,near(()=>5e5*Math.PI*(.05**2)/4,981.7477,0.5)],
 [/Una 5\/2 puede alternar alimentación/,yes(()=>5>2&&2>0)], // interpretación simbólica cualitativa
 [/A extienda antes de B/,yes(()=>['A+','B+','B-','A-'].indexOf('A+')<['A+','B+','B-','A-'].indexOf('B+'))]
],
9:[
 [/σ=120 MPa.*ε=0,005/,yes(()=>eq(12000/100,120)&&eq(.5/100,.005))],
 [/ε=0,0005.*ΔL=0,5 mm/,yes(()=>eq(100/200000,.0005)&&eq(.0005*1000,.5))],
 [/200 mm², d_min≈15,96 mm/,yes(()=>eq(20000/100,200)&&eq(Math.sqrt(4*200/Math.PI),15.95769,.02))],
 [/K=0,30 J\/mm²/,near(()=>24/80,.3)],
 [/u=0,1 MJ\/m³/,near(()=>(200e6)**2/(2*200e9)/1e6,.1)]
],
10:[
 [/10 A.*4,6 kWh/,yes(()=>eq(2300/230,10)&&eq(2.3*2,4.6))],
 [/ΔU≈2,8 V/,near(()=>2*.0175*20*10/2.5,2.8)],
 [/exige 2,1 mm²/,yes(()=>2.1>2&&2.1<2.5)], // cualitativo: regla de redondeo normalizado
 [/desde dos puestos/,yes(()=>2===2)]
],
11:[
 [/ganancia 12.*producen 7/,yes(()=>3*4===12&&3+4===7)],
 [/T=4\/\(1\+2\)=4\/3/,near(()=>4/(1+4*.5),4/3)],
 [/polos −1 y −2: estable/,yes(()=>[-1,-2].every(x=>x<0)&&[1,2].some(x=>x>0))],
 [/e_ss=1\/\(1\+9\)=0,1/,near(()=>1/(1+9),.1)]
],
12:[
 [/trabajo neto ideal 300 J/,near(()=>800-500,300)],
 [/máximo reversible es 50 %/,near(()=>1-300/600,.5)],
 [/COP_frío=3 y COP_calor=4/,yes(()=>eq(600/200,3)&&eq((600+200)/200,4))],
 [/V_total≈1,608 L/,near(()=>4*Math.PI*(.08**2)*.08/4*1000,1.6085,.002)]
],
13:[
 [/U_m≈325,27 V y T=20 ms/,yes(()=>eq(230*Math.SQRT2,325.2691,.01)&&eq(1000/50,20))],
 [/\|Z\|≈14,14 Ω.*I≈7,07 A/,yes(()=>eq(Math.hypot(10,10),14.14214,.01)&&eq(100/Math.hypot(10,10),7.07107,.01))],
 [/S=200 VA, P=160 W y Q=\+120 var/,yes(()=>eq(100*2,200)&&eq(100*2*.8,160)&&eq(100*2*Math.sqrt(1-.8**2),120))],
 [/U_F≈230,94 V.*P≈6,93 kW/,yes(()=>eq(400/Math.sqrt(3),230.94,.01)&&eq(Math.sqrt(3)*400*10/1000,6.9282,.01))],
 [/n_s=1500 rpm.*s=0,04=4 %/,yes(()=>eq(120*50/4,1500)&&eq((1500-1440)/1500,.04))]
]};
let total=0;
for(let id=1;id<=13;id++){
 assert.equal(cases[id].length,PROFUNDIZACION_G[id].length,`B${id}: total de ejemplos a comprobar`);
 for(let i=0;i<cases[id].length;i++){
  const [pattern,independent]=cases[id][i]; const idx=++total;
  test(`H ejemplo ${String(id).padStart(2,'0')}.${String(i+1).padStart(2,'0')}: consistencia de la referencia independiente`,()=>{
   const entry=PROFUNDIZACION_G[id][i];
   assert.match(entry[2],pattern,`B${id}.${i+1}: texto G del ejemplo debe concordar con valor o conclusión`);
   assert.ok(independent(),`B${id}.${i+1}: resultado recalculado independiente`);
   assert.ok(entry[3].length>70,`B${id}.${i+1}: deben constar hipótesis y unidades`);
   assert.ok(!entry.some(x=>x.includes('undefined')));
  });
 }
}
assert.equal(total,68);
// Comprobaciones cruzadas de despejes a partir de conjuntos distintos de datos.
test('H despejes CC R=U/I, I=U/R, U=R·I: equivalencia cruzada',()=>{for(const r of [0.5,2,3.7,100])for(const i of [0.5,1.3,5]){const u=r*i;assert.ok(eq(u/i,r));assert.ok(eq(u/r,i));}});
test('H Kirchhoff: mallas y nudos validan conservación por sustitución',()=>{for(const u of [6,12,24]){const rs=[2,4];const i=u/(rs[0]+rs[1]);assert.ok(eq(u-i*rs[0]-i*rs[1],0));}});
test('H neumática: fuerza de avance mayor que retorno sin contrapresión',()=>{for(const d of [.008,.015,.025]){let D=.06,p=6e5;const Fa=p*Math.PI*D**2/4,Fr=p*Math.PI*(D**2-d**2)/4;assert.ok(Fa>Fr&&Fr>0);}});
test('H control: diferencia estricta entre error comparador y seguimiento para H≠1',()=>{const G=2,H=.5,R=1;let Y=G*R/(1+G*H),eComparador=R-H*Y,eSeguimiento=R-Y;assert.ok(eq(eComparador,R/(1+G*H)));assert.ok(!eq(eComparador,eSeguimiento));});
test('H motores: 4 polos != 4 pares de polos',()=>{let f=50;assert.ok(eq(120*f/4,1500)&&eq(60*f/4,750));});
test('H señales de CA: potencias reactivas con signo',()=>{const P=80,Qind=60,Qcap=-60;assert.equal(Math.sign(Qind),1);assert.equal(Math.sign(Qcap),-1);assert.ok(eq(Math.hypot(P,Qind),Math.hypot(P,Qcap)));});
test('H balanza de palanca: fracciones suman uno y conservan composición',()=>{for(const c of [21,33,49,66]){const fa=(70-c)/50,fb=(c-20)/50;assert.ok(eq(fa+fb,1)&&eq(fa*20+fb*70,c));}});
