# Cómo colaborar

## Quiero armar una pantalla

1. Envolvé la pantalla en su tema y cargá los estilos:

   ```tsx
   import { Button } from 'design-system-momo';
   import 'design-system-momo/styles.css';

   <main data-theme="store">…</main>
   ```

   `store` es para la tienda y `admin` para la gestión interna. La fuente Inter la carga cada producto.

   El paquete todavía no está publicado en npm. Para probar una pantalla **dentro de este repositorio**, ponela en `src/screens/`, importá desde `../index` (ya trae los estilos) y sumale una historia con el tema fijo: `globals: { theme: 'admin' }`. Una pantalla se verifica en su tema; los componentes, en los dos.

2. Usá los componentes que existen. Antes, leé su contrato, como `src/components/Button/Button.contract.md`. Hoy el único es **Button**.

3. Para lo que todavía no tiene componente, usá HTML con los tokens **semánticos** como variables CSS:

   ```css
   .panel {
     padding: var(--momo-space-stack-md);
     border: var(--momo-border-width-default) solid var(--momo-color-border-default);
     border-radius: var(--momo-radius-surface);
     background: var(--momo-color-background-surface);
     color: var(--momo-color-text-default);
   }
   ```

   La lista completa, con el uso de cada uno, está en Storybook, en Fundamentos, y en `tokens/semantic/`.

4. No uses en una pantalla:
   - colores, tipografías ni espacios escritos a mano;
   - variables `--momo-primitive-*` ni las de un componente, como `--momo-button-*`;
   - clases de Tailwind: la librería solo trae las que usan sus componentes.

5. Si falta algo, abrí un issue y explicá el caso. No crees componentes ni tokens nuevos por tu cuenta.

### Criterios para pantallas

- **Títulos:** `text.heading.lg` para el título de la pantalla, `md` para secciones y `sm` para paneles y tarjetas.
- **Botón o enlace:** si lleva a otra página, es un enlace. "Cancelar" es un botón `ghost` cuando descarta lo que se estaba haciendo.
- **Orden de las acciones:** primero la principal o la destructiva, después las alternativas.
- **Mientras una acción está en curso:** ese botón usa `loading` y los demás botones, `disabled`.
- **Resultado:** avisalo con un texto dentro de un elemento con `role="status"`, que tiene que estar en la página desde el principio.
- **Espacio:** `space.stack.lg` entre secciones y `md` para el margen de la página.

### Lo que todavía no existe

| Falta | Mientras tanto |
| --- | --- |
| Enlace | `<a>` subrayado, con `color.text.default` y el anillo de foco: `border.width.focus` y `color.border.focus` |
| Aviso, y colores de éxito y advertencia | Texto común. `color.text.danger` es solo para errores |
| Panel o tarjeta | El ejemplo `.panel` de arriba |
| Anchos y columnas | Definilos en la pantalla y dejalo comentado |

## Quiero diseñar en Figma

- Elegí los componentes del tema que corresponda: `Store/…` o `Admin/…`.
- Usá los estilos de texto y las variables de ese mismo tema.
- No edites variables ni componentes: los cambios empiezan en el código.

## Quiero cambiar el sistema

Seguí [Cómo actualizar el design system](docs/como-actualizar.md).
