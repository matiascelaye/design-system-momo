# Cómo actualizar el design system

Todo cambio sigue el mismo camino: **código → Storybook → GitHub → Figma**.

## Antes de empezar

Creá una rama desde `main`. Nada se cambia directo en `main` ni en Figma.

## Cambiar un valor

Por ejemplo, el color de marca.

1. Editá `tokens/primitives.json`. Si el cambio es solo para un tema, editá `tokens/semantic/store.json` o `admin.json`.
2. Corré `npm run check:contrast`. Genera los archivos y verifica el contraste.
3. Mirá el resultado en Storybook con el tema "Tienda y admin".

Los componentes no se tocan: toman el valor nuevo solos.

## Sumar una variante

Por ejemplo, `ghost` en Button.

1. **Contrato:** agregala en `Button.contract.md`. Si no se puede explicar cuándo usarla, no hace falta.
2. **Tokens:** agregá los semánticos que falten y después los de `tokens/component/button.json`.
3. **Contraste:** sumá sus pares de texto y fondo a `tokens/contrast-pairs.json`.
4. **Código:** agregala en `Button.tsx`.
5. **Documentación:** sumala a las historias y a la guía `Button.mdx`.

## Revisar y aprobar

1. Anotá el cambio en `CHANGELOG.md` y subí la versión en `package.json`.
2. Corré `npm run check:hardcoded`, `npm run typecheck` y `npm test`.
3. Abrí un pull request. Tiene que quedar en verde y lo revisa una persona.
4. Con el merge, Storybook se publica solo.

## Llevarlo a Figma

Los scripts de `figma/` se corren dentro del archivo de Figma, por ejemplo con un agente conectado al MCP de Figma.

1. Generá solo lo que cambió, comparando con la última versión que se llevó a Figma:

   ```bash
   node scripts/build-figma.mjs --desde <commit o rama>
   ```

2. Corré `figma/sync-changes.js`. Informa qué creó, qué actualizó y qué sobra.
3. Si hay una variante nueva, ajustá las primeras líneas de `figma/add-variant.js` y corrélo.
4. Corré `figma/fingerprint.js` y compará la huella con la que muestra `npm run tokens`. Si coinciden, las variables de Figma son iguales al código.
5. Mirá los componentes: la huella no revisa el aspecto.

Las pantallas que usan el componente se actualizan solas.

## Qué versión corresponde

| Cambio | Versión | Ejemplo |
| --- | --- | --- |
| Corrección sin cambios de uso | 0.2.0 → 0.2.1 | Ajustar un contraste |
| Algo nuevo, o un cambio visual | 0.2.0 → 0.3.0 | Sumar una variante, cambiar el acento |
| Quitar o renombrar algo en uso | Hasta la 1.0, igual que el anterior, avisando en el registro | Eliminar una propiedad |
