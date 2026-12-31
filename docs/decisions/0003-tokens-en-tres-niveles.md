# 0003. Tokens en tres niveles

- **Estado:** aceptada
- **Fecha:** 2026-12-31

## Contexto

Usar valores directos en los componentes hace difícil cambiar la identidad y fomenta inconsistencias.

## Decisión

Los tokens son primitivos (valores), semánticos (intención) y de componente (uso concreto). Cada nivel apunta al anterior.

## Consecuencias

La identidad provisoria, neutros con un acento, se puede reemplazar sin tocar los componentes.
