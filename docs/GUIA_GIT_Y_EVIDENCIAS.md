# Flujo utilizado en GitHub Codespaces

Repositorio: https://github.com/FelipeGomez18/-actividad4-control-versiones

El trabajo práctico se realizó online en Codespaces. Git ya estaba disponible y se comprobó con `git --version`. Se utilizó la terminal del entorno remoto.

- Desarrollo: `/workspaces/-actividad4-control-versiones`, con `develop` y las cinco ramas por historia.
- Pruebas: `/workspaces/entorno-pruebas`, clon independiente sobre `pruebas`.
- Integración: `/workspaces/entorno-integracion`, clon independiente sobre `main`.

Se ejecutaron `git add`, `git commit`, `git branch`, `git remote`, `git push`, `git status`, `git log` y `git clone`. Las exclusiones se configuraron mediante `.gitignore` y se comprobaron con `git check-ignore -v evidencia_gitignore.tmp`. No existe un subcomando estándar `git ignore`.

Cada historia se incorporó en una rama propia, se publicó y se integró en develop mediante merge. La versión completa se lleva a pruebas para revisar la sintaxis y ejecutar las pruebas del núcleo; una ejecución satisfactoria permite integrar esa versión en main. El historial y el registro de aportes identifican los commits reales.

Las capturas del informe documentan el uso de Git y el recorrido manual de registro, consulta, estados, edición y recuperación después de recargar. Se presenta como un trabajo individual; las ramas describen la organización del desarrollo y no acreditan participación de otras personas.
