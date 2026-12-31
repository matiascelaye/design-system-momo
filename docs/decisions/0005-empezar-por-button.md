# 0005. Empezar por un solo componente

- **Estado:** aceptada
- **Fecha:** 2026-12-31

## Contexto

El objetivo inicial es validar el método de creación y actualización, no tener muchos componentes.

## Decisión

Button recorre el circuito completo, incluida una actualización, antes de sumar otros componentes.

## Consecuencias

Los problemas del método aparecen temprano y se corrigen una sola vez.
