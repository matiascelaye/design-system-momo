# 0008. Figma en el plan gratuito

- **Estado:** aceptada
- **Fecha:** 2026-12-31

## Contexto

Comprobamos en el archivo que el plan gratuito permite un solo modo por colección de variables y tres páginas. En el código, un mismo Button cambia de tema; en Figma no se puede sin modos.

## Decisión

- Cada tema es una colección: `Store` y `Admin`, las dos apuntando a `Primitives`.
- Hay un conjunto de componentes por tema: `Store/Button` y `Admin/Button`, con las mismas propiedades que el código.
- Los valores llegan a Figma con un script generado desde los tokens.

## Consecuencias

Un cambio de valor llega a los dos Button sin tocarlos. Un cambio de estructura, como una variante nueva, se hace dos veces en Figma. Con un plan pago se podrían unir los temas en una colección con dos modos y dejar un solo Button.
