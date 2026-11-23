# TECHCALC v1.14 — Auditoría integral de la versión y de sus contenidos

**Fecha:** 23 de noviembre de 2026  
**Alcance:** aplicación web, sus 13 bloques, interfaces, fórmulas de las 60 calculadoras, 39 familias de ejercicios y contenidos didácticos incorporados.  
**Estado:** auditoría estática y automatizada completada para el contenido implementado. **No** constituye una verificación exhaustiva de todos los ejercicios, PDFs y documentos originales suministrados.

## 1. Dictamen ejecutivo

Se han abordado **las 12 incidencias del informe crítico de v1.13**, de una en una, ejecutando pruebas durante el desarrollo; los dos errores críticos están corregidos. La navegación se ha reducido a un recorrido claro: **Inicio → Bloque → Teoría / Fórmulas / Calculadoras / Práctica**. Favoritos e Historial conviven en **Guardados**. Ya no se muestra como solución válida un resultado fuera del dominio del modelo elástico.

Se ha ampliado y reordenado la teoría de todos los bloques: 68 lecciones existentes, 13 introducciones amplias, metodologías paso a paso, 13 ejemplos guiados, listas de errores frecuentes y fuentes, **52 entradas de glosario**, 69 fichas de magnitudes y unidades y 13 preguntas de comprobación. El contenido nuevo es una **síntesis docente original** contrastada conceptualmente con las fuentes; no es una copia literal de los libros.

**Validación:** 256 tests Node.js superados; recorridos de Chromium con anchos de 390 y 1440 px, navegación, 60 formularios con ejemplo, 13 itinerarios teóricos, impresión y errores matemáticos críticos. La instalación PWA real, funcionamiento sin conexión tras una actualización y la obtención de PDF desde el navegador final **siguen pendientes** de comprobar en GitHub Pages.

## 2. Incidencias: diagnóstico → corrección → prueba

| ID | Severidad original | Problema | Tratamiento en v1.14 | Evidencia |
|---|---|---|---|---|
| E-01 | Crítica | Vickers pedía el diámetro de bola de Brinell oculto | Corregido: solo se lee D en Brinell; Vickers calcula sin ese campo. | Prueba automatizada audit-fixes y navegador. |
| E-02 | Crítica | Hooke daba un resultado válido sobre el límite elástico | Corregido: estado no válido y proyección etiquetada; se bloquean guardar, copiar e imprimir. | Prueba matemática y recorrido de tracción 1000 kN. |
| E-03 | Alta | Favoritos e historial sin acceso móvil | Corregido: sección Guardados accesible en navegación inferior. | Chromium 390 px: navegación a Guardados. |
| E-04 | Alta | Práctica abierta desde un bloque sin contexto | Corregido: enlace #ejercicios/N y selector filtrado al bloque N. | Chromium: Bloque 3 y familia correspondiente. |
| E-05 | Alta | Acordeón se cerraba tras guardar favorito | Corregido: se conserva el estado de cada bloque abierto. | Chromium escritorio y móvil tras pulsar estrella. |
| E-06 | Alta | Errores lejos del campo problemático | Corregido: resumen de validación, identificación y enfoque del campo cuando se detecta. | Pruebas de UI; en errores ambiguos se enfoca el resumen. |
| E-07 | Alta | Impresión con identificadores internos | Corregido: nombres visibles en castellano, unidades, fórmula, pasos y limitaciones; acción denominada Imprimir / Guardar como PDF. | Pruebas del generador de ficha y contenido DOM en Chromium. |
| E-08 | Alta | Guardado afirmado aun si localStorage falla | Corregido: solo se comunica éxito tras escritura correcta; importación validada con intento de reversión. | Revisión de control de retorno y pruebas de almacenamiento. |
| E-09 | Media | Recientes e historial se ordenaban por bloque | Corregido: recientes en orden de uso, historial por fecha descendente. | Pruebas de estados y revisión del código. |
| E-10 | Media | Buscador perdía la consulta y no cubría teoría | Corregido: conserva texto, normaliza tildes e incorpora conceptos, fórmulas y glosarios del bloque. | Chromium: búsqueda de Routh conservada. |
| E-11 | Media | Decimales de resultado y procedimiento inconsistentes | Aclarado y normalizado: decimales configurables para resultado principal; cálculo interno exacto; pasos pueden mostrar más cifras. Notación científica evita mostrar cero falso. | Pruebas específicas de formato y ajustes. |
| E-12 | Media | Práctica revelaba respuesta al primer fallo | Corregido: Practicar ofrece pista y segundo intento; Aprender revela solución explicada. | Pruebas de autocorrección con reveal=false. |

**Matiz sobre E-11:** los pasos pueden conservar más decimales que el resultado principal porque redondear cada operación intermedia antes de tiempo introduciría error matemático. Es una separación deliberada y visible en los ajustes, no una incoherencia oculta.

## 3. Inventario auditable de contenidos implementados

| Bloque | Materia | Lecciones | Calculadoras | Familias de práctica | Conceptos de glosario |
|---:|---|---:|---:|---:|---:|
| 01 | Electrónica digital básica | 7 | 5 | 4 | 4 |
| 02 | Circuitos combinacionales y secuenciales | 9 | 7 | 7 | 4 |
| 03 | Circuitos de corriente continua | 5 | 5 | 3 | 4 |
| 04 | Motores de corriente continua | 5 | 5 | 3 | 4 |
| 05 | Diagramas de equilibrio de fases | 5 | 4 | 3 | 4 |
| 06 | Tratamientos térmicos | 5 | 4 | 3 | 4 |
| 07 | Transmisión de movimiento | 5 | 4 | 4 | 4 |
| 08 | Neumática e hidráulica | 5 | 5 | 2 | 4 |
| 09 | Ensayos y propiedades mecánicas | 5 | 4 | 2 | 4 |
| 10 | Instalaciones eléctricas en viviendas | 4 | 4 | 2 | 4 |
| 11 | Sistemas automáticos y de control | 4 | 4 | 2 | 4 |
| 12 | Máquinas térmicas | 4 | 4 | 2 | 4 |
| 13 | Circuitos y motores de corriente alterna | 5 | 5 | 2 | 4 |
| **Total** | | **68** | **60** | **39** | **52** |

Las 60 calculadoras representan herramientas y pantallas **operativas con casos de prueba**; no debe confundirse este número con las 127 operaciones candidatas identificadas en la planificación. Los 39 tipos de ejercicio tampoco garantizan práctica específica para cada una de las 60 herramientas.

## 4. Auditoría científica por bloque

### Bloque 01. Electrónica digital básica

**Teoría reorganizada:** 1. Representación binaria y bases numéricas; 2. Variables y álgebra de Boole; 3. Puertas lógicas y tablas de verdad; 4. Formas canónicas; 5. Simplificación y mapas de Karnaugh; 6. Puertas universales y secuencias; 7. Redes lógicas combinacionales.

**Calculadoras:** Conversor de bases, Funciones y tablas de verdad, Mapas de Karnaugh, Circuitos y puertas universales, Editor de redes lógicas.

**Práctica:** Conversión de bases, Puertas lógicas, Simplificación lógica, Redes de puertas lógicas.

**Referencias documentales:** Volumen I, capítulo 1 (páginas impresas 9–46); F0062 · Teoría de lógica digital; F0082 · Problemas de lógica digital.

**Límites y riesgo residual:** La simulación de puertas es ideal y sin retardos físicos; el editor no resuelve redes secuenciales por realimentación.

### Bloque 02. Circuitos combinacionales y secuenciales

**Teoría reorganizada:** 1. Sistemas de numeración BCD 8421; 2. Codificadores y decodificadores; 3. Decodificación a siete segmentos; 4. Multiplexores y demultiplexores; 5. Comparadores; 6. Sumadores y restadores; 7. Biestables RS: NOR y NAND; 8. Biestables D, JK y T; 9. Contadores y registros.

**Calculadoras:** BCD, codificadores y siete segmentos, Multiplexores y demultiplexores, Sumadores y restadores, Comparadores binarios, Biestables RS, D, JK y T, Simulador de cronogramas, Contadores y registros.

**Práctica:** Códigos BCD y siete segmentos, Multiplexores de dos y cuatro canales, Sumas y restas binarias, Comparadores binarios, Biestables RS y JK, Contadores digitales, Cronogramas con reloj.

**Referencias documentales:** Volumen I, capítulo 2 (páginas impresas 47–66); F0062 · Introducción a puertas y circuitos lógicos.

**Límites y riesgo residual:** Los cronogramas se resuelven con relojes y estados discretos, no con tiempos de propagación reales ni metastabilidad.

### Bloque 03. Circuitos de corriente continua

**Teoría reorganizada:** Leyes de Ohm y Kirchhoff; Potencia y energía; Asociaciones; Métodos nodal y de mallas; Transformaciones y equivalentes.

**Calculadoras:** Ley de Ohm, potencia y energía, Resistencias en serie y paralelo, Circuitos por nudos, Dos mallas de Maxwell, Estrella, triángulo y Thévenin.

**Práctica:** Ley de Ohm, Resistencias equivalentes, Dos mallas de corriente continua.

**Referencias documentales:** Volumen I, capítulo 3 (páginas impresas 67–82); F0071 · Teoría de circuitos de corriente continua; F0085 · Problemas de corriente continua.

**Límites y riesgo residual:** El análisis de nudos/mallas cubre las topologías incluidas, no un editor libre de circuitos general.

### Bloque 04. Motores de corriente continua

**Teoría reorganizada:** Motor CC y fuerza contraelectromotriz; Tipos de excitación; Arranque; Par, velocidad y rendimiento; Curvas y estabilidad.

**Calculadoras:** Motor CC según excitación, Resistencia de arranque, Potencia y rendimiento del motor, Curvas de par y equilibrio, Ecuaciones de funcionamiento.

**Práctica:** Fuerza contraelectromotriz, Arranque de motores CC, Rendimiento de un motor CC.

**Referencias documentales:** Volumen I, capítulo 4 (páginas impresas 83–118); F0046 · Teoría de motores de corriente continua; F0002 · Problemas de motores CC.

**Límites y riesgo residual:** Las curvas y las ecuaciones de motores utilizan hipótesis del modelo: no todas las excitaciones y pérdidas reales están cubiertas.

### Bloque 05. Diagramas de equilibrio de fases

**Teoría reorganizada:** Fases, constituyentes y composición; Regla de la palanca; Líquidus y sólidus; Sistema hierro-carbono; Curvas de enfriamiento.

**Calculadoras:** Regla de la palanca, Diagrama binario tabulado, Acero y eutectoide Fe–C, Curva de enfriamiento.

**Práctica:** Regla de la palanca, Interpolación de diagramas, Microconstituyentes en un acero.

**Referencias documentales:** Volumen I, capítulo 5 (páginas impresas 119–168); F0055 · Teoría de equilibrio de fases; F0014/F0084 · Ejercicios de diagramas.

**Límites y riesgo residual:** No se digitaliza ni interpreta automáticamente cualquier diagrama impreso; se interpolan tablas y modelos delimitados.

### Bloque 06. Tratamientos térmicos

**Teoría reorganizada:** Tratamientos térmicos; Diagramas TTT; Interpolación en temperatura; Interpretación de permanencias; Logaritmos y unidades.

**Calculadoras:** Diagrama TTT, Permanencia isotérmica, Guía de tratamientos térmicos, Logaritmo de tiempos.

**Práctica:** Logaritmos de tiempo TTT, Permanencia isotérmica TTT, Identificar tratamientos térmicos.

**Referencias documentales:** Volumen I, capítulo 6 (páginas impresas 169–178); Problemas 1–4 de tratamientos térmicos del volumen I.

**Límites y riesgo residual:** Los diagramas TTT no aportan por sí solos porcentajes de transformación intermedia sin datos cinéticos.

### Bloque 07. Transmisión de movimiento

**Teoría reorganizada:** 1. Velocidad y relación de transmisión; 2. Engranajes simples; 3. Trenes compuestos; 4. Potencia y par; 5. Rendimiento.

**Calculadoras:** Poleas y ruedas de fricción, Engranajes simples, Trenes de engranajes, Potencia, par y velocidad.

**Práctica:** Poleas y velocidades, Engranajes, Par y potencia, Trenes compuestos.

**Referencias documentales:** Volumen II, capítulo 1: Transmisión de movimiento; Problemas resueltos de poleas, engranajes y trenes epicicloidales.

**Límites y riesgo residual:** Las transmisiones compuestas son modelos ideales; falta un simulador completo de Willis con compatibilidad geométrica.

### Bloque 08. Neumática e hidráulica

**Teoría reorganizada:** Presiones y leyes de gases; Caudal y potencia de fluido; Actuadores de doble efecto; Válvulas y mando; Secuencias y diagramas espacio-fase.

**Calculadoras:** Transformación de gases ideales, Cilindros neumáticos e hidráulicos, Caudal, velocidad y potencia de fluido, Válvulas OR y AND, Diagrama espacio-fase.

**Práctica:** Ley combinada de los gases, Lógica de válvulas neumáticas.

**Referencias documentales:** Volumen II, capítulo 2: Neumática e hidráulica; F0053 · Principios de hidráulica y neumática; F0103 · Circuitos y cuestiones resueltas.

**Límites y riesgo residual:** La fuerza de cilindro y la potencia p·Q se basan en convenciones declaradas; falta un simulador neumático físico completo.

### Bloque 09. Ensayos y propiedades mecánicas

**Teoría reorganizada:** Esfuerzo y deformación; Ley de Hooke; Dimensionamiento de barras; Dureza y resiliencia; Curvas de tracción.

**Calculadoras:** Tracción y ley de Hooke, Diámetro mínimo de una barra, Brinell, Vickers y Charpy, Curva tensión-deformación.

**Práctica:** Ensayo elástico de tracción, Diámetro mínimo de barras.

**Referencias documentales:** Volumen II, capítulo 3: Ensayos y propiedades mecánicas; F0056 · Teoría de ensayos y propiedades tecnológicas; F0065 · Problemas de ensayos.

**Límites y riesgo residual:** Se corrigieron los modos de dureza y Hooke fuera de dominio; faltan ensayos no lineales y propiedades experimentales.

### Bloque 10. Instalaciones eléctricas en viviendas

**Teoría reorganizada:** Consumo y potencia en viviendas; Conductores y caída de tensión; Estimación de sección; Esquemas y mando.

**Calculadoras:** Potencia, corriente y consumo, Caída de tensión monofásica, Sección teórica por caída, Interruptores y conmutadores.

**Práctica:** Consumo eléctrico doméstico, Caída de tensión monofásica.

**Referencias documentales:** Volumen II, capítulo 4: Instalaciones eléctricas en viviendas; F0024 · Teoría de instalaciones eléctricas en vivienda (documento histórico); F0067 · Problemas de instalaciones eléctricas.

**Límites y riesgo residual:** Los cálculos de sección y caída son educativos; no suponen aprobación ni dimensionamiento reglamentario integral.

### Bloque 11. Sistemas automáticos y de control

**Teoría reorganizada:** Bloques y transferencias; Realimentación; Estabilidad por Routh-Hurwitz; Error estacionario.

**Calculadoras:** Bloques en serie y paralelo, Realimentación positiva y negativa, Criterio de Routh-Hurwitz, Error ante escalón.

**Práctica:** Ganancia de lazo cerrado, Estabilidad de Routh.

**Referencias documentales:** Volumen II, capítulo 5: Sistemas automáticos y de control; F0020 · Teoría de sistemas automáticos; F0069 · Problemas de control.

**Límites y riesgo residual:** La estabilidad de Routh se implementa para los órdenes y formas admitidos, no para cualquier función de transferencia.

### Bloque 12. Máquinas térmicas

**Teoría reorganizada:** Primer principio; Máquinas térmicas reversibles; Refrigeración; Motor alternativo de 2 y 4 tiempos.

**Calculadoras:** Primer principio, Carnot, rendimiento y COP, Máquina frigorífica y COP, Cilindrada y potencia de motor.

**Práctica:** Primer principio de Termodinámica, Rendimiento de Carnot.

**Referencias documentales:** Volumen II, capítulo 6: Máquinas térmicas; F0057 · Teoría de máquinas térmicas; F0047 · Problemas de máquinas térmicas.

**Límites y riesgo residual:** Ciclos idealizados y máquinas térmicas simplificadas; no contienen tablas termodinámicas completas de fluidos reales.

### Bloque 13. Circuitos y motores de corriente alterna

**Teoría reorganizada:** Señales sinusoidales; Circuito RLC serie; Potencias en CA; Trifásica equilibrada; Motor asíncrono.

**Calculadoras:** Senoide, eficaz y valor máximo, Circuito RLC en serie, Trifásica equilibrada, Motor asíncrono, Transformador ideal.

**Práctica:** Valor eficaz y amplitud, Deslizamiento de motor asíncrono.

**Referencias documentales:** Volumen II, capítulo 7: Corriente alterna; F0045 · Teoría de circuitos de corriente alterna; F0088 · Sistemas trifásicos; F0017 · Motores de corriente alterna.

**Límites y riesgo residual:** RLC serie y trifásica equilibrada, con transformadores/motores simplificados; no todos los circuitos fasoriales.

## 5. Procedencia y auditoría documental

La bibliografía base son los dos volúmenes de *Problemas de Tecnología Industrial* aportados por el usuario y los materiales teóricos complementarios del ZIP. Las referencias alfanuméricas Fxxxx son identificadores del catálogo documental del proyecto; se comprobó que los **22 códigos citados en las guías ampliadas existen en el archivo clasificado**. Se inspeccionó el contenido de muestra de fuentes de lógica digital, circuitos de CC, motores CC, diagramas de equilibrio, ensayos, instalaciones, control, máquinas térmicas y corriente alterna. Los dos volúmenes están digitalizados mediante imágenes y exigen lectura visual de las fórmulas y diagramas.

La redacción añadida conserva distinciones de las fuentes cuando son relevantes (RS NAND/NOR, presiones absolutas, estados indiferentes, límites de Hooke, fases frente a microconstituyentes). No obstante, **no se ha efectuado una revisión independiente página por página de los miles de páginas disponibles**. Esto impide certificar una transcripción o cobertura exhaustiva de todo el corpus. No se han añadido enunciados completos ni ilustraciones copiadas de los originales.

## 6. Revisión pedagógica

**Mejoras introducidas:** las páginas de teoría presentan un propósito, una secuencia para resolver problemas, apartados desplegables con relación matemática y condiciones, glosario, tabla de magnitudes y unidades, ejemplo trabajado, pregunta de comprensión, errores típicos y procedencia. La práctica se abre desde el bloque y no desde una familia ajena. La búsqueda comprende términos de conceptos, fórmulas y glosarios.

**Insuficiencias que persisten:** varios apartados siguen siendo síntesis y no un capítulo de manual con todas las demostraciones, esquemas y ejercicios originales. Las calculadoras complejas necesitan casos independientes adicionales, diagramas interactivos y despejes universales. El material complementario de oposiciones y los documentos antiguos deben adaptarse al nivel de Bachillerato y distinguirse de normativa vigente. Son puntos para una actualización editorial posterior, no errores ocultados bajo el estado «aprobado».

## 7. Cobertura de pruebas y resultados

- **256 pruebas automatizadas:** 0 fallos, incluye pruebas heredadas, matemáticas, contenido de 13 bloques, 60 modelos, 39 familias, impresiones, ejercicios, formato, modo Vickers y estado de tracción.
- **Chromium 1440 y 390 px:** rutas, orden numérico 1–13, favoritos e historial, contexto de ejercicio, Vickers, tensión fuera de dominio, ficha de impresión, búsqueda, apertura y cálculo de las 60 herramientas y visualización de los 13 temarios. En estos recorridos no hubo errores de JavaScript ni desbordamiento horizontal global.
- **Pruebas que aún faltan:** despliegue en dominio final, actualización sobre v1.13 con caché real, PWA instalada sin conexión, PDF final en distintos navegadores, accesibilidad asistida por lector de pantalla, ensayos numéricos de todas las variantes de todos los ejercicios originales.

Es erróneo interpretar «256/256» como certificado científico de las 60 calculadoras. Son pruebas de regresión, consistencia y casos seleccionados; su alcance está aquí explícito.

## 8. Riesgos y prioridades abiertas

**Riesgo alto / no usar como cálculo profesional:** diseño reglamentario de instalaciones eléctricas; diagramas de transformación sin cinética suficiente; materiales fuera del régimen de su ensayo; simulación física de redes, motores y circuitos no incluidas en modelos ideales.

**Pendiente de producto:** contrastar todos los textos con las ediciones originales a nivel de página, crear más problemas resueltos por subtema, guías de unidades y símbolos para cada calculadora, navegación accesible solo con teclado, formularios con estado completo al cambiar de modo, impresión PDF real en Chrome/Firefox/Android, pruebas de instalación y actualizaciones offline.

**Criterio de salida de esta versión:** apta para piloto docente controlado, no para cálculos de seguridad ni ingeniería profesional. Los modelos muestran sus hipótesis y limitaciones; cualquier contradicción entre una fuente antigua y la fórmula verificada debe revisarse antes de publicarse como ejemplo resuelto.
