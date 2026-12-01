# 12. GitHub Actions y CI/CD — Git y GitHub

> **Nivel:** Avanzado (Módulo 12 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01–11** (Pull Requests, ramas protegidas, seguridad y comandos de validación). Para la práctica local necesitas una copia del curso y Node.js 22 o superior para ejecutar el verificador preparado. Basta con comprobar `node --version` y lanzar el comando indicado. El YAML describe qué comandos se ejecutan en un servidor limpio.

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Explicar la diferencia entre **Integración Continua (CI)**, **Entrega Continua** y **Despliegue Continuo (CD)**.
2. Leer y estructurar un workflow YAML en `.github/workflows/` (`on`, `permissions`, `jobs`, `steps`, `uses`, `run`, `needs`, `if`, `strategy.matrix`).
3. Aplicar el **principio de mínimo privilegio** (`permissions: contents: read`), evitar riesgos de `pull_request_target` con código externo no confiable y distinguir `variables` de `secrets`.
4. Diagnosticar un fallo en CI identificando el **primer paso fallido**, su código de salida y reproduciendo el comando localmente antes de editar el workflow.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Qué es CI/CD, anatomía de `.github/workflows/ci.yml` (`on`, `permissions`, `jobs`, `steps`, `uses` vs `run`), mínimo privilegio (`contents: read`), diagnóstico del primer paso fallido por código de salida y reproducción local |
| **Introducción conceptual** | `needs`, `if`, `strategy.matrix`, `secrets.*` vs `vars.*`, artefactos vs caché, riesgo de `pull_request_target`, publicación estática en GitHub Pages |
| **Ampliación opcional** | Fijar acciones de terceros a un SHA completo revisado y diseñar matrices multi-SO |
| **Contenido de módulos posteriores** | Modelo interno de objetos de Git (Módulo 13) |

---

## 2. Anatomía de un Workflow (`.github/workflows/ci.yml`)

Un *workflow* es una definición YAML que GitHub activa ante eventos configurados, como `push` o `pull_request`. Cada trabajo (*job*) se asigna a un *runner*, el entorno que ejecuta sus pasos. Con el runner estándar de Ubuntu del ejemplo, GitHub proporciona una instancia nueva con herramientas preinstaladas. Un runner administrado por tu equipo puede conservar archivos o configuración entre ejecuciones. Al diagnosticar un fallo, contrasta la imagen, la versión de herramientas y el entorno con los del log del trabajo. [Runners de GitHub](https://docs.github.com/en/actions/concepts/runners/github-hosted-runners) · [Runners autohospedados](https://docs.github.com/en/actions/concepts/runners/self-hosted-runners)

```yaml
name: Validacion Continua

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

# Mínimo privilegio global: el token solo puede leer el repositorio
permissions:
  contents: read

jobs:
  verificar:
    runs-on: ubuntu-latest
    steps:
      - name: Descargar repositorio
        uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '22'

      - name: Ejecutar validadores locales del curso
        run: |
          node scripts/check-links.cjs
          node scripts/validate-catalog.cjs
```

| Clave YAML | Función |
|---|---|
| `on` | Eventos que disparan el workflow (`push`, `pull_request`, `workflow_dispatch`) |
| `permissions` | Limita qué puede hacer `GITHUB_TOKEN`; declara `contents: read` por defecto |
| `jobs` | Trabajos independientes (corren en paralelo salvo que uses `needs:`) |
| `steps` | Pasos secuenciales dentro de un job: `uses:` (acción) o `run:` (comando de shell) |
| `secrets.*` | Credenciales cifradas; nunca deben imprimirse en logs |

---

## 3. Seguridad y diagnóstico real de fallos

### Reglas de seguridad esenciales
- **Mínimo privilegio:** declara `permissions: contents: read` arriba del workflow y otorga `pages: write` / `id-token: write` **únicamente** en el job que publique.
- **Cuidado con `pull_request_target`:** se ejecuta con permisos y secretos del repositorio base; **nunca** hagas `checkout` y ejecutes código arbitrario de un PR externo en ese contexto privilegiado.
- **Fijar versiones:** usa versiones mayores estables o el **SHA completo del commit** en acciones de terceros revisadas.

### Cómo diagnosticar un check rojo
1. Abre el **primer paso que falló** (los pasos posteriores suelen cancelarse o fallar en cascada).
2. Distingue si el fallo fue de **instalación/entorno**, de **permisos** o del **código de salida** (`exit code != 0`) de tu validador.
3. **Reproduce el mismo comando localmente** antes de tocar el `.yml`.

---

## 4. Diagrama del pipeline CI/CD

```mermaid
flowchart LR
    A["Push o Pull Request"] --> B["Runner limpio + actions/checkout"]
    B --> C["Ejecutar validaciones y pruebas (run)"]
    C --> D{"¿Código de salida 0?"}
    D -- "No (!= 0)" --> E["Bloquear Merge · Leer primer log fallido y reproducir en local"]
    D -- "Sí (0)" --> F["Check verde · Aprobar PR o publicar artefacto"]
```

---

## 5. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Aumentar permisos a `write-all` para "quitar un error":** abre brechas de seguridad; identifica primero qué actor y recurso fallaron.
2. **Cambiar el workflow a ciegas haciendo commits de prueba:** reproduce el comando en tu terminal local para iterar en segundos.
3. **Confundir caché con artefacto:** la caché acelera dependencias entre ejecuciones (puede expirar); un artefacto guarda resultados entregables de esa ejecución.

### Buenas prácticas
- Mantén el workflow en local-reproducible: todo comando en `run:` debería poder ejecutarse fácilmente en tu terminal.
- Separa el job de verificación (`contents: read`) del job de despliegue (Pages/release) usando `needs: verificar`.

---

## 6. Laboratorio real seguro paso a paso (*offline*)

Puedes practicar el principio de diagnóstico de CI **sin internet** ejecutando los mismos validadores reales del curso y observando su código de salida (`$LASTEXITCODE` en PowerShell / `$?` en Bash).

### Opción A — Windows PowerShell 5.1
```powershell
# Ejecuta el verificador de enlaces del curso en tu copia local
node scripts/check-links.cjs
Write-Host "Código de salida check-links: $LASTEXITCODE"

# Ejecuta el validador de sintaxis frontend
node scripts/check-frontend-syntax.cjs
Write-Host "Código de salida check-frontend-syntax: $LASTEXITCODE"
```

### Opción B — Git Bash / Linux / macOS
```bash
node scripts/check-links.cjs
echo "Código de salida check-links: $?"

node scripts/check-frontend-syntax.cjs
echo "Código de salida check-frontend-syntax: $?"
```

---

Antes de ejecutar los comandos, abre la raíz de la copia del curso y comprueba `node --version`. Para practicar un fallo, ve a [Automatización en el Centro de Laboratorios](../../Laboratorios/index.html#automatizacion). El verificador devuelve 1 para un enlace roto y 0 cuando se corrige. Conserva ambas salidas como evidencia.

## 6B. Práctica guiada en GitHub real: inspeccionar ejecuciones en la pestaña Actions (requiere internet)

1. En un repositorio propio en GitHub con un archivo `.github/workflows/ci.yml`, abre un Pull Request o realiza un `push`.
2. Entra a la pestaña **Actions** del repositorio en `github.com` y selecciona la ejecución más reciente del workflow.
3. Abre el job fallido o exitoso, localiza el **primer paso** que devolvió error y compara el log remoto con la salida de ejecutar ese mismo comando en tu terminal local.

---

## 7. Ejercicios, retos y autoevaluación

1. **Diagnóstico:** Un workflow falla en un job con código de salida `1` tras un PR externo. El paso de `checkout` pasó y falló el paso de `check-links.cjs` por una ruta rota. ¿Debes dar permisos de escritura al `GITHUB_TOKEN`?
2. **Reto práctico:** Inspecciona el workflow real del repositorio en `.github/workflows/` para observar cómo separa permisos, jobs y validaciones.
3. **Autoevaluación:**
   - ¿Qué diferencia hay entre `uses:` y `run:` dentro de un `step`?
   - ¿Por qué `pull_request_target` es peligroso si hace checkout y ejecuta código de un fork externo?

---

## 8. Solucionario separado

- **Diagnóstico 1:** **No.** El error es una ruta rota detectada por `check-links.cjs` (código `1`), no falta de permisos. Se reproduce localmente, se corrige la ruta y se mantiene el mínimo privilegio (`contents: read`).
- **Reto 2:** El job `frontend` de `checks.yml` declara permiso de lectura para el contenido y valida en Linux y Windows. El ejemplo de la sección 2 muestra un permiso global, que también se puede declarar por trabajo.
- **Autoevaluación 3:** `uses:` invoca una acción reutilizable; `run:` ejecuta comandos directos de shell. `pull_request_target` corre en el contexto privilegiado del repositorio base con acceso a secretos; ejecutar código no confiable de un fork allí puede exponer esos secretos.

---

## 9. Resumen, hoja de referencia y referencias oficiales

| Elemento | Propósito |
|---|---|
| `permissions: contents: read` | Principio de mínimo privilegio para CI |
| `needs: [job]` | Encadena jobs dependientes (p. ej. `deploy` tras `test`) |
| `strategy.matrix` | Ejecuta un job sobre múltiples versiones o sistemas |
| `exit code != 0` | Indica a GitHub Actions que el paso falló |

- [Documentación oficial de GitHub Actions — Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
- [Documentación oficial de GitHub Actions — Security hardening](https://docs.github.com/en/actions/reference/security/secure-use)
- Práctica interactiva asociada: [Módulo 12 — GitHub Actions y CI/CD](../../Avanzado/12-github-actions-y-ci/index.html)

## Ampliación de dominio: Anatomía y fallos de CI

Un workflow YAML declara eventos on, jobs, ejecutores runs-on y steps; matrix permite combinaciones de entornos. Cada check corresponde a una revisión concreta. Un comando con salida distinta de cero puede marcar un step como fallido, según su configuración.

```bash
git diff HEAD~1 HEAD -- .github/workflows
```

**Reto autónomo:** En una copia temporal que incluya un validador preparado, rompe un enlace local y ejecuta la comprobación. Anota la salida, corrige el destino y repite. Identifica qué step y qué SHA corresponderían a cada resultado.

Utiliza un entorno temporal, nunca el repositorio del curso. Los comandos Git se ejecutan uno por uno en PowerShell o Git Bash; detente ante errores inesperados.

### Pistas progresivas

1. **Conceptual.** Una salida de ejecución solo acredita su archivo y SHA de comprobación.
2. **Herramienta.** Usa `git diff HEAD~1 HEAD -- .github/workflows` y `git rev-parse HEAD`.
3. **Procedimiento.** Anota si llegó a crearse un job y registra el primer paso fallido. Cambia una sola causa y compara las revisiones.

### Solución razonada y criterio de aprobación

El fallo debe reproducirse y desaparecer al corregir el enlace. En PowerShell consulta $LASTEXITCODE inmediatamente después del comando; en Bash usa echo $?. Un check antiguo no acredita un commit nuevo. No necesitas desarrollar el validador: solo usarlo e interpretar resultados.

Entrega evidencias y explica cada decisión. [Referencia oficial](https://git-scm.com/docs/git-diff).

## Ampliación de dominio: Permisos y diagnóstico

GITHUB_TOKEN es una credencial temporal de ejecución. permissions limita su alcance; contents: read suele bastar para leer el repositorio. Un fallo de permiso no se corrige concediendo permisos globales sin analizar la operación. Los logs pueden contener información sensible.

```bash
git show HEAD:.github/workflows/checks.yml
```

**Reto autónomo:** Examina un workflow existente con checkout, instalación y comprobación. Compara tres mensajes de práctica: «no existe detalle.html», «orden de validación no encontrada» y «403 al intentar escribir». Reproduce los dos primeros localmente. Usa la traza ficticia para justificar el permiso mínimo del tercero. Clasifica causas y propone la corrección mínima sin cambiar el repositorio real.

Utiliza un entorno temporal, nunca el repositorio del curso. Los comandos Git se ejecutan uno por uno en PowerShell o Git Bash; detente ante errores inesperados.

### Pistas progresivas

1. **Conceptual.** Una ruta incorrecta, una orden ausente y un permiso insuficiente dejan síntomas distintos.
2. **Herramienta.** Lee `git show HEAD:.github/workflows/checks.yml` y el log de cada mensaje ficticio.
3. **Procedimiento.** Asigna una comprobación mínima a cada síntoma. En el caso de permisos identifica la capacidad solicitada.

### Solución razonada y criterio de aprobación

Ruta incorrecta: verifica el directorio de trabajo y el nombre. Herramienta ausente: verifica versión y preparación del entorno. Permiso insuficiente: identifica la API y el alcance exacto requerido. Consulta el primer step fallido y el SHA. No imprimas tokens ni ejecutes workflows ajenos sin autorización.

Entrega evidencias y explica cada decisión. [Referencia oficial](https://git-scm.com/docs/git-show).
