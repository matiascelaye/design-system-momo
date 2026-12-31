// Genera figma/sync-variables.js: el script que lleva los tokens a Figma.
// El plan gratuito permite un solo modo, así que cada tema es una colección.
//
// Con --desde <rama o commit> genera figma/sync-changes.js, solo con lo que cambió:
//   node scripts/build-figma.mjs --desde main
import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';

const tokens = JSON.parse(await readFile('src/styles/tokens.json', 'utf8'));
const since = process.argv.includes('--desde') ? process.argv[process.argv.indexOf('--desde') + 1] : null;
const before = since
  ? JSON.parse(execFileSync('git', ['show', `${since}:src/styles/tokens.json`], { encoding: 'utf8', maxBuffer: 1e8 }))
  : null;
// Un token cuenta como cambiado si cambia su propio valor o referencia, no si cambia el que está detrás.
const own = (token) => token && JSON.stringify([token.reference ?? token.value, token.description]);
const TYPES = { color: 'c', dimension: 'n', fontWeight: 'n', fontFamily: 's' };

const figmaName = (path) => path.replace(/^primitive\./, '').replaceAll('.', '/');
const figmaValue = ({ type, value }) => {
  if (type === 'dimension') return parseFloat(value);
  // En Figma la familia se llama "Inter"; "Inter Variable" es el nombre del paquete web.
  if (type === 'fontFamily') return value.split(',')[0].replaceAll("'", '').replace(' Variable', '').trim();
  return value;
};
const groupsOf = (theme, level) => {
  const groups = {};
  for (const [path, token] of Object.entries(tokens[theme])) {
    if (token.level !== level) continue;
    if (before && own(token) === own(before[theme][path])) continue;
    const name = figmaName(path);
    // El script de Figma deduce la variable CSS desde el nombre: confirmamos que coincida.
    const cssVar = `--momo-${level === 'primitive' ? 'primitive-' : ''}${name.replaceAll('/', '-')}`;
    if (cssVar !== token.cssVar) throw new Error(`${path}: ${cssVar} no coincide con ${token.cssVar}`);
    const value = token.reference ? figmaName(token.reference) : figmaValue(token);
    (groups[TYPES[token.type]] ??= {})[name] = token.description ? [value, token.description] : value;
  }
  return Object.entries(groups).map(([type, entries]) => [level, type, entries]);
};

const component = groupsOf('store', 'component');
if (JSON.stringify(component) !== JSON.stringify(groupsOf('admin', 'component'))) {
  throw new Error('Los tokens de componente tienen que apuntar a lo mismo en los dos temas.');
}
const print = (groups) => `[\n${groups.map((group) => `  ${JSON.stringify(group)},`).join('\n')}\n]`;
const removed = Object.entries({ Primitives: 'store', Store: 'store', Admin: 'admin' }).flatMap(([name, theme]) =>
  Object.entries(before?.[theme] ?? {})
    .filter(([path, token]) => !tokens[theme][path] && (token.level === 'primitive') === (name === 'Primitives'))
    .map(([path]) => `${name}/${figmaName(path)}`),
);
const data = `const PARTIAL = ${Boolean(before)};
const REMOVED = ${JSON.stringify(removed)};
const COMPONENT = ${print(component)};
const DATA = {
  Primitives: ${print(groupsOf('store', 'primitive'))},
  Store: [...${print(groupsOf('store', 'semantic'))}, ...COMPONENT],
  Admin: [...${print(groupsOf('admin', 'semantic'))}, ...COMPONENT],
};`;
const template = await readFile('figma/sync-variables.template.js', 'utf8');
const output = template.replace('__DATA__', () => data);
const file = before ? 'figma/sync-changes.js' : 'figma/sync-variables.js';
await writeFile(file, output);
console.log(`${file} generado: ${output.length} caracteres.`);

// Huella de lo que debería haber en Figma. Se compara con figma/fingerprint.js.
const hash = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h.toString(16);
};
const fingerprint = (theme, primitive) =>
  hash(
    Object.values(tokens[theme])
      .filter((token) => (token.level === 'primitive') === primitive)
      .map((t) => `var(${t.cssVar})|${t.reference ? figmaName(t.reference) : ''}|${figmaValue(t)}|${t.description ?? ''}`)
      .sort()
      .join('\n'),
  );
console.log(
  `Huella: Primitives ${fingerprint('store', true)} · Store ${fingerprint('store', false)} · Admin ${fingerprint('admin', false)}`,
);
