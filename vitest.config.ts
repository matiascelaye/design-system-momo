import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

// Cada historia se prueba en los dos temas, incluida su accesibilidad.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      projects: ['store', 'admin'].map((theme) => ({
        extends: true,
        plugins: [storybookTest({ configDir: '.storybook', initialGlobals: { theme } })],
        test: {
          name: theme,
          // La prueba de tema confirma que cada grupo corre con el tema que dice.
          env: { VITE_EXPECTED_THEME: theme },
          browser: {
            enabled: true,
            headless: true,
            // Usa el Chrome instalado, sin descargar otro navegador.
            provider: playwright({ launchOptions: { channel: 'chrome' } }),
            instances: [{ browser: 'chromium' }],
          },
        },
      })),
    },
  }),
);
