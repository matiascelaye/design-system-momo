# Design System Momo

Design System para e-commerce que cubre dos superficies sobre una base común:

- **Tienda**: la parte visible para quienes compran.
- **Admin**: la gestión interna de la tienda.

## Principios

- **El código es la fuente de verdad.** Los tokens y componentes se definen en este repositorio, Storybook los documenta y Figma los refleja.
- **Tokens en tres niveles:** primitivos, semánticos y de componente.
- **Accesibilidad desde el inicio.**

## Estado

Base del proyecto, tokens y primer componente (Button) listos, en código, Storybook y Figma.

## Storybook publicado

https://matiascelaye.github.io/design-system-momo/

Se actualiza con cada merge a `main`, si pasan todos los controles.

## Ver en local

Requiere Node 22.12 o superior.

```bash
npm install
npm run storybook
```

Storybook se abre en http://localhost:6006.

## Probar

```bash
npm test
```

Abre cada historia de Storybook en Chrome, en los dos temas, y revisa comportamiento y accesibilidad. Necesita Google Chrome instalado.

## Controles automáticos

GitHub revisa cada pull request:

- Los tokens respetan los niveles y los archivos generados están al día.
- Los colores cumplen el contraste WCAG AA.
- Los componentes no tienen colores ni medidas escritos a mano.
- Pasan los tipos, las pruebas y los builds.

## Cambiar un token

1. Editá el valor en `tokens/`. Los tamaños se escriben en px, como en Figma.
2. Corré `npm run tokens`. Si algo no respeta las reglas, el comando lo indica.
3. Corré `npm run check:contrast` si cambiaste un color.
4. Revisá el resultado en Storybook, en los dos temas.

`src/styles/tokens.css`, `src/styles/tokens.json` y `figma/sync-variables.js` se generan solos: no se editan.

## Llevar los cambios a Figma

`npm run tokens` también genera `figma/sync-variables.js`. Ese script se corre en el archivo de Figma, por ejemplo con un agente conectado al MCP de Figma, y:

- crea las variables que faltan y actualiza las que cambiaron;
- informa las que están en Figma y no en el código, sin borrarlas.

El Button de Figma está vinculado a las variables, así que toma los valores nuevos solo. `figma/build-button.js` lo crea desde cero.

## Tipografía

El sistema usa Inter, pero no incluye la fuente: cada producto tiene que cargarla. Si falta, se usa la del sistema operativo.

## Cómo está organizado

- `tokens/`: valores del sistema, en JSON
  - `primitives.json`: paleta, medidas y tipografía
  - `semantic/shared.json`: usos comunes a los dos temas, como los colores
  - `semantic/store.json` y `semantic/admin.json`: lo que cambia en cada tema
  - `component/`: tokens de cada componente
- `figma/`: scripts que llevan los tokens y el Button a Figma
- `src/`: componentes, estilos y páginas de documentación
- `.storybook/`: configuración de Storybook
- `docs/decisions/`: decisiones importantes y sus motivos
- `AGENTS.md`: reglas para agentes de IA

## Referencias

- [Crear un design system con IA](https://cmdbase.es/guias/crear-design-system-con-ia)
- [Documentación de Storybook](https://storybook.js.org/docs)
