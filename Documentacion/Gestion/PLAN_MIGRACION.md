# Plan de consolidación definitivo — ejecución controlada

Rama: consolidacion-plantilla-v1. Base: 4c290e5c659ee9ce03fdccc65be0dfbd4e37cb6f. CI #851 y Pages #617 aprobadas en la base. Mantener main estable durante la migración. Sin reestructurar contenido ni elevar V1.0.

| Fase | Entrega verificable | Estado |
| --- | --- | --- |
| 1 | SHA, rama de trabajo, referencia HTML/Git, CI y alcance | Base y rama verificadas; capturas de referencia pendientes |
| 2 | Inventario de 1124 archivos, mapa por archivo y clasificación | Árbol completo registrado; informe automático pendiente de ejecutar |
| 3 | Contrato de vistas y matriz de componentes | Borrador operativo publicado; contrastar con todas las vistas |
| 4 | Tokens, estilos y geometría comunes | Pendiente |
| 5 | Componentes reutilizables | Pendiente |
| 6 | Adaptadores herramientas/frontend/backend | Pendiente |
| 7 | Migrar todas las vistas por familia | Pendiente |
| 8 | Eliminar dependencias redundantes demostradas | Pendiente |
| 9 | Auditoría integral y CI | Pendiente |
| 10 | Protección automática de contrato y nuevos cursos | Pendiente |

Orden inmediato: revisar resultados del inventario; fijar clasificación de rutas (incluidas históricas); establecer pruebas de contrato con baseline; migrar primero una familia completa, validar cinco cursos, después la siguiente. Priorizar desbordamientos, campos, pistas y main pendientes. CSS/JS de demos se preservan aislados. No mover carpetas físicas ni borrar contenido hasta verificar rutas y claves de progreso. Los cambios deben ser commits verificables, sin fuerza ni sobrescritura de trabajo ajeno. No reabrir cierre pedagógico de Git salvo regresión demostrada; suspender cierre pedagógico individual durante consolidación. Incorporar a main solo tras comprobar CI y auditoría del lote.

El inventario y el contrato no constituyen cierre de la infraestructura.
