# Instrucciones para agentes de IA

Design system para e-commerce con dos temas: tienda (`store`) y admin (`admin`).
El código es la fuente de verdad; Storybook lo documenta y Figma lo refleja.

## Nunca

- Escribir colores, medidas, radios o tipografías a mano en un componente. Usá tokens.
- Usar un token primitivo directamente en un componente. Usá uno de componente.
- Inventar propiedades, variantes o tokens. Si falta algo, proponelo y esperá aprobación.
- Editar archivos generados: `dist/`, `src/styles/tokens.*` y `figma/sync-variables.js`.
- Crear un componente distinto para cada tema. El componente es uno; cambian los tokens.
- Hacer commits directos a `main` o aprobar tu propio pull request.

## Siempre

- Para armar una pantalla, seguí `CONTRIBUTING.md`. Para cambiar el sistema, `docs/como-actualizar.md`.
- Leé `docs/decisions/` antes de proponer un cambio de estructura.
- Definí el contrato del componente (propiedades, valores y estados) antes de programarlo.
- Cumplí WCAG 2.2 AA: contraste, foco visible y uso completo con teclado.
- Verificá los componentes en los dos temas, y cada pantalla en el suyo.
- Explicá los cambios en español y en lenguaje simple: quien revisa es diseñador.

## Componentes

- Antes de usar uno, leé su contrato: `src/components/<Nombre>/<Nombre>.contract.md`.
- No aceptan `className` ni `style`. La posición y los márgenes los define el contenedor.
- Cada componente incluye contrato, código, historias, guía (`.mdx`) y pruebas. Tomá `Button` como modelo.
- Si cambia una propiedad o un estado, actualizá primero el contrato.

## Tokens

- Un token de componente apunta a uno semántico, y uno semántico a un primitivo. Sin saltos ni valores directos.
- Lo común a los dos temas va en `tokens/semantic/shared.json`. Lo que cambia va en `store.json` y `admin.json`, con los mismos nombres en ambos.
- Al agregar un color de texto o de control, sumá su par a `tokens/contrast-pairs.json`.
- El tema se activa con `data-theme="store"` o `data-theme="admin"`. Sin atributo, se usa `store`.

## Figma

- Nunca cambies en Figma algo que no esté primero en el código.
- Las variables se actualizan con `figma/sync-variables.js`. No las edites a mano.
- Hay tres colecciones: `Primitives`, `Store` y `Admin`. Para diseñar se usan las semánticas; las primitivas y las de componente están ocultas en los selectores.
- `state` existe solo en Figma. En código, `disabled` y `loading` son propiedades.

## Nombres

- Código, propiedades y tokens en inglés. Documentación en español.

## Comandos

- `npm run storybook`: abre Storybook en http://localhost:6006
- `npm run tokens`: genera el CSS desde `tokens/` y valida los niveles
- `npm run check:contrast`: verifica el contraste de `tokens/contrast-pairs.json`
- `npm run check:hardcoded`: busca colores y medidas escritos a mano en los componentes
- `npm test`: prueba comportamiento y accesibilidad en los dos temas (necesita Google Chrome)
- `npm run typecheck`: revisa los tipos
- `npm run build`: genera la librería
- `npm run build-storybook`: genera Storybook como sitio estático
