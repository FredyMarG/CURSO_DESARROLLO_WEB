# Matriz pedagógica Node.js — inventario inicial

Base e5f6d18255c1b742e377c7d5ed6962d5f75726c8. Esta matriz registra cobertura observada, no certificación de competencias. Los 17 módulos están registrados en courses.js; el árbol confirma un ejercicio y un laboratorio independientes previos, y el catálogo tres proyectos. No se confunde una práctica embebida en una presentación con un laboratorio independiente.

| Módulos | Cobertura independiente identificada | Pendiente de contraste |
|---|---|---|
| 01–03 Introducción, fundamentos, instalación | Ejercicio 01; laboratorio entorno y CLI | Profundidad y ejecución real |
| 04–08 REPL, JS moderno, módulos, npm, JSON | Proyecto informe de inventario | Ejercicios y laboratorios por competencia |
| 09 Asincronía | Ejercicio 02 con solución y pruebas | CI y navegador |
| 10–14 Archivos, Process, eventos, seguridad, HTTP | Proyecto API de catálogo | Prácticas independientes y cobertura |
| 15–17 Testing, autenticación, producción | Proyecto gestor de tareas | Ejercicios y laboratorios independientes, seguridad y despliegue |

No se amplía V1.0. Revisar guías, presentaciones y evaluaciones antes de añadir recursos para evitar duplicaciones.

## Revisión 2026-12-12 — catálogo y práctica avanzada

Base `3bfec4f22fc1ebc7f6d3eecff4f61940392fdae0`; implementación hasta `9b2f92a3ae099d33b544d2697a2b8a2ebf453234`. Verificados 17 archivos Markdown y correspondencia con el registro de módulos. Incorporados 17 apuntes y el laboratorio Entorno y CLI al catálogo; duración estimada, no medida. Añadido ejercicio 03 Pruebas de validación tras Testing, con solución y pruebas descargables, cuatro pistas y navegación antes de la evaluación avanzada. Los cuatro grupos de pruebas se ejecutaron con aserciones equivalentes en JavaScript aislado y se compiló el script de la práctica; falta ejecución nativa de node:test, navegador, CI y Pages del SHA final. Quedan por cubrir laboratorios independientes intermedios y avanzados, otros ejercicios por competencia, y migrar las restantes guías con instrucciones PowerShell. No se certifica Node.js.

## Laboratorio de lectura y validación JSON — 2026-12-12

Después de los módulos JSON, Asincronía, Archivos nativos y Process se incorpora el laboratorio intermedio 02, con Git Bash, ejecución local, cinco casos, evidencias, reto, cuatro pistas y solución. Los blobs publicados `4a7bc840bb0c41fce63abc4385c432073ce8fd4f` y `a506fa5778d8469b9b1e580d8e72ca35684e7d9c` coinciden con los archivos probados localmente mediante Node v22.16.0: 5/5 pruebas nativas y comprobación sintáctica correctas. Integración en índice, catálogo y navegación compartida hasta `939d1585`. No se certifica la interfaz ni el curso completo. Pendiente laboratorio avanzado y cobertura independiente restante.
