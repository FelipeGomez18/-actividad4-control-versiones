# Historias de usuario

Estado: cinco historias incorporadas en develop y comprobadas manualmente. La promoción a pruebas y main queda registrada en Git.

Desarrollo e integración realizados individualmente por Felipe Gómez Molina.

## HU-01 Registrar una incidencia

Como responsable de mantenimiento, quiero registrar una incidencia con título, descripción y prioridad para organizar su atención.

Responsable de integración y comprobación: Felipe Gómez Molina (`FelipeGomez18`).

Archivo de implementación: `js/features/hu01-registro.js`.

Criterios de aceptación:

- El título debe tener entre 5 y 100 caracteres y la descripción entre 10 y 1000, después de quitar espacios externos.
- La prioridad debe ser Alta, Media o Baja. Los datos inválidos muestran un mensaje y no crean registros.
- Un registro válido recibe un código único, estado Pendiente y fechas de creación y actualización.

## HU-02 Consultar y filtrar incidencias

Como responsable de mantenimiento, quiero buscar por código, título o descripción y filtrar por estado para encontrar los reportes que necesito revisar.

Responsable de integración y comprobación: Felipe Gómez Molina (`FelipeGomez18`).

Archivo de implementación: `js/features/hu02-consulta.js`.

Criterios de aceptación:

- La búsqueda no distingue mayúsculas ni tildes.
- La búsqueda y el estado se aplican juntos. La opción Todos permite consultar cualquier estado.
- El listado indica el número de resultados y muestra un mensaje cuando no hay coincidencias.

## HU-03 Actualizar el estado de atención

Como responsable de mantenimiento, quiero cambiar el estado de una incidencia para comunicar si está pendiente, en proceso o resuelta.

Responsable de integración y comprobación: Felipe Gómez Molina (`FelipeGomez18`).

Archivo de implementación: `js/features/hu03-estados.js`.

Criterios de aceptación:

- Solo se aceptan los estados Pendiente, En proceso y Resuelta.
- El cambio conserva el identificador, la descripción y la fecha de creación.
- Se actualizan la fecha de modificación, el listado y los contadores de estado.

## HU-04 Editar los datos de una incidencia

Como responsable de mantenimiento, quiero corregir el título, la descripción y la prioridad de un reporte para mantener información útil y precisa.

Responsable de integración y comprobación: Felipe Gómez Molina (`FelipeGomez18`).

Archivo de implementación: `js/features/hu04-edicion.js`.

Criterios de aceptación:

- El formulario carga los datos actuales de la incidencia elegida.
- La edición aplica las validaciones del registro y permite cancelar sin guardar.
- Al guardar, se conservan el código, el estado y la fecha de creación; no se duplica la incidencia.

## HU-05 Conservar los reportes en el navegador

Como usuario de la aplicación, quiero recuperar mis incidencias y sus cambios al recargar la página para continuar el seguimiento en el mismo navegador.

Responsable de integración y comprobación: Felipe Gómez Molina (`FelipeGomez18`).

Archivo de implementación: `js/features/hu05-persistencia.js`.

Criterios de aceptación:

- Se guardan y recuperan el código, los datos, el estado y las fechas mediante almacenamiento local.
- Después de recargar se conservan las altas, las ediciones y los cambios de estado.
- Si los datos guardados son inválidos o el navegador bloquea el almacenamiento, se informa la limitación y la aplicación sigue disponible.
