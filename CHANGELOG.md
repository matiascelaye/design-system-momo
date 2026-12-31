# Registro de cambios

## 0.3.0 (2026-12-31)

### Nuevo

- Button: variante `tonal`, con el color de marca atenuado, para acciones de apoyo.
- Tokens `color.action.tonal`, `color.text.accent`, `color.text.on-tonal` y `color.border.accent`.

### Cambios

- Button `secondary`: el texto y el borde pasan de gris al color de marca.
- Button `ghost`: el texto pasa de gris al color de marca. Sigue sin fondo.
- El hover de `secondary` y `ghost` pasa de gris a un tono claro del color de marca.

## 0.2.0 (2026-12-31)

### Nuevo

- Button: variante `ghost`, para acciones de apoyo que no deben competir.
- Tokens `color.action.ghost` y `primitive.color.transparent`.
- Script de Figma que lleva solo lo que cambió y huella para comparar con el código.

### Cambios

- El acento pasa de azul violáceo a verde azulado. Afecta la acción principal y el anillo de foco.
- En Figma, el texto por defecto de Button es "Botón".

## 0.1.0 (2026-12-31)

- Tokens en tres niveles, con temas de tienda y admin.
- Button, con variantes `primary`, `secondary` y `destructive`.
- Storybook, controles automáticos y archivo de Figma.
