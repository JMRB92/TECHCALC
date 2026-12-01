# Guía de pruebas — TECHCALC incremento F

## Preparación

1. Descomprime el ZIP en una carpeta nueva.
2. Desde ella ejecuta `node --test tests/*.test.mjs` (requiere Node.js compatible).
3. Para abrirlo localmente: `python3 -m http.server 8080` y visita `http://localhost:8080/`.
4. En la aplicación entra en **Bloques → Bloque 10/11/12/13 → Ejercicios → Libros**, y escoge los tipos indicados.

## Resultados de referencia

| Bloque | Tipo | Datos/documento | Referencia |
|---|---|---|---|
| 10 | Interruptor unipolar: conductor | Vol. II p.117 | FASE |
| 10 | Interruptor bipolar | Vol. II p.118 | 2 polos |
| 10 | Punto conmutado doble | Vol. II p.120 | 2 puntos |
| 10 | Punto conmutado triple | Vol. II p.121 | 3 puntos y 1 cruce |
| 11 | Routh: límite inferior | Vol. II pp.137–138 | k = −34 (excluido) |
| 11 | Routh: límite superior | Vol. II pp.137–138 | k = 5 (excluido) |
| 11 | Bloques G1=2, G2=3, G3=4, H1=0,25 | Adaptación p.139 | C/E = 10/3,5 ≈ 2,85714 |
| 12 | Prony, m=0,87 kg, l=0,955 m | Vol. II p.181 | par 8,1506385 N·m |
| 12 | Prony, 4000 rpm | Vol. II p.181 | P útil ≈ 3414,13 W |
| 12 | Frigorífico Qf=1000 W, W=300 W, pérdidas=80 W | Adaptación p.187 | Qc=1220 W |
| 13 | Resistivo 220 V, 10 Ω | Vol. II p.201 | I=22 A; P=4840 W |
| 13 | Inductivo R=10, XL=10 Ω, U=220 V | Vol. II p.203 | Q=+2420 var |
| 13 | Capacitivo R=10, XC=10 Ω, U=220 V | Vol. II p.205 | Q=−2420 var |

**Cómo seleccionar datos originales:** al cambiar al filtro «Libros» o al elegir un tipo documental se carga una semilla múltiplo de cuatro. «Otro ejercicio» cambia a una adaptación didáctica documentada.

## Comprobaciones de navegador

- Los **13 bloques** aparecen del 1 al 13 y las **60 calculadoras** siguen accesibles.
- En el selector de ejercicios: B10=10, B11=11, B12=13, B13=14. Total global: 192.
- Cada ejercicio documental tiene página, procedencia (reformulado/adaptación), dificultad, fórmula y dibujo SVG con texto alternativo.
- El primer intento incorrecto debe dar una pista sin revelar la solución; el segundo permite ver los pasos.
- En móvil, los gráficos grandes deben desplazarse de lado **sin desplazar la página entera**.
- En los cálculos de corriente alterna, reactiva inductiva (+), capacitiva (−).
- Comprobar impresión PDF, instalación PWA, favoritos/historial y actualización de caché **en tu GitHub Pages**, ya que no quedan cubiertas por el ensayo con módulos en memoria.
