import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.tsx'],
  addons: [
    {
      name: '@storybook/addon-docs',
      // Habilita las tablas de Markdown en las páginas .mdx.
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  storySorts: [
    ['Bienvenida', 'Fundamentos', ['Colores', 'Tipografía', 'Espaciado', 'Radios'], 'Componentes'],
  ],
};

export default config;
