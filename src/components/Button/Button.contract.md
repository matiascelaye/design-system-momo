# Contrato de Button

Ejecuta una acción: guardar, comprar, eliminar. Para ir a otra página se usa un enlace, no un botón.

## Propiedades

| Propiedad | Valores | Por defecto | Para qué sirve |
| --- | --- | --- | --- |
| `variant` | `primary`, `secondary`, `tonal`, `ghost`, `destructive` | `primary` | Importancia o riesgo de la acción |
| `size` | `sm`, `md` | `md` | Tamaño |
| `loading` | `true`, `false` | `false` | La acción está en curso |
| `disabled` | `true`, `false` | `false` | La acción no está disponible |
| `children` | Texto, con ícono opcional | Obligatorio | Contenido |

También acepta las propiedades nativas de `<button>`, como `onClick`, `type` o `aria-label`. `type` es `button` por defecto: para enviar un formulario hay que indicar `type="submit"`.

**No acepta `className` ni `style`.** Así el aspecto sale siempre de los tokens. La posición y los márgenes los define el contenedor.

## Estados

| Estado | Comportamiento |
| --- | --- |
| Normal | Fondo, texto y borde de la variante |
| Hover | Cambia el fondo. En `primary`, `tonal`, `ghost` y `destructive`, también el borde |
| Foco | Anillo visible al navegar con teclado |
| Deshabilitado | No responde ni recibe foco |
| Cargando | Muestra un indicador y conserva el ancho. No responde, pero mantiene el foco |

Si `disabled` y `loading` están activos a la vez, se muestra deshabilitado, sin indicador.

## Accesibilidad

- Se activa con Enter y con Espacio.
- Mientras carga, conserva su nombre y se marca con `aria-busy` y `aria-disabled`.
- Un botón que solo tiene un ícono necesita `aria-label`.
- Los íconos que acompañan a un texto llevan `aria-hidden="true"`.
- Al terminar la carga, la pantalla tiene que avisar el resultado. El botón no lo hace.

## Tokens

Usa solo los tokens de `tokens/component/button.json`. El indicador de carga mide lo mismo que el interlineado del texto.
