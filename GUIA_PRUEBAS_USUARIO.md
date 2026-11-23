# TECHCALC v1.03 — Pruebas prácticas en el navegador

Utiliza la versión subida a GitHub Pages. Confirma que aparece «v1.03» en la página.

1. **Inicio y navegación:** aparecen los 13 bloques; 1, 2 y 7 tienen herramientas; los demás siguen en preparación.
2. **BCD según el libro:** Bloque 2 → BCD → siete segmentos, código `0110`, modelo «Según el libro». Debe mostrarse `0011111` y un 6 sin segmento superior.
3. **Siete segmentos convencional:** mismo código, modelo «Convencional». Debe mostrar `1011111`.
4. **BCD no válido:** escribe `1010` en el decodificador. Debe aparecer un error claro y no inventarse una salida.
5. **Multiplexor:** MUX 4→1, selector 2, I0=0, I1=1, I2=1, I3=0. La salida debe ser 1.
6. **Demultiplexor:** DEMUX 1→4, selector 2, D=1. Salidas O0…O3: `0010`.
7. **Suma del libro:** Suma de 5 bits: `10001 + 11011`, acarreo 0. Resultado `101100`.
8. **Resta del libro:** Resta de 6 bits: `111001 − 100011` → `010110` (puede mostrarse un bit de salida adicional solo en sumas).
9. **Comparación:** A=`1011` y B=`1001` a 4 bits. A>B vale 1.
10. **RS NOR:** Q inicial 0, S=1, R=0. Resultado Q=1; S=R=1 debe advertir estado prohibido.
11. **RS NAND:** Q inicial 0, S̅=0, R̅=1. Resultado Q=1; S̅=R̅=0 debe advertir estado prohibido.
12. **JK:** Q inicial 0, J=K=1, flanco ascendente configurado y recibido. Q debe cambiar a 1. Sin flanco debe conservarse.
13. **Cronogramas:** selecciona JK, CLK=`010101`, J=K=`111111` y Q inicial=0. La salida por muestra debe ser `0,1,1,0,0,1`.
14. **Contador:** módulo 10, 4 bits, estado inicial 8 y 3 impulsos ascendentes. Resultado 1 (`0001`).
15. **Registro:** 4 bits, estado inicial `0000`, entrada serie `1011`, desplazamiento a la derecha. Resultado `1101`.
16. **Ejercicios autocorregibles:** entra en Ejercicios, selecciona un tipo del Bloque 2, prueba una respuesta incorrecta, muestra el procedimiento, genera otro y comprueba una respuesta correcta.
17. **Datos locales:** guarda un resultado, márcalo favorito, navega a Historial y Favoritos y recupera el cálculo.
18. **Diseño y PDF:** prueba en móvil, cambia al modo oscuro y elige «Exportar PDF» desde una resolución. Selecciona «Guardar como PDF» en el navegador.
19. **PWA y actualización:** comprueba si el navegador permite instalar la web. Con conexión y después sin red, revisa que arranque y las herramientas funcionen. Si actualizas desde v1.02, verifica que ya no aparezca la caché anterior.

Si detectas un fallo, anota el **número de prueba**, dispositivo/navegador, entradas introducidas y resultado observado. Así podremos reproducirlo antes de la siguiente versión.
