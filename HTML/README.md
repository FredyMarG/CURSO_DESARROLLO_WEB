# Curso Completo de HTML5

Curso autodidacta, progresivo y 100 % compatible con estudio sin conexión (`RESOURCES COURSE/`), organizado en **3 niveles**, **15 módulos**, **15 guías Markdown**, **15 ejercicios**, **15 laboratorios**, **4 proyectos** y **3 evaluaciones integrales**.

## Estructura del curso

```text
HTML/
  index.html          Índice principal del curso y diagnóstico de inicio
  README.md           Mapa de organización y requisitos offline/online
  Fundamentos/        Módulos 01 a 05
  Intermedio/         Módulos 06 a 10
  Avanzado/           Módulos 11 a 15
  Documentacion/      Visor compartido, 15 guías .md y docs-data.js offline
  Ejercicios/         15 ejercicios progresivos (Básica, Intermedia, Avanzada)
  Laboratorios/       15 laboratorios guiados en VS Code y navegador
  Proyectos/          3 proyectos por nivel + 1 Proyecto Integrador Final
  Evaluaciones/       3 evaluaciones integrales (Fundamentos, Intermedio, Avanzado)
  Recursos/           Activos locales de ejemplo y controlador interactivo de prácticas
```

## Funcionamiento sin conexión vs conexión a Internet

- **100 % Offline (sin Internet):** todas las presentaciones (`slides.js`), apuntes Markdown (`docs-data.js`), ejercicios, laboratorios locales, proyectos, evaluaciones, tipografía `Outfit`, iconos SVG y hojas de estilo (`academy.css`).
- **Requiere servidor HTTP local (sin Internet, vía Live Server en VS Code):** pruebas de envío de formularios, inspección de encabezados HTTP en DevTools y rutas relativas entre múltiples páginas cuando se prueban comportamientos de red local.
- **Requiere conexión a Internet (identificado explícitamente en cada actividad):** publicación real en **GitHub Pages** (`Módulo 15` / `Lab 15`), consulta del validador externo W3C Nu Html Checker (con alternativa offline explicada) y enlaces a referencias oficiales externas (`MDN`, `WHATWG`, `W3C`).

El vídeo local `Recursos/Media/flores.mp4` procede de la colección CC0 de MDN. La pista `flores-es.vtt` demuestra cómo adjuntar texto sincronizado. Usa HTTP local para probar esa pista. [Vídeo de origen](https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4)
