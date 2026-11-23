# Guía de pruebas — TECHCALC v1.07

Prueba estos ejemplos después de publicar en GitHub Pages. En todos los casos, pulsa **Calcular y explicar** y comprueba tanto el valor como el procedimiento.

## Primero: navegación y persistencia

1. En Inicio abre el desplegable «Bloque 03». Debe mostrar sus herramientas; el orden de bloques debe ser **01, 02, …, 13**.
2. Abre Bloques y Calculadoras: el orden debe ser numérico, no alfabético ni agrupado por materia.
3. Usa «Ir a bloque…» y selecciona 06. Debe abrir Tratamientos térmicos.
4. En Ejercicios, el desplegable debe presentar grupos de bloque de menor a mayor.
5. Calcula cualquier resultado, guárdalo en Historial, márcalo favorito, activa modo oscuro, recarga y comprueba los datos. La prueba de persistencia se realiza en tu dominio real, no en el simulador.

## Bloque 3

6. Ley de Ohm: U=24 V, R=8 Ω, desconocida I ⇒ **3 A**. Con t=60 s, energía **4.320 J**.
7. Resistencias serie 10; 20; 30 Ω ⇒ **60 Ω**. En paralelo 6; 3 Ω ⇒ **2 Ω**.
8. Nudos: `R 1 0 10`, `R 2 0 5`, `R 1 2 20`, `I 0 1 2` ⇒ V1≈**14,285714 V**, V2≈**2,857143 V**. Prueba `R 1 2 10` y `R 2 1 20`: debe avisar de singularidad/nudo flotante.
9. Dos mallas: R1=10, R2=15, Rc=5 Ω; E1=12, E2=6 V ⇒ I1≈**0,981818 A**, I2≈**0,545455 A**.
10. Estrella 3, 6, 9 Ω ⇒ triángulo **11, 33 y 16,5 Ω**.

## Bloque 4

11. Motor derivación: U=230 V, I línea=20 A, Rf=230 Ω, Ra=0,6 Ω, escobillas=2 V ⇒ Iexc=**1 A**, Ia=**19 A**, E=**216,6 V**.
12. Arranque: 230 V; R interna 0,6 Ω; I máx=50 A; caída escobillas=2 V ⇒ **3,96 Ω** externas.
13. Curva lineal: par motor 80−0,03n, par resistente 20+0,01n ⇒ **1.500 rpm**, equilibrio estable y posibilidad ideal de autoarranque.
14. Ecuación `0,3 I²−150 I+2400=0` ⇒ raíces ≈**16,54765** y **483,45235 A**. Selecciona 0–100 A: solo la primera queda dentro del intervalo.

## Bloque 5

15. Palanca: Cα=20 %, C0=40 %, Cβ=70 %, masa 10 kg ⇒ **60 % α**, **40 % β**, masas 6 y 4 kg.
16. Tabla binaria precargada, 10 % A ⇒ líquidus **1.185 °C**, sólidus **1.140 °C**. A 1.160 °C debe mostrar «Región sólido + líquido».
17. Acero de 0,40 % C (modelo eutectoide) ⇒ perlita ≈**51,22 %**; distingue ferrita total de ferrita proeutectoide.
18. Curva de enfriamiento predeterminada ⇒ variación total **−300 °C** y meseta de 20 a 30 s; no debe atribuirla a una fase determinada.

## Bloque 6

19. TTT: representación de las dos curvas sobre un eje logarítmico; debe indicar que la tabla precargada es **didáctica**.
20. Permanencia a 600 °C con tabla de ejemplo: 1 s ⇒ antes del inicio; 100 s ⇒ entre inicio y fin; 900 s ⇒ posterior al fin. No debe dar porcentajes transformados.
21. Conversión 199,5 s ⇒ log10(t/1 s) ≈**2,29994**. Inversa de 2,3 ⇒ **199,526 s** aproximadamente.
22. Cambia de tratamiento y consulta las advertencias: no debe prometer un porcentaje de martensita por seleccionar «Temple».

## Verificaciones finales del navegador

23. Exporta resultados y un gráfico mediante «Exportar PDF», elige **Guardar como PDF** y revisa márgenes, fórmulas y tabla (no está validado el PDF del sistema en el entorno de desarrollo).
24. Abre la PWA desde el móvil, instálala si tu navegador lo permite, desactiva conexión y comprueba que los recursos esenciales sigan cargándose. Si no funciona, registra navegador y sistema operativo.
25. Prueba en móvil que no haya desplazamiento horizontal de toda la página, aunque los esquemas y tablas anchos puedan tener desplazamiento propio.
