# Guía de Construcción — Design System Studio (HTML y CSS)

## 1. Objetivo
Construir un sistema de diseño reutilizable con tokens CSS (`:root`), estados accesibles (`:focus-visible`, `:disabled`, `:user-invalid`) y contraste AA sin JavaScript.

## 2. Etapas incrementales
1. **Tokens globales (`style.css`):** define `--ds-primary`, `--ds-accent`, `--ds-success`, `--ds-danger`, radios y superficies en `:root`.
2. **Botones y estados:** aplica `:focus-visible` con `outline: 2px solid` y `:disabled` con `cursor: not-allowed`.
3. **Formularios nativos:** enlaza `<label for="...">` con cada `<input>` y usa `type="email"`, `pattern` y `:user-invalid`.
4. **Tabla adaptable:** envuelve `<table>` en `.ds-table-wrap { overflow-x: auto; }` para evitar desbordamiento horizontal en `320px`.

## 3. Verificación
- Navega todos los botones e inputs con `Tab` comprobando que el foco siempre es visible.
- Redimensiona a `320px` y `1440px` verificando `0` scroll horizontal en `body`.
