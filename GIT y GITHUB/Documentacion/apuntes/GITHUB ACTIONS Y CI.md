# GUÍA DE ESTUDIO — Módulo 12: GitHub Actions y CI/CD

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Automatiza validaciones HTML, pruebas en JavaScript y despliegues estáticos con workflows YAML seguros y permisos mínimos en GitHub Actions.

## Qué debes poder hacer

- **Nivel y dificultad** · Avanzado.
- **Prerrequisitos** · Pull requests, comandos de validación y estructura básica de YAML.
- **Objetivo y competencia** · Leer el resultado de un workflow y localizar el primer paso que falla.
- **Evidencia de aprendizaje** · Ejecuta el comando de validación en un repositorio de práctica y compara su código de salida con el resultado del paso en CI. Si falla, reproduce primero ese comando y su contexto antes de cambiar el workflow.

## 1. Anatomía de un Workflow (`.github/workflows/ci.yml`)

Un *workflow* es un archivo YAML que GitHub ejecuta automáticamente ante eventos (`push`, `pull_request`, `workflow_dispatch`):

```yaml
name: Validacion Continua

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

# Principio de mínimo privilegio: solo lectura del código
permissions:
  contents: read

jobs:
  verificar:
    runs-on: ubuntu-latest
    steps:
      - name: Descargar repositorio
        uses: actions/checkout@v4

      - name: Configurar Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Validar sintaxis JS y enlaces del curso
        run: |
          python scripts/check-links.py
          node --check "RESOURCES COURSE/academy/academy-panel.js"
```

## 2. Conceptos clave

| Concepto | Significado |
| --- | --- |
| `on` | Eventos que disparan el workflow (`push`, `pull_request`). |
| `permissions` | Permisos del `GITHUB_TOKEN`; restringir siempre a lo mínimo necesario. |
| `jobs` | Trabajos independientes que corren en paralelo por defecto. |
| `steps` | Pasos secuenciales dentro de un job (`uses:` acciones o `run:` comandos). |
| `secrets.*` | Variables cifradas del repositorio; nunca imprimirlas en logs. |

## 3. Seguridad en GitHub Actions

- **No uses `pull_request_target` con checkout de código de forks no confiables**, porque expondría secretos del repositorio base.
- Fija versiones de acciones oficiales (`@v4` o SHA completo en entornos críticos).
- Usa `permissions: contents: read` arriba del todo y eleva permisos solo en el job que publique (por ejemplo, GitHub Pages).

## 4. Despliegue estático opcional en GitHub Pages

Para cursos o portafolios HTML/CSS/JS estáticos:
1. Job `build`: valida enlaces y sintaxis.
2. Job `deploy`: usa `actions/upload-pages-artifact` y `actions/deploy-pages` con `pages: write` e `id-token: write`.

## 5. Diagrama de pipeline CI/CD

```mermaid
flowchart LR
    A[Push / Pull Request] --> B[Checkout + Setup]
    B --> C[Validar sintaxis y enlaces]
    C --> D{¿Todo pasa?}
    D -- No --> E[Bloquear Merge y revisar Logs]
    D -- Sí --> F[Aprobar PR / Desplegar Pages]
```

## 6. Autoevaluación rápida

- **1. ¿Dónde deben guardarse los archivos de configuración de GitHub Actions?**
  - En la carpeta `.github/workflows/` con extensión `.yml` o `.yaml`.
- **2. ¿Por qué conviene declarar `permissions: contents: read` en el workflow?**
  - Para aplicar el principio de mínimo privilegio y limitar el alcance del token temporal.
- **3. ¿Cuál es la diferencia entre `uses:` y `run:` dentro de un step?**
  - `uses:` invoca una acción reutilizable del ecosistema; `run:` ejecuta comandos de shell directamente.

## 7. Checklist de finalización

- [ ] Comprendí la estructura `on`, `permissions`, `jobs` y `steps`.
- [ ] Identifiqué cómo leer logs ante un fallo deliberado de sintaxis.
- [ ] Verifiqué que el workflow usa permisos mínimos.

## Leer el pipeline de este curso

CI verifica cambios con frecuencia. Entrega continua mantiene un artefacto desplegable con posible aprobación manual. Despliegue continuo automatiza el paso a producción tras las verificaciones. El workflow real `checks.yml` combina suites de Tareas y frontend en jobs distintos.

### Operaciones y diagnóstico

Un runner ejecuta jobs. `uses` selecciona una acción; `run` ejecuta órdenes. `needs` une dependencias; `if` condiciona pasos; `strategy.matrix` multiplica variantes. Variables son configuración; secrets son credenciales protegidas; expressions combinan contextos. Un artefacto conserva resultados; una caché acelera pasos sin sustituir una salida verificable.

### Criterio profesional

Usa `permissions: contents: read` cuando sea suficiente, limita GITHUB_TOKEN y fija acciones de terceros a un SHA completo previamente revisado. Con `pull_request_target` evita comprobar y ejecutar código no confiable del PR en contexto privilegiado. Pages corresponde a otro flujo de publicación. Consulta el primer log fallido y diferencia instalación, permisos y salida del comando.

### Laboratorio y comprobación

En una copia de práctica ejecuta `python -B scripts/check-links.py` y `python -B scripts/check-frontend-syntax.py`. Añade una referencia inexistente en esa copia, registra el fallo del primer comando y corrígelo. Para CSS, valida el fragmento y revisa el resultado en navegador; el verificador de enlaces no actúa como linter CSS. Opcionalmente replica el job bajo `pull_request` en un repositorio de práctica de GitHub.

### Reto

¿Se diagnostica un fallo de permisos aumentando privilegios de inmediato?

### Solucionario del reto

Identifica el paso, su actor y el recurso. Ajusta solo el permiso necesario para una operación prevista.

### Referencias oficiales

- [Referencia principal](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
- [Referencia complementaria](https://docs.github.com/en/actions/reference/security/secure-use)
