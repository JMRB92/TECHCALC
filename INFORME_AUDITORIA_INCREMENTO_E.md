# TECHCALC v1.15 — Auditoría técnica y documental del incremento E

**Fecha:** 29 de noviembre de 2026  
**Alcance:** incorporación incremental de los Bloques 7, 8 y 9 al ZIP acumulativo del incremento D.  
**Base:** 13 bloques, 60 herramientas y 109 tipos previos. **Resultado:** 13 bloques, 60 herramientas y **144 tipos**.

## 1. Material original examinado

Fuente principal: **Libro Ejercicios repaso volumen2.pdf**, libro de Castaño y Morán, *Problemas de Tecnología Industrial*, volumen II (documento aportado por el usuario). Los PDF están escaneados: se inspeccionaron visualmente las páginas impresas originales y se registró la hoja PDF correspondiente. La aplicación no reproduce las páginas del libro: redacta de nuevo los enunciados y crea ilustraciones propias.

- **B7:** problema 3, páginas impresas 17–18, hojas PDF 9–10; problema 17, p. 35, hoja PDF 18.
- **B8:** problema 1, p. 61, hoja PDF 31; problema 2, p. 62, hoja PDF 32.
- **B9:** problema 2, p. 95, hoja PDF 48; problema 6, pp. 102–103, hoja PDF 52.

**Advertencia de cobertura:** se han revisado estas páginas seleccionadas, no todos los ejercicios del libro ni los centenares de documentos del repositorio. Los 35 tipos no equivalen a 35 ejercicios diferentes transcritos: varios son subapartados del mismo problema con variantes reproducibles.

## 2. Resultados y verificaciones por bloque

### B7 — Transmisión de movimiento: 11 tipos

- Problema 3: relación **i=3**, salida **1.000 rpm**, par útil **1.350 N·m** con η=0,90, potencia de entrada **157.079,63 W** y salida **141.371,67 W**. Resultado adicional: para llegar a **1.500 rpm** con la conducida de 30 cm, el diámetro **MOTRIZ** requerido es **15 cm**. Para un par de 675 N·m, diámetro **conducido** requerido **15 cm**.
- Problema 17: con solar fijo (21 dientes) y corona de 42 dientes, porta-satélites a **2.666,67 rpm** si la corona gira a 4.000 rpm; inversamente, corona **6.000 rpm** si el porta-satélites gira a 4.000 rpm. Relación de velocidades conforme a Willis.
- **Incidencia física documentada:** la combinación del problema 17 (42 corona, 21 solar, 12 satélites) no cumple el ensamblaje coaxial estándar de un módulo: `Z_corona = Z_solar + 2·Z_satélite` exigiría **45**. TECHCALC permite reproducir las velocidades de Willis, pero advierte de esta incompatibilidad.
- **Incidencia encontrada y corregida durante E:** una primera redacción intercambiaba diámetro motriz y conducido en el apartado 2 de p. 18. Se corrigieron pregunta, fórmula, SVG y test de regresión; el valor final es 15 cm.

### B8 — Neumática e hidráulica: 12 tipos

- En cilindro de simple efecto, d=30 mm, p_man=8 bar, resorte 50 N, η=0,85: fuerza ideal neta **515,49 N** y real **438,16 N**.
- Volumen de una carrera: aprox. **0,03534 L**; a 8 ciclos/min, consumo comprimido aprox. **0,28274 L/min**; referido al aire a 1 bar absoluto (9/1) aprox. **2,545 L/min**; potencia media real simplificada aprox. **3,20 W**.
- En doble efecto, d_émbolo=30 mm y d_vástago=10 mm: fuerzas ideales de avance **565,49 N** y retroceso **502,65 N**; real de retroceso aprox. **427,26 N**.
- El caudal a condiciones normales requiere **presión ABSOLUTA** y se asume compresión isotérmica ideal. La representación no permite inferir tiempos de actuadores reales ni pérdidas instantáneas de las válvulas.
- **Discrepancia de potencia del libro:** el apartado p. 61 utiliza `η·p·Q ≈ 3,20 W`, pero ese modelo no descuenta aparte el trabajo realizado contra el muelle. Calcular una potencia mecánica neta a partir de `F_neta·velocidad` da otro valor. La app rotula esa magnitud como **convención del libro**, no como potencia útil neta de carga.

### B9 — Ensayos y propiedades de materiales: 12 tipos

- Problema 2: barra de 45 mm, 300 mm, E=207.000 MPa y F=111,33 kN; sección de **≈1.590,43 mm²**, tensión de **≈70,01 MPa** y alargamiento elástico **≈0,1015 mm** (menor que el límite proporcional indicado de 89 MPa).
- Problema 6: pendiente medida entre O y Q: **E=8.250 MPa**; tensión convencional de referencia **118,5 MPa**; resistencia máxima **157,5 MPa**; d₀=12,8 mm, longitud inicial 50,8 mm, d_u=10,9 mm y L_u=54,1 mm. Resistencia expresada como fuerza **≈20.267 N**, alargamiento porcentual **≈6,50 %** y reducción de área **≈27,48 %**.
- **Advertencia científica:** el manual usa la aproximación triangular `½·E·ε²` hasta ε=0,016, obteniendo **1.056.000 J/m³**, aunque 8.250 MPa × 0,016 = 132 MPa, mayor que su límite elástico convencional de 118,5 MPa. TECHCALC conserva ese cálculo como **resultado de la hipótesis del libro** y advierte que no debe equipararse sin más a energía elástica recuperable certificada.
- Tres tipos (`planet-geometry`, `b9-allowable`, `b9-yield`) se consideran **adaptaciones didácticas derivadas**, aunque los valores numéricos originales no cambien. Los demás son subapartados reformulados con datos del original cuando la semilla es múltiplo de cuatro; las otras semillas son adaptaciones explícitas.

## 3. Diagramas originales implementados

1. Dos poleas y correa, con motriz/conducida, velocidades, eficiencia y cambio de diámetro.
2. Planetario conceptual (corona, solar, satélites y porta), con aviso de limitación geométrica.
3. Cilindro neumático de simple efecto con muelle y presión manométrica.
4. Cilindro de doble efecto con áreas de avance/retorno y vástago.
5. Probeta de tracción con diámetro, longitud y carga inicial.
6. Gráfica σ–ε con el tramo lineal tabulado O–Q; no reconstruye falsamente la parte plástica.

Todos son SVG con texto alternativo y explicación. En móvil el contenedor permite desplazar el gráfico horizontalmente sin desplazar toda la página; no son planos constructivos a escala. No se dibujan resultados no medidos en los originales.

## 4. Pruebas ejecutadas

- **4** grupos específicos B7, **4** B8 y **4** B9; en cada uno se contrastaron resultados numéricos del libro, variantes y autocorrección.
- **5** grupos específicos de SVG: estructura, accesibilidad, datos, límites inválidos y contenido no revelado.
- **409/409** grupos Node.js del proyecto acumulativo: **0 fallos** (incluye las pruebas heredadas de D, B7–B9 y gráficos).
- Chromium en dos anchuras **390 y 1440 píxeles**, con selección real de los **35 tipos**, filtro por bloque y procedencia, enunciados, ilustraciones, respuesta de prueba y ausencia de desbordamiento horizontal de página y errores JavaScript.
- Verificación de recursos para caché PWA: los nuevos módulos figuran en `sw.js` y la clave de caché lleva versión `techcalc-v115e-20261129`.

## 5. Limitaciones y pendientes

- No se ha comprobado el despliegue bajo tu dominio real, ni instalación/actualización de PWA, ni impresión final en distintos navegadores: requieren ensayo real publicado.
- Los ejemplos de los manuales han sido seleccionados, no agotados; el resto del corpus todavía necesita clasificación y cotejo.
- Se han mantenido los modelos de las 60 calculadoras. Las 409 pruebas de regresión no certifican que todos los modelos resuelvan cualquier situación física, ni sustituyen una auditoría matemática integral de cada algoritmo.
- Es necesario continuar los ejercicios de los **Bloques 10–13**, ampliar teoría y diagramas, completar accesibilidad y evaluación editorial final.

## 6. Recomendación

Seguir con **incremento F**, en orden: Bloques 10–13. Verificar cada bloque antes de avanzar.
