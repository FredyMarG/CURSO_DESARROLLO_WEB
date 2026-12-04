# Plan de consolidación definitivo — ejecución controlada

Rama activa: main (autorización del propietario 2026-12-04; consolidacion-plantilla-v1 integrada en 78aa00d, PR #2). Base histórica: 4c290e5c659ee9ce03fdccc65be0dfbd4e37cb6f. CI #851 y Pages #617 aprobadas en la base. La integración ya fue autorizada antes de la validación final; continuar exclusivamente en main, sin declarar pull seguro hasta CI y despliegue aprobados. Sin reestructurar contenido ni elevar V1.0.

| Fase | Entrega verificable | Estado |
| --- | --- | --- |
| 1 | SHA, rama de trabajo, referencia HTML/Git, CI y alcance | Base y rama verificadas; capturas de referencia pendientes |
| 2 | Inventario de 1124 archivos, mapa por archivo y clasificación | Inventario #884: 1132 archivos, 5537 referencias; 94 por clasificar |
| 3 | Contrato de vistas y matriz de componentes | 341 rutas registradas sin deuda ni regresiones estáticas (#884); contraste visual pendiente |
| 4 | Tokens, estilos y geometría comunes | Contrato estático aprobado; evidencia visual pendiente |
| 5 | Componentes reutilizables | Contrato estático aprobado; pruebas funcionales finales pendientes |
| 6 | Adaptadores herramientas/frontend/backend | Familias declaradas en registro; validación funcional pendiente |
| 7 | Migrar todas las vistas por familia | 341 rutas sin deuda estática y cuatro complementarias HTTP migradas; CI visual pendiente |
| 8 | Eliminar dependencias redundantes demostradas | 17 presentaciones históricas Node convertidas en alias; 13 archivos de práctica redundantes retirados tras preauditoría #888; CI final pendiente |
| 9 | Auditoría integral y CI | CI #886 aprobada; nueva compatibilidad y retirada pendientes de validación |
| 10 | Protección automática de contrato y nuevos cursos | Pendiente |

Orden inmediato: revisar resultados del inventario; fijar clasificación de rutas (incluidas históricas); establecer pruebas de contrato con baseline; migrar primero una familia completa, validar cinco cursos, después la siguiente. Priorizar desbordamientos, campos, pistas y main pendientes. CSS/JS de demos se preservan aislados. No mover carpetas físicas ni borrar contenido hasta verificar rutas y claves de progreso. Los cambios deben ser commits verificables, sin fuerza ni sobrescritura de trabajo ajeno. No reabrir cierre pedagógico de Git salvo regresión demostrada; suspender cierre pedagógico individual durante consolidación. La incorporación a main ya se realizó por autorización explícita; la aprobación final exige CI y auditoría del lote.

El inventario y el contrato no constituyen cierre de la infraestructura.
