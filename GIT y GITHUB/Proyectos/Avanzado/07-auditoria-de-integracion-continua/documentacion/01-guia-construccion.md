# 07. Auditoría de integración continua

**Nivel:** Avanzado. **Objetivo:** Diagnosticar una validación fallida y asociar cada evidencia al commit comprobado.

## Preparación

En una copia temporal del curso, verifica Git y Node.js 22. Usa el validador preparado, sin programarlo. No modifiques el original.

Ejecuta cada comando individualmente en PowerShell o Git Bash. Usa carpetas desechables y datos ficticios. [Preparación segura](../../../../Laboratorios/index.html#preparacion).

## Modalidad guiada

1. Ejecuta node scripts/check-links.cjs desde la raíz de la copia. Registra la salida y git rev-parse HEAD. Si la línea base falla, diagnostica antes de continuar.

2. Crea una rama auditoria/enlaces. Edita un enlace HTML interno para que apunte a un destino inexistente, revisa git diff, prepara exclusivamente esa ruta y confirma.

3. Ejecuta de nuevo el validador. Registra la ruta afectada y código de salida: PowerShell usa $LASTEXITCODE y Bash echo $? inmediatamente después.

4. Restaura el destino válido, confirma la corrección, repite el validador y registra el nuevo SHA.

5. Lee .github/workflows/checks.yml y localiza eventos, jobs, runners, pasos y permisos. Distingue ejecución local de GitHub Actions alojado.

## Modalidad semiguiada

Repite con otro enlace. Descarta tres hipótesis: destino incorrecto, directorio de trabajo incorrecto y herramienta ausente.

## Modalidad autónoma

Recibe una copia defectuosa con un check anterior aprobado. Reproduce, diagnostica y corrige sin receta; entrega un informe por SHA. La práctica en GitHub real es opcional y requiere un repositorio autorizado.

## Solución razonada

El validador debe fallar ante el enlace inexistente y pasar tras restaurarlo si la línea base era válida. Un check antiguo no acredita un SHA nuevo. Una ruta incorrecta requiere corregir el destino; una herramienta ausente requiere preparar el entorno; un permiso insuficiente requiere identificar el alcance mínimo, no conceder permisos globales.

## Rúbrica manual

- **Línea base:** SHA y código de salida inicial.
- **Fallo reproducible:** SHA defectuoso, ruta y código no cero.
- **Corrección:** SHA correctivo, diff revisado y código cero.
- **Diagnóstico:** Explica eventos, pasos, permisos y diferencias entre CI local y alojada.

[Consultar rúbrica](../rubrica.json). Entrega salidas y justifica cada decisión. No incluyas credenciales.
