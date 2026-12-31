// Cómo se convierte cada tema de JSON a variables CSS.
// Los tamaños se escriben en px, como en Figma. En CSS, los que deben crecer
// con el tamaño de letra del navegador pasan a rem.
const PX_ONLY = ['radius', 'border'];

export const themes = ['store', 'admin'];

export function configFor(theme) {
  return {
    usesDtcg: true,
    source: [
      'tokens/primitives.json',
      'tokens/semantic/shared.json',
      `tokens/semantic/${theme}.json`,
      'tokens/component/*.json',
    ],
    log: { warnings: 'error', verbosity: 'verbose' },
    hooks: {
      transforms: {
        'momo/rem': {
          type: 'value',
          filter: (token) =>
            token.$type === 'dimension' &&
            token.path[0] === 'primitive' &&
            !PX_ONLY.includes(token.path[1]),
          transform: (token) => `${parseFloat(token.$value) / 16}rem`,
        },
      },
    },
    platforms: {
      css: { prefix: 'momo', transforms: ['name/kebab', 'momo/rem'] },
    },
  };
}
