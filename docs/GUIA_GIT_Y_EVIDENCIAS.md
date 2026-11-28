# Actividad 4 de Mantenimiento de Software

Guía para Mac de Felipe Gómez Molina. Ruta ajustada a la rúbrica compartida el 28 de noviembre de 2026. Los datos personales se completan al final. Los comandos siguientes son instrucciones y no acreditan acciones ya realizadas.

## 1 Descargar y ubicar el material

Descomprime `Actividad4_Guia_Mac.zip` y mueve la carpeta `Actividad4_Guia_Mac` al Escritorio, conservando exactamente ese nombre. El programa completo se puede revisar abriendo `proyecto_completo/index.html` en Chrome. Para el repositorio se parte de la carpeta `proyecto_base` y se incorporan las cinco historias por separado.

## 2 Crear el repositorio en GitHub

Abre https://github.com/new con la cuenta FelipeGomez18.

- Owner: FelipeGomez18.
- Repository name: actividad4-control-versiones.
- Description: Registro de incidencias de mantenimiento con cinco historias de usuario y flujo colaborativo Git.
- Visibility: Public, para que el tutor pueda revisar el código y los commits sin invitación.
- Add README: activado para esta secuencia.
- Gitignore y licencia: sin selección inicial; el proyecto incluye su propio .gitignore.

Pulsa Create repository. Debe verse un README y el nombre del repositorio. La dirección esperada después de crearlo es https://github.com/FelipeGomez18/actividad4-control-versiones. Si el nombre ya está ocupado, se debe revisar el repositorio existente antes de continuar; los comandos suponen el nombre indicado.

CAPTURA 01: página del repositorio recién creado, con nombre y barra de direcciones legibles.

## 3 Abrir Terminal y comprobar Git

Pulsa Command + Espacio, escribe Terminal y pulsa Enter. Ejecuta:

```sh
git --version
```

Si aparece git version seguido de un número, continúa. Si macOS ofrece instalar herramientas de desarrollo, acepta la instalación y vuelve a ejecutar el comando. También puedes solicitarla con `xcode-select --install`.

CAPTURA 02: Git instalado y salida de git --version. Si ya estaba instalado, documenta ese hecho, sin afirmar que acabas de instalarlo.

## 4 Clonar y preparar la base

Ejecuta los bloques en orden, desde Terminal:

```sh
mkdir -p "$HOME/Desktop/Actividad4_Trabajo"
cd "$HOME/Desktop/Actividad4_Trabajo"
git clone https://github.com/FelipeGomez18/actividad4-control-versiones.git
cd actividad4-control-versiones
git branch --show-current
```

La rama inicial prevista es main. Si aparece otro nombre, revisa ese resultado antes de seguir con los comandos de ramas.

CAPTURA 03: git clone y su salida. Puedes ampliar la ventana para que el comando y la confirmación se vean completos.

Configura el autor real. El segundo comando reutiliza el correo del primer commit creado por TU cuenta al activar README; no pide el correo institucional:

```sh
git config user.name "Felipe Gómez Molina"
git config user.email "$(git log -1 --format=%ae)"
cp -R "$HOME/Desktop/Actividad4_Guia_Mac/proyecto_base/." .
git status
```

La copia agrega la base, las historias, la declaración de IA y las pruebas; el repositorio conserva su carpeta Git. No uses ese comando de correo para configurar la cuenta de la compañera: ella debe usar su propia identidad de GitHub.

## 5 Conectar este Mac para poder enviar cambios

La sesión del navegador no autentica automáticamente las operaciones de Terminal. Configuraremos una clave SSH dedicada a esta actividad.

```sh
mkdir -p "$HOME/.ssh"
if [ ! -e "$HOME/.ssh/id_ed25519_actividad4" ]; then
  ssh-keygen -t ed25519 -C "actividad4-FelipeGomez18" -f "$HOME/.ssh/id_ed25519_actividad4"
fi
```

Si solicita Enter passphrase, escribe una frase que recuerdes y repítela; al escribirla no se ven caracteres. Cuando termine y vuelva el cursor de Terminal, carga la clave en el agente para recordar la frase durante esta sesión:

```sh
eval "$(ssh-agent -s)"
ssh-add "$HOME/.ssh/id_ed25519_actividad4"
```

Después copia la clave pública:

```sh
pbcopy < "$HOME/.ssh/id_ed25519_actividad4.pub"
```

Abre https://github.com/settings/ssh/new. Title: Mac Felipe Actividad 4. Key type: Authentication Key. En Key pega con Command + V lo que se copió. Pulsa Add SSH key y confirma tu acceso si GitHub lo solicita. Se pega únicamente la clave pública terminada en .pub.

En Terminal, desde la carpeta del repositorio:

```sh
git config core.sshCommand "ssh -i \"$HOME/.ssh/id_ed25519_actividad4\" -o IdentitiesOnly=yes"
git remote set-url origin git@github.com:FelipeGomez18/actividad4-control-versiones.git
git remote -v
ssh -T -i "$HOME/.ssh/id_ed25519_actividad4" -o IdentitiesOnly=yes -o HostKeyAlgorithms=ssh-ed25519 git@github.com
```

Si pide confirmar el servidor por primera vez, compara la huella ED25519 con la publicada por GitHub: `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU`. Si coincide, escribe yes. El resultado esperado contiene Hi FelipeGomez18 y successfully authenticated; la frase does not provide shell access es normal.

CAPTURA 04: git remote -v y la autenticación correcta. La clave privada y las contraseñas no forman parte de las evidencias.

## 6 Registrar y publicar la base

```sh
git add .
git status
git commit -m "chore: incorporar base funcional e historias con asistencia de IA declarada"
git push -u origin main
git log --oneline -3
```

CAPTURA 05: comandos add, status, commit, push y sus resultados. Usa dos capturas consecutivas si no caben legibles en una. Actualiza la página de GitHub y comprueba que aparecen index.html, js, docs y las historias.

## 7 Separar desarrollo pruebas e integración

Esta secuencia crea tres carpetas de trabajo con ramas diferentes; comparten el historial de Git, pero cada carpeta conserva su propia versión de los archivos. No se presentan como tres servidores de producción.

```sh
git branch develop
git branch pruebas
git push -u origin develop
git push -u origin pruebas
git switch develop
git worktree add ../entorno-pruebas pruebas
git worktree add ../entorno-integracion main
git worktree list
git branch -a
```

- Desarrollo: carpeta actividad4-control-versiones, con develop y las ramas por historia.
- Pruebas: carpeta entorno-pruebas, con la rama pruebas.
- Integración: carpeta entorno-integracion, con main; recibe únicamente la versión revisada en pruebas.

CAPTURA 06: git worktree list y git branch -a, donde se vean las carpetas, las ramas y los remotos.

## 8 Trabajo de Felipe en HU-01

```sh
git switch develop
git pull --ff-only origin develop
git branch hu01-registro
git switch hu01-registro
bash "$HOME/Desktop/Actividad4_Guia_Mac/herramientas/aplicar_historia.sh" HU-01
git diff
open -a "Google Chrome" index.html
```

Lee el módulo js/features/hu01-registro.js. En Chrome prueba Nueva incidencia. Intenta guardar vacía y comprueba el mensaje. Después registra: título Error al generar el informe; descripción Al generar el informe el encabezado no aparece en el documento; prioridad Alta. Debe aparecer una nueva incidencia con código INC-004 y estado Pendiente.

CAPTURA 07: validación del formulario vacío. CAPTURA 08: nueva incidencia visible y código generado.

Cuando hayas revisado y probado el cambio:

```sh
git add index.html js/features/hu01-registro.js
git status
git commit -m "feat(HU-01): integrar y validar registro asistido de incidencias"
git push -u origin hu01-registro
git switch develop
git merge --no-ff hu01-registro -m "merge: integrar HU-01 en desarrollo"
git push origin develop
```

CAPTURA 09: registro del commit, rama hu01-registro y envío. El mensaje de validación debe usarse después de realizar la prueba.

## 9 Trabajo de Felipe en HU-02

```sh
git switch develop
git pull --ff-only origin develop
git branch hu02-consulta
git switch hu02-consulta
bash "$HOME/Desktop/Actividad4_Guia_Mac/herramientas/aplicar_historia.sh" HU-02
git diff
open -a "Google Chrome" index.html
```

Recarga la página. Busca formulario y combina la búsqueda con Pendiente. Después escribe una consulta sin coincidencias y comprueba el aviso. Limpia los filtros al terminar.

CAPTURA 10: búsqueda y filtro mostrando un resultado coherente.

```sh
git add index.html js/features/hu02-consulta.js
git status
git commit -m "feat(HU-02): integrar y validar consulta y filtros asistidos"
git push -u origin hu02-consulta
git switch develop
git merge --no-ff hu02-consulta -m "merge: integrar HU-02 en desarrollo"
git push origin develop
```

## 10 Trabajo de Felipe en HU-05

```sh
git switch develop
git pull --ff-only origin develop
git branch hu05-persistencia
git switch hu05-persistencia
bash "$HOME/Desktop/Actividad4_Guia_Mac/herramientas/aplicar_historia.sh" HU-05
git diff
open -a "Google Chrome" index.html
```

Recarga para cargar el módulo. Crea una incidencia nueva y vuelve a recargar con Command + R. Debe conservarse. Usa siempre el mismo navegador y la misma ruta al comprobarlo. Si el navegador limita localStorage en archivos locales, ejecuta `python3 -m http.server 8000` en esa carpeta, si Python 3 está disponible, y prueba siempre en http://localhost:8000.

CAPTURA 11: incidencia conservada después de recargar. El pie debe explicar el procedimiento y el resultado, no solo mostrar el listado.

```sh
git add index.html js/features/hu05-persistencia.js
git status
git commit -m "feat(HU-05): integrar y validar persistencia local asistida"
git push -u origin hu05-persistencia
git switch develop
git merge --no-ff hu05-persistencia -m "merge: integrar HU-05 en desarrollo"
git push origin develop
```

## 11 Invitar a la compañera e incorporar HU-03 y HU-04

En GitHub abre el repositorio, Settings, Collaborators, Add people. Busca el usuario de ella y envía la invitación. Ella debe aceptarla. Tus pasos anteriores pueden adelantarse mientras responde.

CAPTURA 12: compañera con acceso aceptado; evita mostrar información ajena innecesaria.

Ella descarga este mismo paquete, descomprime la carpeta en su Escritorio y clona en su equipo. Si utiliza Mac, sigue los pasos de Git y SSH con su propia cuenta y un nombre propio para su clave. Si usa Windows, utilizará Git Bash y las rutas de su equipo. Debe configurar SU nombre y SU correo de GitHub en su copia; no debe reutilizar la configuración de Felipe.

Después de clonar y autenticarse, desde su repositorio:

```sh
git switch develop
git pull --ff-only origin develop
git branch hu03-estados
git switch hu03-estados
bash "$HOME/Desktop/Actividad4_Guia_Mac/herramientas/aplicar_historia.sh" HU-03
git diff
```

Ella abre la aplicación y cambia una incidencia de Pendiente a En proceso y después a Resuelta. Comprueba listado y contadores. CAPTURA 13: cambio de estado visible, tomada por ella.

```sh
git add index.html js/features/hu03-estados.js
git status
git commit -m "feat(HU-03): integrar y validar cambio de estado asistido"
git push -u origin hu03-estados
git switch develop
git merge --no-ff hu03-estados -m "merge: integrar HU-03 en desarrollo"
git push origin develop
git pull --ff-only origin develop
git branch hu04-edicion
git switch hu04-edicion
bash "$HOME/Desktop/Actividad4_Guia_Mac/herramientas/aplicar_historia.sh" HU-04
git diff
```

Ella abre o recarga la aplicación, pulsa Editar, cambia título y prioridad, guarda y comprueba que se conservan código y estado sin duplicar el registro. Prueba Cancelar. CAPTURA 14: formulario y resultado de la edición. Después:

```sh
git add index.html js/features/hu04-edicion.js
git status
git commit -m "feat(HU-04): integrar y validar edición asistida de incidencias"
git push -u origin hu04-edicion
git switch develop
git merge --no-ff hu04-edicion -m "merge: integrar HU-04 en desarrollo"
git push origin develop
git log --format="%h | %an | %s" -8
```

CAPTURA 15: comandos y commits reales de ella. Envíale a Felipe las capturas y los enlaces de sus commits. Si ambos van a modificar develop, acuerden un orden; ante un rechazo de push, revisen el resultado antes de forzar cambios.

## 12 Comprobar gitignore y el historial completo

Felipe ejecuta en su carpeta de desarrollo cuando las cinco historias estén integradas:

```sh
git switch develop
git pull --ff-only origin develop
cat .gitignore
touch prueba_temporal.tmp
git check-ignore -v prueba_temporal.tmp
git status --short
git log --all --graph --oneline --decorate
git log --all --format="%h | %an | %s"
```

CAPTURA 16: regla *.tmp y verificación de exclusión. CAPTURA 17: historial con las cinco ramas y ambos autores. ignore se demuestra con .gitignore y git check-ignore; no se ejecuta un inexistente git ignore. El temporal no debe agregarse al repositorio.

## 13 Pasar la versión de desarrollo al entorno de pruebas

```sh
git -C ../entorno-pruebas merge --no-ff develop -m "test: recibir cinco historias para verificacion"
git -C ../entorno-pruebas push origin pruebas
git -C ../entorno-pruebas branch --show-current
git -C ../entorno-pruebas log -1 --oneline
open -a "Google Chrome" ../entorno-pruebas/index.html
```

En esta carpeta repitan el recorrido completo: registro válido e inválido; búsqueda combinada con estado; cambio de estado y contadores; edición sin duplicar y Cancelar; conservación después de recargar. Cada integrante debe revisar al menos una función del otro. Anoten realmente qué probaron y qué resultado obtuvieron.

Si tienen Node.js instalado, desde la carpeta entorno-pruebas ejecuten también `node --test tests/core.test.cjs`. Las veinte pruebas adjuntas fueron preparadas con asistencia y deben distinguirse de las pruebas que ustedes ejecuten. Si no tienen Node, el recorrido manual sigue siendo necesario y no deben afirmar que ejecutaron esas pruebas automáticas.

CAPTURA 18: ruta del entorno de pruebas, rama pruebas y commit revisado. CAPTURA 19: funcionamiento y resultados de las pruebas. Si algo falla, corríjanlo primero en una nueva rama de desarrollo y vuelvan a trasladar la corrección a pruebas.

## 14 Integrar en main la versión que ya comprobaron

Solo después de aprobar las verificaciones reales:

```sh
git -C ../entorno-integracion merge --no-ff pruebas -m "release: integrar cinco historias verificadas"
git -C ../entorno-integracion push origin main
git -C ../entorno-integracion branch --show-current
git -C ../entorno-integracion log -1 --oneline
git -C ../entorno-integracion status
open -a "Google Chrome" ../entorno-integracion/index.html
```

CAPTURA 20: integración en main y aplicación final. CAPTURA 21: página de GitHub con main, los archivos y los commits de ambos. Mantengan las ramas remotas de las cinco historias para facilitar la trazabilidad.

## 15 Completar el informe y entregar

Ahora se agregan nombre, correo institucional e IdBanner de ambos. Sustituye PENDIENTE en la URL y en el registro de aportes. Para cada historia indica responsable, archivo, rama, SHA, enlace al commit, prueba y figura. El enlace de un commit tiene la forma https://github.com/FelipeGomez18/actividad4-control-versiones/commit/SHA_REAL. Copia los valores reales; no uses ese texto como enlace final.

Explica la relación con mantenimiento: necesidad detectada, alcance del cambio, análisis de impacto, implementación en rama, prueba de regresión e integración. Las cinco mejoras amplían la base y corresponden principalmente a mantenimiento perfectivo. No se debe confundir editar los datos de un reporte con corregir un defecto del código. Documenta defectos correctivos únicamente si realmente los encuentran y resuelven.

Agrega un apartado de entornos con las tres rutas, ramas, commits y resultados reales. Conserva la declaración de IA y las referencias; actualiza los párrafos futuros del borrador con las acciones que hayan realizado. Cada figura lleva número, título y nota explicativa. Las capturas deben leerse al tamaño de la página, sin credenciales privadas.

Prueba el enlace del repositorio en una ventana privada para confirmar acceso al tutor. Exporta a PDF con nombre `actividad4-FelipeGomez-NombreCompanera.pdf`, reemplazando el nombre de la compañera. Ambos deben subir el mismo PDF al campus de forma simultánea antes del 29 de noviembre de 2026 a las 23:59.

## Correspondencia con la rúbrica

| Criterio | Evidencia necesaria para aspirar al nivel máximo |
| --- | --- |
| Proceso de mantenimiento | Necesidad, impacto, cambio, verificación e integración por historia; explicación técnica propia. |
| Historias implementadas | Cinco historias completas y comprobables dentro del repositorio. |
| Ramas y colaboración | Cinco ramas funcionales, develop, pruebas, main, tres carpetas de trabajo y cambios reales de ambos. |
| Comandos | Capturas legibles de add, commit, branch, remote, push, status, log, clone y .gitignore. |
| Informe y APA | Datos completos, URL accesible, relación historia-rama-commit-prueba-figura y presentación APA 7. |

La rúbrica contiene una repetición de tres historias en dos niveles intermedios; para el nivel máximo se establece claramente cinco o más. Esta guía propone cinco completas. La calificación corresponde al tutor y depende de la ejecución y las evidencias reales.

## Fuentes oficiales de los pasos

- GitHub. Inicio rápido para repositorios. https://docs.github.com/es/repositories/creating-and-managing-repositories/quickstart-for-repositories
- Git. Instalación para macOS. https://git-scm.com/install/mac
- GitHub. Configuración de Git. https://docs.github.com/es/get-started/git-basics/set-up-git
- GitHub. Generación de una nueva clave SSH. https://docs.github.com/es/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent
- GitHub. Adición de una clave SSH. https://docs.github.com/es/authentication/connecting-to-github-with-ssh/adding-a-new-ssh-key-to-your-github-account
- GitHub. Huellas de las claves SSH. https://docs.github.com/es/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints
- GitHub. Invitación de colaboradores. https://docs.github.com/es/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository
