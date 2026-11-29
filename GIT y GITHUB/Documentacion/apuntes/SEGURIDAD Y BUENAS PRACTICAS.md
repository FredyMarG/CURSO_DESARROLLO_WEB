# GUÍA DE ESTUDIO — Módulo 11: Seguridad, Secretos, .gitignore y Licencias

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Protege repositorios frente a filtraciones de credenciales, corrige archivos rastreados indebidamente y gestiona `.gitignore`, archivos binarios (LFS) y licencias de software.

> Practica la auditoría de reglas en `GIT y GITHUB/Proyectos/03. Inspector de .gitignore y Conventional Commits/index.html`.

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
