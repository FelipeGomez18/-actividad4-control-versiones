# Registro de incidencias de mantenimiento

Actividad 4 de Mantenimiento de Software. Desarrollo individual de Felipe Gómez Molina (`FelipeGomez18`) con asistencia de IA declarada en [USO_IA.md](docs/USO_IA.md).

## Funciones

Registro de incidencias; búsqueda y filtros; cambio de estado; edición de datos; conservación en el navegador. Las cinco historias y sus criterios están en [HISTORIAS_USUARIO.md](docs/HISTORIAS_USUARIO.md). Las ramas, autores y commits están en [REGISTRO_APORTES.md](docs/REGISTRO_APORTES.md).

## Ejecución online

En GitHub Codespaces, desde la carpeta del proyecto, ejecutar `python3 -m http.server 8000`. Abrir el puerto 8000 desde el panel Puertos. El programa usa HTML, CSS y JavaScript, sin dependencias externas.

## Entornos y control de versiones

Se utilizaron tres copias del repositorio dentro del mismo Codespace: desarrollo con `develop` y las cinco ramas por historia; pruebas con `pruebas`; integración final con `main`. El flujo de promoción es `develop` → `pruebas` → `main`. Los commits de integración permiten comprobar el recorrido.

## Verificación y límites

Ejecutar `node --test --test-reporter=spec tests/core.test.cjs` con Node.js 18 o superior. Las pruebas comprueban la lógica y se complementan con las capturas del recorrido manual. El resultado obtenido en la copia de pruebas se conserva en `docs/evidencias/pruebas_nucleo.txt` al completar la promoción.

Los registros se guardan en localStorage del mismo navegador y dirección. Los datos de puertos o navegadores diferentes son independientes. La aplicación contiene ejemplos ficticios; no implementa usuarios, autenticación ni una base de datos compartida.
