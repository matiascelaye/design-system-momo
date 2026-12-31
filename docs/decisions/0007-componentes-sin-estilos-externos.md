# 0007. Los componentes no aceptan estilos externos

- **Estado:** aceptada
- **Fecha:** 2026-12-31

## Contexto

Si un componente acepta `className` o `style`, cualquier persona o IA puede cambiarle el color o el tamaño en una pantalla, y el sistema pierde coherencia sin que se note.

## Decisión

Los componentes no aceptan `className` ni `style`. El aspecto cambia solo con sus propiedades y sus tokens. La posición y los márgenes los define el contenedor.

## Consecuencias

Un caso que el componente no contempla se resuelve en el design system, no en la pantalla. Es más lento para excepciones, pero las hace visibles.
