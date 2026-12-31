import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/inter/index.css';
import { ThemeContext } from '../src/docs/foundations/parts';
import '../src/styles/index.css';
import './docs.css';

const themeNames = { store: 'Tienda', admin: 'Admin' };
type Theme = keyof typeof themeNames;

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    // Los problemas de accesibilidad cuentan como error, no como aviso.
    a11y: { test: 'error' },
  },
  globalTypes: {
    theme: {
      description: 'Tema del design system',
      toolbar: {
        title: 'Tema',
        icon: 'paintbrush',
        dynamicTitle: true,
        items: [
          { value: 'store', title: 'Tienda' },
          { value: 'admin', title: 'Admin' },
          { value: 'both', title: 'Tienda y admin' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'store' },
  decorators: [
    (Story, { globals }) => {
      const selected: Theme[] = globals.theme === 'both' ? ['store', 'admin'] : [globals.theme];
      return (
        <div className="momo-preview">
          {selected.map((theme) => (
            <div key={theme} data-theme={theme} className="momo-preview-theme">
              {selected.length > 1 && <p className="momo-preview-label">{themeNames[theme]}</p>}
              <ThemeContext value={theme}>
                <Story />
              </ThemeContext>
            </div>
          ))}
        </div>
      );
    },
  ],
};

export default preview;
