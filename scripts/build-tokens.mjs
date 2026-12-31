// Lee tokens/*.json y genera src/styles/tokens.css y src/styles/tokens.json.
// Falla si un token se salta un nivel o si los temas no tienen los mismos tokens.
import { writeFile } from 'node:fs/promises';
import StyleDictionary from 'style-dictionary';
import { configFor, themes } from '../style-dictionary.config.mjs';

const REFERENCE = /^\{([^{}]+)\}$/;
const levelOf = (token) => {
  if (token.path[0] === 'primitive') return 'primitive';
  return token.filePath.includes('/component/') ? 'component' : 'semantic';
};
const EXPECTED = { semantic: 'primitive', component: 'semantic' };

const errors = [];
const css = {};
const data = {};

for (const theme of themes) {
  const sd = new StyleDictionary(configFor(theme));
  const { allTokens } = await sd.getPlatformTokens('css');
  const byPath = new Map(allTokens.map((token) => [token.path.join('.'), token]));

  data[theme] = {};
  css[theme] = { primitive: [], themed: [] };

  for (const [path, token] of byPath) {
    const level = levelOf(token);
    const raw = String(token.original.$value);
    const reference = raw.match(REFERENCE)?.[1];

    if (level === 'primitive' && reference) {
      errors.push(`${path}: un primitivo tiene que ser un valor, no una referencia.`);
    }
    if (level !== 'primitive') {
      const target = reference && byPath.get(reference);
      if (!target || levelOf(target) !== EXPECTED[level]) {
        errors.push(`${path}: tiene que apuntar a un token ${EXPECTED[level]}, y vale "${raw}".`);
        continue;
      }
    }

    const value = reference ? `var(--${byPath.get(reference).name})` : token.$value;
    css[theme][level === 'primitive' ? 'primitive' : 'themed'].push(`  --${token.name}: ${value};`);

    // Valor final en las unidades del diseño (px), para la documentación y Figma.
    let source = token;
    while (REFERENCE.test(String(source.original.$value))) {
      source = byPath.get(String(source.original.$value).match(REFERENCE)[1]);
    }
    data[theme][path] = {
      level,
      type: token.$type,
      cssVar: `--${token.name}`,
      value: source.original.$value,
      ...(reference && { reference }),
      ...(token.$description && { description: token.$description }),
    };
  }
}

const [first, ...rest] = themes;
for (const theme of rest) {
  for (const path of Object.keys(data[first])) {
    if (!(path in data[theme])) errors.push(`${path}: está en ${first} y falta en ${theme}.`);
  }
  for (const path of Object.keys(data[theme])) {
    if (!(path in data[first])) errors.push(`${path}: está en ${theme} y falta en ${first}.`);
  }
}

if (errors.length) {
  console.error(`Tokens con errores:\n${[...new Set(errors)].map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}

// Semánticos y de componente se repiten en cada tema a propósito: así las
// referencias se resuelven dentro del tema, también cuando uno contiene a otro.
const block = (selector, lines) => `${selector} {\n${lines.join('\n')}\n}\n`;
const output = [
  '/* Archivo generado desde tokens/. No editar: usar "npm run tokens". */\n',
  block(':root', css[first].primitive),
  ...themes.map((theme) =>
    block(
      theme === first ? `:root,\n[data-theme='${theme}']` : `[data-theme='${theme}']`,
      css[theme].themed,
    ),
  ),
].join('\n');

await writeFile('src/styles/tokens.css', output);
await writeFile('src/styles/tokens.json', `${JSON.stringify(data, null, 2)}\n`);
console.log(`Tokens generados: ${Object.keys(data[first]).length} por tema.`);
