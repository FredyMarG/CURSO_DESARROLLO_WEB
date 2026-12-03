/**
 * Propósito: Banco de casos y adaptador de contenido Git para el motor universal.
 * Responsabilidades: Definir los casos de lectura/diagnóstico (`cases`), combinarlos con el banco
 * de evaluaciones (`../Datos/evaluaciones.js` / `CursoGitAssessments`) y entregar casos y pistas al motor compartido.
 * Dependencias: `../Datos/evaluaciones.js` (en Node) o `window.CursoGitAssessments` (en navegador),
 * DOM (`[data-git-exercise]`) y `localStorage`.
 */
(function (root) {
    // Activa el modo estricto para evitar fugas al ámbito global.
    'use strict';
    // Diccionario de casos independientes indexados por el identificador numérico de la ficha (`7`, `8`, `9`, etc.).
    const cases = {
  "7": {
    "hint": "En repositorios con varios valores, consulta alcance y origen antes de cambiarlo; distingue Git (local) de GitHub (nube) y usa -c solo para una invocación.",
    "fields": [
      [
        "Valor efectivo en repo-a",
        "select",
        "Equipo A",
        "Ana",
        "No hay valor"
      ],
      [
        "Alcance del valor efectivo",
        "select",
        "local",
        "global",
        "system"
      ],
      [
        "Comando para comprobar origen",
        "text",
        "git config --show-origin --get user.name",
        "git config --get --show-origin user.name",
        // Mostrar el ámbito añade una columna y conserva la consulta del origen y del valor.
        "git config --show-scope --show-origin --get user.name",
        "git config --show-origin --show-scope --get user.name",
        "git config --show-origin --show-scope user.name"
      ],
      [
        "Diferencia entre Git y GitHub",
        "select",
        "Git rastrea el historial localmente; GitHub aloja remotos en la nube",
        "Git y GitHub son exactamente el mismo programa",
        "GitHub es necesario para hacer cualquier commit local"
      ],
      [
        "Comando para comprobar la ruta de git en PATH (Git Bash)",
        "text",
        "command -v git",
        "which git"
      ],
      [
        "Comando puntual que NO modifica .git/config ni ~/.gitconfig",
        "select",
        "git -c user.name=Temporal config --get user.name",
        "git config --local user.name Temporal",
        "git config --global user.name Temporal"
      ],
      [
        "Comando para fijar main como rama inicial global",
        "text",
        "git config --global init.defaultBranch main",
        "git config --global init.defaultbranch main"
      ],
      [
        "Comprobación segura antes de crear una llave SSH",
        "select",
        "Listar ~/.ssh para verificar si ya existen llaves",
        "Ejecutar ssh-keygen directamente sin revisar",
        "Subir la llave privada a GitHub"
      ]
    ],
    "solution": "La configuración local prevalece sobre la global y --show-origin identifica el archivo. Git funciona localmente y GitHub aloja remotos; command -v git diagnostica PATH; -c aplica solo a una invocación; init.defaultBranch main fija la rama inicial y siempre debes listar ~/.ssh antes de generar llaves.",
    "variant": "Vuelve a predecir el origen en un repositorio sin configuración local y comprueba git var GIT_EDITOR."
  },
  "8": {
    "hint": "Prepara la validación sin incluir los documentos. Usa la terminal como modelo del índice.",
    "fields": [
      [
        "Archivos que deben quedar preparados",
        "checks",
        ["app.js"],
        "docs.md"
      ],
      [
        "Estado corto de docs.md",
        "select",
        " M",
        "M ",
        "MM",
        "??"
      ],
      [
        "Comando para comprobar lo preparado",
        "text",
        "git diff --cached",
        "git diff --staged"
      ]
    ],
    "solution": "Solo app.js pertenece al snapshot. La modificación de docs.md permanece en disco.",
    "variant": "Si solo la mitad de app.js pertenece a la tarea, practica git add -p en una carpeta independiente."
  },
  "9": {
    "hint": "Una regla no cambia una entrada que ya está en el índice.",
    "fields": [
      [
        "Archivos que Git debe omitir al preparar archivos nuevos",
        "checks",
        ["new.log"],
        "old.log",
        "README.md"
      ],
      [
        "Estado de old.log",
        "select",
        "Rastreado",
        "Ignorado y sin rastrear",
        "Eliminado en HEAD"
      ],
      [
        "Comando de diagnóstico para old.log",
        "text",
        "git ls-files -- old.log",
        "git ls-files old.log"
      ]
    ],
    "solution": "new.log está sin rastrear y coincide. old.log sigue rastreado. README.md queda disponible para preparar.",
    "variant": "Agrega !new.log y revisa el efecto de la última regla en la guía."
  },
  "12": {
    "hint": "La primera columna describe la referencia de la izquierda.",
    "fields": [
      [
        "Commits exclusivos de tu rama",
        "number",
        "2"
      ],
      [
        "Commits exclusivos de origin/main",
        "number",
        "1"
      ],
      [
        "Integración que conserva ambos linajes",
        "select",
        "Merge desde origin/main",
        "Fast-forward directo",
        "Sobrescribir el remoto"
      ]
    ],
    "solution": "El grafo diverge. Si la política pide historia lineal, coordina antes un rebase de commits privados.",
    "variant": "Interpreta 0 y 3 y decide si ff-only es posible."
  },
  "13": {
    "hint": "Separa primero la observación del remoto de la integración.",
    "fields": [
      [
        "Actualiza solo origin/main",
        "select",
        "fetch",
        "push",
        "pull"
      ],
      [
        "Integra después sin commit de mezcla",
        "select",
        "merge --ff-only origin/main",
        "push origin main",
        "fetch"
      ],
      [
        "Operación para publicar un commit local posterior",
        "select",
        "push",
        "fetch",
        "status"
      ]
    ],
    "solution": "Fetch actualiza la referencia de seguimiento, merge adelanta main y push actualiza la referencia remota.",
    "variant": "Describe qué pasaría con pull --ff-only si hubieras confirmado otro cambio local."
  },
  "14": {
    "hint": "Verifica después el número de padres con git show -s --format=%P HEAD.",
    "fields": [
      [
        "Punta tras --ff-only",
        "select",
        "C",
        "A",
        "Un merge de dos padres"
      ],
      [
        "Padres del commit tras --no-ff",
        "number",
        "2"
      ],
      [
        "Padres del commit posterior a --squash",
        "number",
        "1"
      ]
    ],
    "solution": "FF mueve una referencia. El merge de dos padres registra ambas puntas y squash deja un commit ordinario.",
    "variant": "Repite la predicción si la rama de destino avanzó hacia un commit D."
  },
  "18": {
    "hint": "Identifica el aporte de una revisión sin atribuir todavía el defecto.",
    "fields": [
      [
        "Búsqueda con número de línea",
        "text",
        "git grep -n TIMEOUT",
        "git grep -n -- TIMEOUT"
      ],
      [
        "Inspección de líneas 10 a 12",
        "text",
        "git blame -L 10,12 -- app.js",
        "git blame -L 10,12 app.js"
      ],
      [
        "Qué demuestra blame",
        "select",
        "Último cambio registrado de la línea",
        "Quién introdujo el defecto",
        "Qué archivo nunca cambió"
      ]
    ],
    "solution": "grep localiza usos en el snapshot. blame muestra origen registrado; lee el parche y reproduce el fallo.",
    "variant": "Compara después git log -S TIMEOUT y git log -G TIMEOUT."
  },
  "19": {
    "hint": "Cada diff compara dos snapshots distintos.",
    "fields": [
      [
        "Comparación disco frente al índice",
        "select",
        "git diff",
        "git diff --cached",
        "git log"
      ],
      [
        "Comparación índice frente a HEAD",
        "select",
        "git diff --cached",
        "git diff",
        "git blame"
      ],
      [
        "Comparación de HEAD frente a la base común con origin/main",
        "select",
        "git diff origin/main...HEAD",
        "git diff --cached",
        "git show-ref"
      ]
    ],
    "solution": "En este contexto ... usa el ancestro común de las referencias como base para ver la propuesta.",
    "variant": "Predice por qué git diff origin/main HEAD puede dar un resultado distinto."
  },
  "20": {
    "hint": "Se evalúa el impacto observable, no solo el prefijo escrito.",
    "fields": [
      [
        "Corrección compatible",
        "text",
        "2.4.8"
      ],
      [
        "Nueva capacidad compatible",
        "text",
        "2.5.0"
      ],
      [
        "Eliminación de una opción pública",
        "text",
        "3.0.0"
      ],
      [
        "Marca explícita de ruptura en un Conventional Commit",
        "select",
        "! o pie BREAKING CHANGE",
        "chore siempre",
        "El scope por sí solo"
      ]
    ],
    "solution": "PATCH corrige, MINOR amplía y MAJOR rompe el contrato. Una ruptura puede estar marcada con ! o con un pie.",
    "variant": "Determina la precedencia de 3.0.0-rc.1 y 3.0.0."
  },
  "21": {
    "hint": "Usa solo valores ficticios durante la práctica.",
    "fields": [
      [
        "Primera acción en un incidente real",
        "select",
        "Revocar y rotar",
        "Borrar el archivo actual únicamente",
        "Cambiar el nombre de la rama"
      ],
      [
        "Evidencias y acciones posteriores",
        "checks",
        ["Revisar uso y alcance", "Coordinar limpieza si procede"],
        "Publicar la credencial en el informe"
      ],
      [
        "Qué resuelve .gitignore",
        "select",
        "Prevención de adiciones accidentales futuras",
        "Revocación en el proveedor",
        "Desaparición automática del historial"
      ]
    ],
    "solution": "La revocación corta el acceso. La revisión y la limpieza coordinada atienden el alcance y las copias.",
    "variant": "Vuelve a resolver el caso cuando el valor solo está en el índice."
  },
  "22": {
    "hint": "Evita aumentar permisos antes de entender la capa del fallo.",
    "fields": [
      [
        "Primer elemento a inspeccionar",
        "select",
        "Log del paso de sintaxis",
        "Token con permisos de escritura",
        "Registros de despliegue"
      ],
      [
        "Comando local del curso",
        "text",
        "node scripts/check-frontend-syntax.cjs"
      ],
      [
        "Permiso suficiente para un checkout de solo lectura",
        "select",
        "contents: read",
        "contents: write",
        "administración"
      ]
    ],
    "solution": "Reproduce el comando exacto en una copia de práctica. Consulta el primer fallo y conserva permisos mínimos.",
    "variant": "Contrasta este diagnóstico con un YAML que no llega a crear ningún job."
  },
  "23": {
    "hint": "Ordena tres operaciones que conservan el trabajo de ambos.",
    "fields": [
      [
        "Orden de recuperación",
        "order",
        [
          "Fetch e inspeccionar",
          "Integrar los dos linajes",
          "Probar y hacer push"
        ],
        [
          "Probar y hacer push",
          "Integrar los dos linajes",
          "Fetch e inspeccionar"
        ]
      ]
    ],
    "solution": "Descarga e inspecciona antes de integrar. Publica solo después de verificar el árbol y los commits.",
    "variant": "Reproduce el caso con el remoto bare del centro de laboratorios."
  },
  "24": {
    "hint": "Asigna a cada objeto la responsabilidad que tiene en el snapshot.",
    "fields": [
      [
        "Objeto C",
        "select",
        "Commit",
        "Blob",
        "Tree",
        "Tag anotado"
      ],
      [
        "Objeto T",
        "select",
        "Tree",
        "Commit",
        "Blob",
        "Tag anotado"
      ],
      [
        "Objeto B",
        "select",
        "Blob",
        "Commit",
        "Tree",
        "Tag anotado"
      ],
      [
        "Comando de inspección del blob B",
        "select",
        "git cat-file -p B",
        "git switch B",
        "git push B"
      ]
    ],
    "solution": "El commit enlaza un árbol; el árbol guarda nombres y el blob contiene bytes compartidos.",
    "variant": "Predice qué identificadores cambiarán si renombras solo b.txt."
  }
};
    // Amplía M02 sin cambiar las claves históricas ni crear fichas duplicadas.
    cases["8"].fields.push(
        ["Comando para preparar solo app.js", "text", "git add -- app.js", "git add app.js"],
        ["Si editas app.js nuevamente después de prepararlo, ¿qué estado muestra?", "select", "MM", "AM", "??"],
        ["Comando para ver las ediciones posteriores no preparadas", "text", "git diff", "git diff -- app.js", "git diff app.js"],
        ["¿Qué versión de app.js registra el commit?", "select", "La versión del índice", "La última edición del disco", "Ambas versiones"],
        ["Comando para consultar el contenido de app.js en el commit recién creado", "text", "git show HEAD:app.js", "git --no-pager show HEAD:app.js"]
    ); // Evalúa producción de comandos y predicción de estados.
    cases["8"].solution += " Si app.js vuelve a editarse después de add, aparece MM. git diff muestra la edición pendiente; el commit lee el índice y git show HEAD:app.js permite comprobar el contenido confirmado.";
    cases["9"].fields.push(
        ["Comando para identificar la regla que excluye new.log", "text", "git check-ignore -v -- new.log", "git check-ignore -v new.log"],
        ["Comando para dejar de rastrear old.log sin borrar su archivo físico", "text", "git rm --cached -- old.log", "git rm --cached old.log"],
        ["Estado de new.log con git status --short --ignored", "select", "!!", "??", "MM"],
        ["Reglas que permiten conservar logs/conservar.log sin excluir el directorio padre", "select", "logs/* seguido de !logs/conservar.log", "logs/ seguido de !logs/conservar.log", "logs/ solamente"],
        ["¿Qué ocurre con old.log en commits anteriores tras dejar de rastrearlo?", "select", "Permanece en el historial anterior", "Desaparece de todos los commits", "Se elimina del disco automáticamente"]
    ); // Comprueba exclusión, diagnóstico y consecuencias históricas.
    cases["9"].solution += " check-ignore -v identifica la regla de new.log; rm --cached retira old.log del índice sin borrar su copia física (confirma luego la retirada). La excepción requiere que el padre no esté excluido. Los commits previos no cambian.";
    // Casos complementarios M02; cada clave conserva un progreso independiente.
    Object.assign(cases, {
    "m02-estados": {
        "hint": "Cada columna describe una comparación distinta.",
        "fields": [
            [
                "base.txt preparado y editado nuevamente (ya rastreado)",
                "select",
                "MM",
                "AM",
                " M"
            ],
            [
                "nuevo.txt preparado y editado nuevamente",
                "select",
                "AM",
                "MM",
                "??"
            ],
            [
                "eliminado.txt borrado solo del disco",
                "select",
                " D",
                "D ",
                "??"
            ],
            [
                "borrador.log ignorado con --ignored",
                "select",
                "!!",
                "??",
                "MM"
            ],
            [
                "Comando para ver también ignorados",
                "text",
                "git status --short --ignored",
                "git status -s --ignored"
            ]
        ],
        "solution": "MM y AM distinguen archivo previamente confirmado de archivo nuevo. La segunda columna señala la eliminación no preparada. !! indica exclusión.",
        "variant": "Reproduce el escenario real y compara la eliminación antes y después de add."
    },
    "m02-atomicos": {
        "hint": "Cada confirmación debe tener una intención independiente.",
        "fields": [
            [
                "Primera mejora autorizada: solo README.md",
                "text",
                "git add -- README.md",
                "git add README.md"
            ],
            [
                "Consulta previa a cada commit",
                "text",
                "git diff --staged",
                "git diff --cached"
            ],
            [
                "Número de commits tras una base y dos mejoras",
                "number",
                "3"
            ],
            [
                "Estado del borrador sin preparar",
                "select",
                "??",
                "A ",
                "MM"
            ],
            [
                "Qué muestra git show --stat HEAD~1",
                "select",
                "Resumen del commit anterior",
                "Contenido del índice actual",
                "Archivos ignorados"
            ]
        ],
        "solution": "Prepara y confirma una ruta por vez. El borrador permanece sin rastrear y cada revisión muestra un propósito.",
        "variant": "Intercambia el orden de las dos mejoras sin mezclar cambios."
    },
    "m02-instantaneas": {
        "hint": "El índice conserva V2 aunque el disco cambie a V3.",
        "fields": [
            [
                "Antes de confirmar: contenido del disco",
                "select",
                "V3",
                "V2",
                "V1"
            ],
            [
                "Contenido del índice",
                "select",
                "V2",
                "V3",
                "V1"
            ],
            [
                "Contenido de HEAD",
                "select",
                "V1",
                "V2",
                "V3"
            ],
            [
                "Consulta del índice",
                "text",
                "git show :notas.txt",
                "git --no-pager show :notas.txt"
            ],
            [
                "Después de confirmar, contenido de HEAD",
                "select",
                "V2",
                "V3",
                "V1"
            ],
            [
                "Comparación preparada tras confirmar",
                "select",
                "Vacía",
                "V2 frente a V3",
                "V1 frente a V3"
            ]
        ],
        "solution": "El commit registra V2; la edición V3 permanece en disco. El índice y HEAD coinciden al confirmar.",
        "variant": "Repite con una edición adicional sin preparar."
    },
    "m02-desorden": {
        "hint": "Limita el índice a las rutas autorizadas.",
        "fields": [
            [
                "Rutas autorizadas",
                "checks",
                [
                    "manual.txt",
                    ".gitignore"
                ],
                "obsoleto.txt",
                "nuevo.txt",
                "notas.log"
            ],
            [
                "Comando de preparación selectiva",
                "text",
                "git add -- manual.txt .gitignore",
                "git add manual.txt .gitignore",
                "git add -- .gitignore manual.txt",
                "git add .gitignore manual.txt"
            ],
            [
                "Eliminación pendiente tras confirmar",
                "select",
                " D",
                "D ",
                "!!"
            ],
            [
                "nuevo.txt tras confirmar",
                "select",
                "??",
                "A ",
                "MM"
            ],
            [
                "notas.log tras confirmar con --ignored",
                "select",
                "!!",
                "??",
                "A "
            ]
        ],
        "solution": "Confirma solo manual.txt y .gitignore. La eliminación y el archivo nuevo quedan pendientes y el registro ignorado.",
        "variant": "Añade otra modificación no autorizada y conserva su estado."
    },
    "m02-rastreo": {
        "hint": "Una regla de exclusión no altera por sí sola el índice.",
        "fields": [
            [
                "Consulta del rastreo anterior",
                "text",
                "git ls-files -- legacy.log",
                "git ls-files legacy.log"
            ],
            [
                "Retirada sin borrar la copia física",
                "text",
                "git rm --cached -- legacy.log",
                "git rm --cached legacy.log"
            ],
            [
                "Regla que excluye nuevo.log",
                "text",
                "git check-ignore -v -- nuevo.log",
                "git check-ignore -v nuevo.log"
            ],
            [
                "Después de confirmar la retirada, legacy.log en disco",
                "select",
                "Permanece",
                "Desaparece"
            ],
            [
                "Consulta histórica del archivo",
                "text",
                "git show HEAD~1:legacy.log",
                "git --no-pager show HEAD~1:legacy.log"
            ]
        ],
        "solution": "La retirada modifica el índice y el nuevo commit, no el historial anterior. Usa datos ficticios.",
        "variant": "Comprueba las reglas y el índice antes y después de confirmar."
    }
});
    // M03: diagnóstico de seguimiento, configuración y publicación sin sobrescritura.
    cases["13"].fields.push(
        ["Comando que lista las direcciones de origin", "text", "git remote -v"],
        ["Comando que muestra la rama de seguimiento", "text", "git branch -vv"],
        ["Publica main y establece seguimiento", "text", "git push -u origin main", "git push --set-upstream origin main"],
        ["Tras fetch, ¿qué ocurre con HEAD local?", "select", "Permanece igual", "Avanza automáticamente", "Se elimina"],
        ["Si las dos puntas tienen commits exclusivos", "select", "Conservar ambas puntas y estudiar la integración", "Forzar push", "Borrar la copia local"]
    ); // Evalúa los conceptos de M03 antes de las fusiones avanzadas.
    cases["13"].solution += " remote -v permite comprobar la dirección; branch -vv muestra seguimiento; push -u lo establece. Fetch no mueve HEAD. Si diverge, conserva ambas puntas y continúa en M04.";
    // Casos de M03, con identificadores independientes.
    Object.assign(cases, {
    "m03-05a": {
        "hint": "Diagnostica origin duplicado y corrige una dirección sin perder commits.",
        "fields": [
            [
                "Consulta las direcciones configuradas",
                "text",
                "git remote -v"
            ],
            [
                "Si origin ya existe, ¿qué haces primero?",
                "select",
                "Inspeccionar su dirección",
                "Añadir origin otra vez",
                "Borrar el repositorio"
            ],
            [
                "Corrige origin hacia ../remoto.git",
                "text",
                "git remote set-url origin ../remoto.git"
            ],
            [
                "¿Cambia HEAD al corregir la URL?",
                "select",
                "No",
                "Sí"
            ]
        ],
        "solution": "Usa remote -v, remote set-url y fetch. Conserva el SHA de HEAD antes y después; la corrección no altera commits.",
        "variant": "En una carpeta temporal crea un remoto bare válido y un repositorio de trabajo con un commit. Configura origin con una ruta equivocada, intenta fetch, inspecciona la dirección y corrígela. No uses un servidor real."
    },
    "m03-05b": {
        "hint": "Distingue origin, origin/main y upstream.",
        "fields": [
            [
                "Clona el remoto local en copia",
                "text",
                "git clone ../remoto.git ../copia"
            ],
            [
                "Consulta la rama de seguimiento",
                "text",
                "git branch -vv"
            ],
            [
                "Configura seguimiento de main existente",
                "text",
                "git branch --set-upstream-to=origin/main main"
            ],
            [
                "¿Qué representa origin/main?",
                "select",
                "Una referencia local de seguimiento",
                "La rama local actual",
                "El servidor mismo"
            ]
        ],
        "solution": "Clone normalmente configura origin y seguimiento de la rama inicial. branch -vv permite comprobarlo; set-upstream-to establece el vínculo sin publicar.",
        "variant": "Publica un commit inicial hacia un bare temporal. Clona en otra carpeta, inspecciona remote -v y branch -vv. En una copia de práctica sin seguimiento configura origin/main como upstream cuando exista."
    },
    "m03-05c": {
        "hint": "Compara SHA antes y después de fetch y pull.",
        "fields": [
            [
                "Consulta la revisión local",
                "text",
                "git rev-parse HEAD"
            ],
            [
                "Descarga sin integrar",
                "text",
                "git fetch origin"
            ],
            [
                "Tras fetch, HEAD local",
                "select",
                "Permanece igual",
                "Avanza siempre"
            ],
            [
                "Integra solo mediante avance rápido",
                "text",
                "git pull --ff-only"
            ],
            [
                "Después de integrar sin nuevos commits remotos, HEAD y origin/main",
                "select",
                "Coinciden",
                "Divergen"
            ]
        ],
        "solution": "Fetch actualiza origin/main, no HEAD. Pull --ff-only permite avanzar si A es ancestro. Contrasta SHA y contenido.",
        "variant": "Usa dos clones del laboratorio 04. Desde B publica una modificación nueva; en A registra HEAD y origin/main antes de fetch, después de fetch y después de pull --ff-only. A debe estar limpio y sin commits exclusivos."
    },
    "m03-05d": {
        "hint": "Reconoce divergencia y preserva ambas puntas.",
        "fields": [
            [
                "Primer paso tras un rechazo por divergencia",
                "text",
                "git fetch origin"
            ],
            [
                "Cuenta los commits exclusivos de ambas puntas",
                "text",
                "git rev-list --left-right --count HEAD...origin/main"
            ],
            [
                "Salida 1 1 significa",
                "select",
                "Un commit exclusivo por lado",
                "Ambas puntas iguales",
                "Solo el remoto avanzó"
            ],
            [
                "Decisión segura en M03",
                "select",
                "Conservar ambas puntas para M04",
                "Forzar push",
                "Borrar el commit local"
            ]
        ],
        "solution": "El rechazo protege la historia remota. Fetch permite inspeccionar las dos puntas; no fuerces ni integres aún.",
        "variant": "Tras sincronizar dos clones, crea un commit distinto en cada uno. Publica B, intenta publicar A y registra el rechazo. Descarga en A y cuenta los commits exclusivos. Detente antes de integrar."
    },
    "m03-05e": {
        "hint": "Distingue autoría, credenciales, permisos y errores de acceso.",
        "fields": [
            [
                "user.email identifica",
                "select",
                "Autoría del commit",
                "Permiso de escritura",
                "Token de acceso"
            ],
            [
                "Repository not found: comprueba primero",
                "select",
                "URL y permisos",
                "Reescribir historial",
                "Desactivar seguridad"
            ],
            [
                "Autenticación HTTPS segura",
                "select",
                "Gestor de credenciales o token con permisos mínimos",
                "Token dentro de la URL",
                "Contraseña de cuenta en el comando"
            ],
            [
                "Antes de publicar, revisa",
                "checks",
                [
                    "Commits que se publicarán",
                    "Permisos del remoto"
                ],
                "Compartir el token"
            ],
            [
                "Si se expuso una credencial real",
                "select",
                "Revocar o rotar y revisar exposición",
                "Solo añadirla a .gitignore",
                "Ignorar el incidente"
            ]
        ],
        "solution": "Autoría no autentica. Comprueba URL y permisos; usa un gestor configurado o credenciales de alcance mínimo. Nunca incluyas secretos en evidencias.",
        "variant": "Analiza cuatro situaciones ficticias: URL equivocada, repositorio privado sin permiso, credencial caducada y autoría incorrecta. Para la parte local inspecciona remote -v y config --local. La práctica real de GitHub es opcional, en repositorio privado propio y sin compartir secretos."
    }
});
    // Casos de M04 con progreso independiente.
    Object.assign(cases, {
    "m04-06a": {
        "hint": "Crea referencias y cambia de rama sin confundir sus punteros.",
        "fields": [
            [
                "Crea docs sin cambiar de rama",
                "text",
                "git branch docs"
            ],
            [
                "Consulta la rama activa",
                "text",
                "git branch --show-current"
            ],
            [
                "Crea y activa feature",
                "text",
                "git switch -c feature"
            ],
            [
                "Tras confirmar en docs, la punta de main",
                "select",
                "Permanece igual",
                "Avanza automáticamente"
            ]
        ],
        "solution": "branch crea una referencia; switch cambia HEAD y el árbol cuando es compatible. Solo avanza la rama activa.",
        "variant": "Desde un commit base crea docs con git branch; verifica que sigues en main. Cambia a docs, confirma una mejora y vuelve a main. Compara las puntas."
    },
    "m04-06b": {
        "hint": "Distingue una rama activa de HEAD separado.",
        "fields": [
            [
                "Consulta una revisión anterior sin activar rama",
                "text",
                "git switch --detach HEAD~1"
            ],
            [
                "En detached HEAD, branch --show-current devuelve",
                "select",
                "Vacío",
                "main"
            ],
            [
                "Crea una rama que conserve la revisión consultada",
                "text",
                "git switch -c consulta"
            ],
            [
                "¿Se mueve main al consultar otra revisión?",
                "select",
                "No",
                "Sí"
            ]
        ],
        "solution": "HEAD separado apunta directamente al commit. Crear una rama conserva una referencia; main no cambia.",
        "variant": "Crea dos commits; anota main, consulta HEAD~1 sin rama y verifica que no hay nombre activo. Crea consulta desde esa revisión y vuelve a main."
    },
    "m04-06c": {
        "hint": "Identifica puntas y ancestros antes de integrar.",
        "fields": [
            [
                "Consulta el ancestro común",
                "text",
                "git merge-base main feature"
            ],
            [
                "Visualiza todas las ramas en el grafo",
                "text",
                "git log --graph --oneline --all",
                "git log --oneline --graph --all"
            ],
            [
                "Si B y C son hijos distintos de A, el ancestro común es",
                "select",
                "A",
                "B",
                "C"
            ],
            [
                "¿Es posible avance rápido de B a C?",
                "select",
                "No",
                "Sí"
            ]
        ],
        "solution": "Las puntas divergen desde A; el avance rápido exige ascendencia, no solo una base común.",
        "variant": "Desde A crea B en main y C en feature con archivos distintos. Dibuja las dos rutas y comprueba el ancestro común."
    },
    "m04-06d": {
        "hint": "Comprueba cuándo una referencia puede avanzar sin crear otro commit.",
        "fields": [
            [
                "Comprueba si main es ancestro de feature",
                "text",
                "git merge-base --is-ancestor main feature"
            ],
            [
                "Integra exclusivamente por avance rápido",
                "text",
                "git merge --ff-only feature"
            ],
            [
                "HEAD final coincide con",
                "select",
                "La punta previa de feature",
                "La base inicial",
                "Un commit nuevo"
            ],
            [
                "Nuevos commits creados por el avance rápido",
                "number",
                "0"
            ]
        ],
        "solution": "El avance rápido mueve main al commit existente; no crea otro commit.",
        "variant": "Crea un commit en feature sin modificar main, integra con --ff-only y compara las puntas y el número de commits."
    },
    "m04-06e": {
        "hint": "Conserva los dos historiales y comprueba los padres.",
        "fields": [
            [
                "Tras rechazar --ff-only, HEAD",
                "select",
                "Permanece igual",
                "Avanza a feature"
            ],
            [
                "Integra las puntas sin abrir editor de mensaje",
                "text",
                "git merge --no-edit feature"
            ],
            [
                "Consulta los padres",
                "text",
                "git show -s --format=%P HEAD"
            ],
            [
                "Número de padres del merge de dos ramas divergentes sin conflicto",
                "number",
                "2"
            ]
        ],
        "solution": "El rechazo preserva HEAD. La fusión exitosa conserva ambos aportes y registra las dos puntas como padres.",
        "variant": "Crea dos aportes en archivos distintos; intenta --ff-only, registra el rechazo esperado, integra y verifica los padres."
    },
    "m04-06f": {
        "hint": "Comprueba ascendencia antes de borrar referencias.",
        "fields": [
            [
                "Comprueba que feature está contenida en main",
                "text",
                "git merge-base --is-ancestor feature main"
            ],
            [
                "Elimina una rama integrada",
                "text",
                "git branch -d feature"
            ],
            [
                "Antes de integrar, -d en este escenario",
                "select",
                "Rechaza la eliminación",
                "Borra siempre"
            ],
            [
                "Al borrar una rama integrada, sus commits alcanzables desde main",
                "select",
                "Permanecen accesibles",
                "Desaparecen"
            ]
        ],
        "solution": "Con rama sin upstream, -d comprueba integración en HEAD. Verifica ascendencia desde main; nunca uses -D en la práctica.",
        "variant": "Crea feature sin upstream con un commit propio. Regresa a main, comprueba el rechazo de branch -d, integra y elimina de forma segura."
    }
});
    // Asocia el caso integrador a final, que es el identificador de la página y de su progreso persistido.
    cases.final = {
        // Ofrece una orientación breve antes de mostrar la respuesta completa.
        hint: 'Diagnostica las referencias, el índice y los síntomas de CI como evidencias independientes.',
        fields: [
            ['Fundamentos. Retira del índice una eliminación de app.js y conserva el archivo físico', 'text',
                'git restore --staged -- app.js', 'git reset HEAD -- app.js'],
            ['Intermedio. El push falla y la rama diverge. ¿Qué haces primero?', 'select',
                'Hacer fetch e inspeccionar el grafo', 'Forzar el push', 'Borrar la rama del compañero'],
            ['Intermedio. Existe un conflicto. ¿Qué salida debe quedar vacía antes de continuar?', 'text',
                'git ls-files -u', 'git diff --name-only --diff-filter=U'],
            ['Avanzado. La credencial era real y se publicó. ¿Qué acciones iniciales aplican?', 'checks',
                ['Revocar y rotar', 'Revisar uso y alcance'], 'Borrar solo el último archivo'],
            ['Avanzado. ¿Qué observa un check de sintaxis que sale con 1?', 'select',
                'El primer error reproducible en el log del paso', 'La falta de permisos de escritura por defecto'],
            ['Entrega. La corrección es compatible y la versión es 3.4.5', 'text', '3.4.6'],
            ['Internos. Dos nombres contienen los mismos bytes. ¿Qué puede reutilizar Git?', 'select',
                'Un blob', 'Un nombre de archivo', 'Dos referencias HEAD']
        ],
        // Conserva una respuesta de referencia que se muestra después del intento.
        solution: 'El índice se restaura desde HEAD sin tocar el disco. Fetch separa diagnóstico e integración. El merge requiere un índice sin conflictos. Revocar y revisar contiene una exposición. Diagnostica el paso de CI, incrementa PATCH para una corrección compatible y reconoce el blob como contenido reutilizable.',
        variant: 'Reproduce las tres primeras evidencias en un repositorio temporal del Centro de Laboratorios.'
    };
    // El banco por nivel se carga únicamente en evaluaciones. Las fichas conservan sus casos propios.
    const assessments = typeof module === 'object' && module.exports
        ? require('../Datos/evaluaciones.js')
        : root.CursoGitAssessments;
    Object.assign(cases, assessments);

    // Cada clave de ficha conserva sus dos ayudas intermedias separadas del diagnóstico y del solucionario.
    const steps = {
        'm04-06a': ['Predice las referencias.', 'Verifica el grafo, SHA y estado real.'],
        'm04-06b': ['Predice las referencias.', 'Verifica el grafo, SHA y estado real.'],
        'm04-06c': ['Predice las referencias.', 'Verifica el grafo, SHA y estado real.'],
        'm04-06d': ['Predice las referencias.', 'Verifica el grafo, SHA y estado real.'],
        'm04-06e': ['Predice las referencias.', 'Verifica el grafo, SHA y estado real.'],
        'm04-06f': ['Predice las referencias.', 'Verifica el grafo, SHA y estado real.'],
        'm03-05a': ['Identifica la referencia afectada.', 'Comprueba la salida antes de integrar o publicar.'],
        'm03-05b': ['Identifica la referencia afectada.', 'Comprueba la salida antes de integrar o publicar.'],
        'm03-05c': ['Identifica la referencia afectada.', 'Comprueba la salida antes de integrar o publicar.'],
        'm03-05d': ['Identifica la referencia afectada.', 'Comprueba la salida antes de integrar o publicar.'],
        'm03-05e': ['Identifica la referencia afectada.', 'Comprueba la salida antes de integrar o publicar.'],
        'm02-estados': ['Predice primero los estados del escenario.', 'Contrasta los comandos y las salidas en una carpeta temporal.'],
        'm02-atomicos': ['Predice primero los estados del escenario.', 'Contrasta los comandos y las salidas en una carpeta temporal.'],
        'm02-instantaneas': ['Predice primero los estados del escenario.', 'Contrasta los comandos y las salidas en una carpeta temporal.'],
        'm02-desorden': ['Predice primero los estados del escenario.', 'Contrasta los comandos y las salidas en una carpeta temporal.'],
        'm02-rastreo': ['Predice primero los estados del escenario.', 'Contrasta los comandos y las salidas en una carpeta temporal.'],
        7: ['Usa las opciones --show-scope y --show-origin de git config.', 'Compara primero el valor efectivo con --get y después su archivo de origen.'],
        8: ['Contrasta git diff con git diff --staged.', 'Registra qué versión está en cada lado antes de preparar únicamente app.js.'],
        9: ['Usa git ls-files para el índice y git check-ignore -v para la regla.', 'Comprueba por separado old.log y new.log. Una coincidencia de patrón no basta para saber si un archivo ya está rastreado.'],
        12: ['Consulta git rev-list --left-right --count HEAD...origin/main.', 'Asocia la primera cantidad con HEAD y la segunda con origin/main. Antes de integrar, comprueba si una punta contiene la otra.'],
        13: ['Distingue git fetch, git merge y git push.', 'Actualiza las referencias de seguimiento, confirma que main puede avanzar y comprueba el historial antes de publicar.'],
        14: ['Usa git show -s --format=%P HEAD para contar padres.', 'Dibuja la punta antes y después de cada estrategia. Para squash, cuenta los padres del commit que confirmas después.'],
        18: ['Consulta git grep -n y git blame -L.', 'Busca TIMEOUT y acota después el historial a las líneas pedidas. Formula una hipótesis que puedas verificar con git show.'],
        19: ['Compara las formas de git diff con --cached y con tres puntos.', 'Escribe los dos estados que quieres comparar en cada caso. Para la propuesta, parte del ancestro común.'],
        20: ['Aplica MAJOR, MINOR o PATCH a cada cambio por separado.', 'Parte de 2.4.7 en cada caso. Reinicia los campos menores cuando corresponda y distingue la decisión de versión de la sintaxis del mensaje.'],
        21: ['Consulta el proveedor de la credencial y distingue revocación, exclusión y limpieza.', 'Rota la credencial primero, registra la exposición sin copiarla y decide con el equipo si corresponde limpiar el historial.'],
        22: ['Compara el log del paso, el código de salida y permissions.', 'Identifica primero el paso que falló. Reproduce su comando en una copia del SHA y revisa los permisos solo si el mensaje los señala.'],
        23: ['Distingue git fetch, git merge y git push.', 'Inspecciona ambas puntas antes de integrar. Comprueba que el árbol conserva los dos cambios y solo entonces publica.'],
        24: ['Usa git cat-file -t para el tipo y git cat-file -p para el contenido.', 'Sigue la referencia desde el commit a su árbol y de cada entrada a los bytes del blob.'],
        fundamentos: ['Relaciona git diff, git diff --staged, git fetch y git merge con su ámbito.', 'Separa disco, índice e historial. Para avanzar una rama comprueba primero si la punta destino es ancestro.'],
        intermedio: ['Consulta git add, git revert y git stash apply y distingue revisión de entrega.', 'Identifica las operaciones sobre historia pública y el SHA que se revisó. Calcula la versión a partir de la compatibilidad del cambio.'],
        final: ['Inspecciona el índice, el grafo, el log del paso y el tipo del objeto Git.', 'Resuelve la exposición primero. Para la integración, descarga referencias, comprueba el conflicto y asocia la validación al SHA que vas a entregar.'],
    };

    // Expone únicamente el banco de contenido para las pruebas unitarias.
    if (typeof module === 'object' && module.exports) module.exports = { cases };
    // El navegador usa exclusivamente el motor compartido.
    if (!root.document) return;
    const host = root.document.querySelector('[data-git-exercise]'); // Localiza la ficha declarada.
    const id = host?.dataset.gitExercise; // Identifica el contenido y la clave histórica.
    const exercise = Object.hasOwn(cases, id) ? cases[id] : null; // Rechaza identificadores desconocidos.
    if (!exercise) return;
    if (!root.AcademyExercise) throw new Error('Falta el motor global de ejercicios');
    // Conserva las ayudas, el progreso y los identificadores históricos de Git.
    root.AcademyExercise.mount(host, exercise, {id, hints: steps[id], storageKey: 'curso_git_ficha_v1_' + id, isAssessment: host.hasAttribute('data-git-assessment'), legacyGit: true});
})(globalThis);
