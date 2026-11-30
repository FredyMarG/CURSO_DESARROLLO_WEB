# GUÍA DE ESTUDIO — Módulo 11: Seguridad, Secretos, .gitignore y Licencias

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Protege repositorios frente a filtraciones de credenciales, corrige archivos rastreados indebidamente y gestiona `.gitignore`, archivos binarios (LFS) y licencias de software.

> Practica la auditoría de reglas en `GIT y GITHUB/Proyectos/Fundamentos/01-inspector-de-gitignore-y-conventional-commits/index.html`.

## Qué debes poder hacer

- **Nivel y dificultad** · Avanzado.
- **Prerrequisitos** · Índice, referencias remotas e historial publicado.
- **Objetivo y competencia** · Distinguir una regla de exclusión, un archivo rastreado y una credencial comprometida.
- **Evidencia de aprendizaje** · Con un `.env` ficticio, usa `git check-ignore -v --no-index -- .env` para ver la regla aplicable y `git ls-files -- .env` para comprobar por separado si está rastreado. Que exista una regla no implica que el archivo haya salido del historial.

## 1. Qué nunca debe entrar al historial de Git

| Recurso | Riesgo | Solución correcta |
| --- | --- | --- |
| Claves API, tokens, `.env` reales | Exposición permanente en el historial | `.gitignore` + variables de entorno + `.env.example` |
| `node_modules/`, `dist/`, temporales | Repositorio pesado y conflictos innecesarios | Ignorar carpetas generadas y conservar `package-lock.json` |
| Binarios grandes (>50–100 MB) | Clones lentos y rechazo de GitHub | Git LFS (`git lfs track`) o almacenamiento externo |

## 2. Caso práctico: archivo aparece `D` en `git diff --cached` o fue rastreado por error

Si un archivo ya fue confirmado antes, añadirlo a `.gitignore` **no** lo deja de rastrear.

```bash
# Ver qué archivo sigue rastreado aunque esté en .gitignore
git check-ignore -v .env
git ls-files .env

# Dejar de rastrearlo en Git SIN borrarlo del disco local
git rm --cached .env
git commit -m "chore: deja de rastrear .env local"
```

Si por error preparaste una eliminación (`D` en `git diff --cached --name-status`) pero el archivo existe en disco y quieres conservarlo en el repositorio:

```bash
# Cancela únicamente la eliminación preparada sin tocar otros archivos en staging
git restore --staged -- ruta/al/archivo.js
```

## 3. Qué hacer si ya subiste un secreto ficticio o real

1. **Rota o revoca la credencial de inmediato** en el proveedor (borrar el commit posterior NO borra el commit anterior del historial público).
2. Audita permisos del token (principio de mínimo privilegio).
3. En repositorios nuevos o autorizados, limpia el historial con herramientas dedicadas (`git filter-repo`) y fuerza actualización coordinada.

## 4. Licencias y archivos comunitarios

- **`LICENSE`:** define qué pueden hacer terceros con tu código (ej. MIT, Apache-2.0, GPL-3.0). Sin licencia explícita, por defecto todos los derechos quedan reservados.
- **`SECURITY.md`:** indica cómo reportar vulnerabilidades de forma privada sin abrir Issues públicos.

## 5. Diagrama de verificación previa al `push`

```mermaid
flowchart LR
    A[git status] --> B[git diff --cached]
    B --> C{¿Hay .env o tokens?}
    C -- Sí --> D[git restore --staged -- archivo]
    D --> E[Agregar a .gitignore]
    C -- No --> F[git commit y git push]
```

## 6. Autoevaluación rápida

- **1. Si subiste una API key real en un commit anterior y luego la borras en un nuevo commit, ¿ya es segura?**
  - No: sigue visible en el historial de Git. Debes revocar/rotar la clave inmediatamente.
- **2. ¿Qué comando quita un archivo del Staging Area sin borrar tus cambios en disco?**
  - `git restore --staged -- <archivo>` (o `git rm --cached` si ya estaba rastreado y pasa a `.gitignore`).
- **3. ¿Qué comando explica exactamente qué regla de `.gitignore` está ignorando un archivo?**
  - `git check-ignore -v <ruta>`.

## 7. Checklist de finalización

- [ ] Verifiqué que no existan secretos reales en mis repositorios de práctica.
- [ ] Probé `git check-ignore -v` y `git rm --cached` en un repositorio temporal.
- [ ] Añadí `.env.example` sin valores sensibles.

## Prevenir, verificar y responder

Separa las variables reales de `.env.example`. Comprueba `git check-ignore -v --no-index -- .env` y `git ls-files -- .env`. Rastrear y excluir son estados distintos. Protege llaves con permisos y frase de paso; utiliza tokens de alcance mínimo. Verifica firmas y su confianza, además de las protecciones de la rama.

### Operaciones y diagnóstico

Una credencial real publicada exige revocación, rotación y revisión del uso. Eliminar el archivo de la versión actual deja los commits previos. La limpieza de historial con una herramienta especializada, como git-filter-repo, necesita coordinación, respaldo y gestión de clones y referencias antiguas.

### Criterio profesional

Audita hooks, dependencias y acciones antes de ejecutarlos. Aplica revisiones y checks obligatorios, secret scanning cuando esté disponible y permisos mínimos de workflows, especialmente con contribuciones externas. Conserva respaldos recuperables y prueba cómo restaurarlos.

### Laboratorio y comprobación

En un repositorio de práctica escribe un marcador ficticio en `.env` y un ejemplo sin valor sensible. Verifica la exclusión antes de preparar. Si necesitas estudiar un incidente, confirma solo el marcador ficticio en otra rama del laboratorio, comprueba que el historial aún lo contiene tras retirar el archivo, y documenta revocación, investigación y coordinación.

### Reto

¿Cuándo basta ignorar el archivo?

### Solucionario del reto

Antes de que se rastree, y solo para prevenir que se añada por accidente. Un secreto real ya expuesto requiere respuesta aunque desaparezca del último snapshot.

## Controles de administración

### Hooks locales y verificaciones del equipo

Un hook se ejecuta al ocurrir un evento de Git. Un hook `pre-commit` puede impedir un commit si termina con un código de salida distinto de cero. Su efecto depende de la configuración local y de que el archivo sea ejecutable. Un check requerido del servidor ofrece una comprobación común al equipo.

En una copia temporal con Git Bash o Bash, escribe un hook de demostración llamado `pre-commit` dentro de una carpeta de práctica. Haz que imprima un mensaje y devuelva un estado distinto de cero. Usa `git config --local core.hooksPath hooks-practica` para indicar esa carpeta, en lugar de afectar otros repositorios. Revisa el script antes de hacerlo ejecutable con `chmod +x`. Verifica que `git status` todavía muestra el cambio preparado tras el rechazo. Corrige el hook para que termine con éxito y repite.

### Firmas y confianza

La firma vincula una revisión con una clave. Verificar la firma y confiar en su titular son comprobaciones distintas. Para un repositorio temporal con firma ya configurada, `git commit -S` solicita firmar el commit y `git verify-commit HEAD` pide verificarlo. Para esta práctica utiliza claves de prueba fuera de la carpeta del repositorio. Conserva en tus evidencias el resultado del verificador, nunca la clave privada.

### Git LFS y objetos grandes

LFS almacena un puntero en el historial de Git y asocia el contenido con el servicio LFS. En una copia con la extensión instalada, `git lfs install --local` limita la configuración al repositorio. `git lfs track "*.bin"` escribe el patrón en `.gitattributes`. Añade un archivo pequeño de prueba y comprueba con `git show :datos.bin` que se preparó un puntero. Preparar un patrón de LFS no reescribe las revisiones que ya contenían datos binarios. La publicación real requiere un remoto compatible y conexión.

### Publicación bajo reglas de equipo

En el simulador de entrega, comprueba que una revisión publicada necesita su propia aprobación y sus propios checks. En un repositorio de GitHub de práctica, contrasta opcionalmente las reglas que puedes configurar con los permisos disponibles. Registra qué evidencia bloquea una integración, cómo conservar los cambios y quién puede autorizar una excepción.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/gitignore)
- [Referencia complementaria](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning)
- [Hooks de Git](https://git-scm.com/docs/githooks)
- [Configuración de firma de Git](https://git-scm.com/docs/git-config)
- [Git LFS](https://git-lfs.com/)
