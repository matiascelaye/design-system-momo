# Instrucciones para agentes de IA

Design system para e-commerce con dos temas: tienda (`store`) y admin (`admin`).
El código es la fuente de verdad; Storybook lo documenta y Figma lo refleja.

## Nunca

- Escribir colores, medidas, radios o tipografías a mano en un componente. Usá tokens.
- Usar un token primitivo directamente en un componente. Usá uno semántico o de componente.
- Inventar propiedades, variantes o tokens. Si falta algo, proponelo y esperá aprobación.
- Editar archivos generados, como `dist/` o el CSS de tokens.
- Crear un componente distinto para cada tema. El componente es uno; cambian los tokens.
- Hacer commits directos a `main` o aprobar tu propio pull request.

## Siempre

- Leé `docs/decisions/` antes de proponer un cambio de estructura.
- Definí el contrato del componente (propiedades, valores y estados) antes de programarlo.
- Cumplí WCAG 2.2 AA: contraste, foco visible y uso completo con teclado.
- Verificá el resultado en los dos temas.
- Explicá los cambios en español y en lenguaje simple: quien revisa es diseñador.

## Nombres

- Código, propiedades y tokens en inglés. Documentación en español.

## Comandos

- `npm run storybook`: abre Storybook en http://localhost:6006
- `npm run typecheck`: revisa los tipos
- `npm run build`: genera la librería
- `npm run build-storybook`: genera Storybook como sitio estático
