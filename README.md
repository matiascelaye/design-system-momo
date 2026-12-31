# Design System Momo

Design System para e-commerce que cubre dos superficies sobre una base común:

- **Tienda**: la parte visible para quienes compran.
- **Admin**: la gestión interna de la tienda.

## Principios

- **El código es la fuente de verdad.** Los tokens y componentes se definen en este repositorio, Storybook los documenta y Figma los refleja.
- **Tokens en tres niveles:** primitivos, semánticos y de componente.
- **Accesibilidad desde el inicio.**

## Estado

Base del proyecto lista. Todavía no hay tokens ni componentes.

## Ver en local

Requiere Node 22.12 o superior.

```bash
npm install
npm run storybook
```

Storybook se abre en http://localhost:6006.

## Cómo está organizado

- `src/`: componentes, estilos y páginas de documentación
- `.storybook/`: configuración de Storybook
- `docs/decisions/`: decisiones importantes y sus motivos
- `AGENTS.md`: reglas para agentes de IA

## Referencias

- [Crear un design system con IA](https://cmdbase.es/guias/crear-design-system-con-ia)
- [Documentación de Storybook](https://storybook.js.org/docs)
