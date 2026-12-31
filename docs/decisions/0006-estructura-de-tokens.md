# 0006. Estructura y reglas de los tokens

- **Estado:** aceptada
- **Fecha:** 2026-12-31

## Contexto

La tienda y el admin comparten los colores, pero no los tamaños, espacios, radios ni textos. Copiar los colores en los dos temas obligaría a cambiarlos dos veces.

## Decisión

- Lo común vive en `semantic/shared.json` y cada tema define solo sus diferencias.
- Los componentes usan únicamente tokens de componente.
- `npm run tokens` falla si un token se salta un nivel o falta en un tema.
- Los valores se escriben como texto simple (`#5440E0`, `16px`), con la estructura `$value` y `$type` de DTCG.
- El acento es provisorio. Empezó como azul violáceo y en la versión 0.2.0 pasó a verde azulado.

## Consecuencias

Cambiar un color de marca se hace en un solo lugar. Cada componente nuevo necesita su propio archivo de tokens. La versión 2025.10 de DTCG describe colores y medidas como objetos: si una herramienta lo exige, habrá que convertirlos.
