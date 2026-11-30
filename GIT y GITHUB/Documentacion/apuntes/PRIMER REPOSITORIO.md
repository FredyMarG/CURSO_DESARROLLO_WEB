# GUÍA DE ESTUDIO — Módulo 02: Primer Repositorio y Commits

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Domina el ciclo de vida de los archivos en Git: Working Directory, Staging Area y Repository con git init, status, add, commit y .gitignore.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## Qué debes poder hacer

- **Nivel y dificultad** · Inicial · básica.
- **Prerrequisitos** · Introducción y configuración.
- **Objetivo y competencia** · Preparar cambios de forma selectiva y comprobar qué quedará en un commit.
- **Evidencia de aprendizaje** · Si modificas dos archivos rastreados y preparas solo uno, `git diff --cached --name-status` muestra el preparado y `git diff --name-status` muestra el otro. Explica qué tres estados estás comparando.

## 1. Crear un repositorio con git init

Al ejecutar `git init` dentro de la carpeta de tu proyecto, Git crea una subcarpeta oculta llamada `.git` donde guardará todo el historial.
        
```bash
mkdir mi-portafolio
cd mi-portafolio
git init
git status
```

        **Regla de oro:** nunca hagas `git init` en tu carpeta de usuario (`C:\Users\tu`) ni dentro de otro repo Git ya existente.

## 2. Los 3 estados fundamentales de Git

| Área | Qué contiene | Comando que la mueve |
| --- | --- | --- |
| 1. Working Directory | Archivos modificados o nuevos (sin preparar) | Editas en VS Code |
| 2. Staging Area (Index) | Cambios seleccionados para la próxima foto | git add archivo / git add . |
| 3. Repository (.git) | Historial permanente de commits guardados | git commit -m "mensaje" |

## 3. Revisar cambios con status, diff y log

```bash
# Ver qué cambió y qué está en staging
git status
git status -s          # Formato corto

# Ver líneas exactas modificadas antes de git add
git diff

# Ver historial de commits
git log
git log --oneline --graph --decorate
```

## 4. Cómo escribir mensajes de commit profesionales

Un commit debe representar **una unidad lógica de trabajo** y explicar qué cambia (en imperativo):
        
| Mal mensaje ❌ | Buen mensaje ✅ |
| --- | --- |
| cambios / arreglado | feat: agrega formulario de registro |
| asdfasdf | fix: corrige validación de correo vacío |
| todo el proyecto | docs: actualiza guía de instalación en README |

## 5. El archivo .gitignore

`.gitignore` le indica a Git qué archivos o carpetas **jamás** debe rastrear ni subir (dependencias pesadas, secretos, temporales).
        
```bash
# Ejemplo .gitignore profesional para Web/Node
node_modules/
.env
.env.local
dist/
coverage/
*.log
.DS_Store
```

## 6. ¿Qué pasa si ya subí un .env antes del .gitignore?

Añadir un archivo a `.gitignore` **no** lo deja de rastrear si Git ya lo guardó en un commit previo. Debes sacarlo del índice sin borrarlo de tu disco:
        
```bash
git rm --cached .env
git commit -m "chore: deja de rastrear .env"
```

        Y si contenía contraseñas o API keys reales y ya hiciste push, **rótalas inmediatamente**.

## 7. Diagrama de flujo del módulo

```mermaid
flowchart LR
    A[Editar en Working Tree] --> B[git add al Staging Area]
    B --> C[git commit al Repositorio]
    C --> D[git push hacia GitHub]
    D --> E[Pull Request y Merge en main]
```

## 8. Práctica guiada paso a paso

1. Abre la terminal integrada de VS Code dentro de una carpeta de práctica.
2. Ejecuta `git status` antes y después de cada comando para observar cómo cambia el estado.
3. Prueba los ejemplos de este módulo en una rama temporal antes de aplicarlos a tu repositorio principal.
4. Verifica los resultados en el **Simulador Interactivo** y en el **Quiz** del módulo.

## 9. Autoevaluación rápida

- **1. ¿Qué comando prepara los cambios antes de hacer commit?**
  - Respuesta correcta: **git add** — Correcto: git add mueve los cambios al Staging Area.
- **2. ¿Para qué sirve el archivo .gitignore?**
  - Respuesta correcta: **Para indicar qué archivos no debe rastrear Git** — Exacto: evita rastrear node_modules, .env o archivos temporales.
- **3. ¿Qué comando muestra un historial resumido en una línea por commit?**
  - Respuesta correcta: **git log --oneline** — Correcto: git log --oneline es ideal para leer el historial rápido.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Primer Repositorio y Commits**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.

## 11. Práctica interactiva recomendada
- Pon en práctica estos comandos en **Ejercicio 03 — Simulador Terminal Git** (`GIT y GITHUB/Ejercicios/Fundamentos/03-simulador-terminal-git/index.html`).
- Prueba reglas de `.gitignore` y Conventional Commits en **Proyecto 34 — Inspector .gitignore y Conventional Commits** (`GIT y GITHUB/Proyectos/Fundamentos/01-inspector-de-gitignore-y-conventional-commits/index.html`).

## Tres fotografías del mismo archivo

El árbol de trabajo contiene lo que editas; el índice selecciona el próximo snapshot y `HEAD` identifica el commit base. La columna X de `git status --short` compara el índice con HEAD; Y compara el disco con el índice. `MM` indica que hay dos conjuntos de cambios diferentes; `??` indica un archivo aún sin rastrear.

### Operaciones y diagnóstico

`git add -- archivo` actualiza esa ruta. `git add -p` permite elegir fragmentos; `git add -A` también prepara eliminaciones. `git commit -a` prepara modificaciones y eliminaciones rastreadas, y deja intactos los archivos nuevos no preparados. `git show HEAD` muestra el último commit; `git diff --cached` anticipa el siguiente.

### Criterio profesional

Un commit atómico conserva un cambio lógico con su prueba. Si ves `D `, comprueba el disco y `git ls-files -- archivo` antes de asumir que el archivo físico se borró. Las reglas de ignore afectan a archivos sin rastrear. Conventional Commits ayuda a explicar el motivo del cambio cuando el equipo adopta esa convención.

### Laboratorio y comprobación

Crea dos archivos, prepara ambos y confirma el snapshot inicial en el repositorio de práctica. Edita uno, prepáralo y edítalo otra vez. Añade un tercero sin prepararlo. Predice ambas columnas de `status --short`; confirma únicamente lo preparado y comprueba lo que queda.

### Reto

¿Cómo sacas del próximo commit solo una ruta cuando ya existe HEAD?

### Solucionario del reto

Usa `git restore --staged -- ruta` y revisa `git diff -- ruta`. La edición sigue en disco.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/git-status)
- [Referencia complementaria](https://git-scm.com/docs/git-add)
