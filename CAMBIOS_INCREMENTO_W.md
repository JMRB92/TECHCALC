# TECHCALC v1.15 · Incremento W

- **Autocorrección numérica:** la tolerancia depende de la escala física para respuestas pequeñas; corrige las deformaciones adimensionales de los libros y resultados cero. No modifica ninguna solución de referencia. Se rechazan respuestas hexadecimales o no finitas y se muestran cifras significativas para evitar redondear a cero.
- **Protección de copia local:** exportación sin filtrados silenciosos: los registros JSON ilegibles o inválidos causan aviso y se conservan; copia sana permanece compatible con formato v1. Importación previa y claves `techcalc.v101.*` sin cambios.
- **Accesibilidad y offline:** teclado decimal para ejercicios numéricos en móvil y error visible cuando no puede registrarse el Service Worker. Caché W con todos los recursos precargados anteriores.
- **Pruebas:** 2119 Node (43 nuevas), Chromium 390/1440 px (corrección, exportación, impresión). Dos PDF A4 de una página, cero errores JS. No demuestra PWA HTTPS instalada, NVDA o VoiceOver.
- **Conservación:** 13 bloques, 60 calculadoras, 192 tipos y archivos previos. No publicar.
