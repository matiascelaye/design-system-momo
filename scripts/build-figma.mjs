// Genera figma/sync-variables.js: el script que lleva los tokens a Figma.
// El plan gratuito permite un solo modo, así que cada tema es una colección.
import { readFile, writeFile } from 'node:fs/promises';

const tokens = JSON.parse(await readFile('src/styles/tokens.json', 'utf8'));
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
const data = `const COMPONENT = ${print(component)};
const DATA = {
  Primitives: ${print(groupsOf('store', 'primitive'))},
  Store: [...${print(groupsOf('store', 'semantic'))}, ...COMPONENT],
  Admin: [...${print(groupsOf('admin', 'semantic'))}, ...COMPONENT],
};`;
const template = await readFile('figma/sync-variables.template.js', 'utf8');
const output = template.replace('__DATA__', () => data);
await writeFile('figma/sync-variables.js', output);
console.log(`figma/sync-variables.js generado: ${output.length} caracteres.`);
