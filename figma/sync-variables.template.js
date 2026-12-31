// Corre dentro de Figma (Plugin API). Crea o actualiza variables; nunca borra.
// Es seguro repetirlo: busca cada variable por nombre antes de crearla.
// Cada grupo: [nivel, tipo, { nombre: valor o [valor, descripción] }]
__DATA__

const SCOPES = [
  [/^color\/text\//, ['TEXT_FILL', 'SHAPE_FILL']],
  [/^color\/border\//, ['STROKE_COLOR']],
  [/^color\//, ['FRAME_FILL', 'SHAPE_FILL']],
  [/^border\/width\//, ['STROKE_FLOAT']],
  [/^font\/family\//, ['FONT_FAMILY']],
  [/^font\/weight\//, ['FONT_WEIGHT']],
  [/^size\//, ['WIDTH_HEIGHT']],
  [/^space\//, ['GAP']],
  [/^radius\//, ['CORNER_RADIUS']],
  [/^text\/.*\/line-height$/, ['LINE_HEIGHT']],
  [/^text\/.*\/size$/, ['FONT_SIZE']],
];
// Primitivos y tokens de componente quedan ocultos en los selectores de Figma.
const scopesFor = (level, name) => {
  if (level !== 'semantic') return [];
  const found = SCOPES.find(([pattern]) => pattern.test(name));
  if (!found) throw new Error(`Falta definir el uso de ${name}`);
  return found[1];
};
const parse = (type, value) => {
  if (type !== 'COLOR') return value;
  const [r, g, b, a] = [1, 3, 5, 7].map((i) => parseInt(value.slice(i, i + 2) || 'ff', 16) / 255);
  return { r, g, b, a };
};
const same = (a, b) =>
  a && b && typeof a === 'object'
    ? a.type === 'VARIABLE_ALIAS' || b.type === 'VARIABLE_ALIAS'
      ? a.id === b.id
      : ['r', 'g', 'b', 'a'].every((k) => Math.abs(a[k] - b[k]) < 0.001)
    : a === b;

const collections = await figma.variables.getLocalVariableCollectionsAsync();
const existing = await figma.variables.getLocalVariablesAsync();
const report = { created: 0, updated: [], onlyInFigma: [], totals: {} };
let primitives;

const TYPES = { c: 'COLOR', n: 'FLOAT', s: 'STRING' };
const rowsOf = (groups) =>
  groups.flatMap(([level, type, entries]) =>
    Object.entries(entries).map(([name, entry]) => {
      const [value, description = ''] = Array.isArray(entry) ? entry : [entry];
      const cssVar = `--momo-${level === 'primitive' ? 'primitive-' : ''}${name.replaceAll('/', '-')}`;
      return [level, TYPES[type], name, value, cssVar, description];
    }),
  );

for (const [collectionName, groups] of Object.entries(DATA)) {
  let collection = collections.find((c) => c.name === collectionName);
  if (!collection) {
    collection = figma.variables.createVariableCollection(collectionName);
    collection.renameMode(collection.modes[0].modeId, 'Valor');
  }
  const mode = collection.modes[0].modeId;
  const byName = new Map(
    existing.filter((v) => v.variableCollectionId === collection.id).map((v) => [v.name, v]),
  );
  const expected = new Set();

  for (const [level, type, name, value, cssVar, description] of rowsOf(groups)) {
    expected.add(name);
    let target = parse(type, value);
    if (level !== 'primitive') {
      const source = (level === 'semantic' ? primitives : byName).get(value);
      if (!source) throw new Error(`${collectionName}/${name}: no existe ${value}`);
      target = { type: 'VARIABLE_ALIAS', id: source.id };
    }
    let variable = byName.get(name);
    if (!variable) {
      variable = figma.variables.createVariable(name, collection, type);
      byName.set(name, variable);
      report.created++;
    } else if (!same(variable.valuesByMode[mode], target)) {
      report.updated.push(`${collectionName}/${name}`);
    }
    variable.setValueForMode(mode, target);
    variable.scopes = scopesFor(level, name);
    variable.setVariableCodeSyntax('WEB', `var(${cssVar})`);
    variable.description = description;
  }
  if (collectionName === 'Primitives') primitives = byName;
  for (const name of byName.keys()) {
    if (!PARTIAL && !expected.has(name)) report.onlyInFigma.push(`${collectionName}/${name}`);
  }
  report.totals[collectionName] = byName.size;
}
if (PARTIAL) report.onlyInFigma = REMOVED;
return report;
