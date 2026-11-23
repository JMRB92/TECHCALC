# Guía de pruebas prácticas de TECHCALC v1.13

Después de publicar en GitHub Pages comprueba primero que el menú «Ir a bloque…» muestra 01–13 y que las tarjetas de Inicio, Bloques, Calculadoras y Ejercicios aparecen en ese orden.

| Bloque | Herramienta | Datos | Comprobación esperada |
|---|---|---|---|
| 8 | Transformación de gases | p1 absoluta=8 bar, V1=10 L, T1=T2=300 K, p2=4 bar | V2=20 L |
| 8 | Cilindro | D=30 mm, p=8 bar, muelle=50 N, η=0,85, sin contrapresión | F avance≈438,16 N |
| 8 | Válvula AND | A=1, B=0 | Salida=0 |
| 8 | Espacio-fase | A+ B+ B− A− | Cuatro fases, retorno a retraído |
| 9 | Tracción | F=111,33 kN; d=45 mm; L=300 mm; E=207 GPa | ΔL≈0,10145 mm |
| 9 | Charpy | Energía=60 J; sección=0,8 cm² | 75 J/cm² |
| 10 | Consumo | U=230 V; P=3680 W; cosφ=1; 2 h; 1 día | I=16 A, E=7,36 kWh |
| 10 | Caída | U=220 V, L=10 m, I=18,1818 A, S=6 mm², ρ=0,017 | ΔU≈1,0303 V |
| 11 | Realimentación | G=3, H=0,2, negativa | T=1,875 |
| 11 | Routh | 2s³+7s²+3s+1,8 | Estable asintóticamente |
| 12 | Primer principio | Q=2600 J, W=900 J | ΔU=1700 J |
| 12 | Carnot | T caliente=400 K, T fría=200 K | 50 % |
| 13 | Senoide | Vef=220 V; f=50 Hz; fase 0°; t=5 ms | v(t)≈311,127 V |
| 13 | RLC | U=220 V, R=10 Ω, L=0, C=0, f=50 Hz | I=22 A, P=4840 W, Q=0 |
| 13 | Asíncrono | 50 Hz, dos polos, rotor=2850 rpm, Pútil=5,5 kW, η=0,89 | 5 % deslizamiento; M≈18,43 N·m |

**Errores que también deben probarse:** temperatura inicial de gas a 0 K; vástago más ancho que pistón; diámetro Brinell d≥D; conductor S=0; realimentación positiva G·H=1; Routh b=0; foco frío más caliente que el caliente; motor con número impar de polos.

Para revisar funcionalidades generales: marca un favorito del Bloque 13, guarda un cálculo, ve a Historial, cambia a modo oscuro, imprime el resultado, genera y corrige un ejercicio y realiza una copia JSON. Prueba también el móvil en horizontal.
