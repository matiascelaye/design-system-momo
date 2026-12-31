import type { Preview } from '@storybook/react-vite';
import '../src/styles/index.css';
import './docs.css';

const preview: Preview = {
  parameters: {
    // Los problemas de accesibilidad cuentan como error, no como aviso.
    a11y: { test: 'error' },
    options: {
      storySort: { order: ['Bienvenida', 'Fundamentos', 'Componentes'] },
    },
  },
};

export default preview;
