// Corre dentro de Figma (Plugin API). Suma una variante al Button de los dos temas,
// copiando otra y cambiando sus colores. No repite las que ya están.
const FROM = 'secondary';
const VARIANT = 'tonal';
const ORDER = ['primary', 'secondary', 'tonal', 'ghost', 'destructive']; // el del contrato
const SIZES = ['md', 'sm'];
const STATES = ['default', 'hover', 'focus', 'disabled', 'loading'];
const GAP = 32;

const page = figma.root.children.find((p) => p.name === 'Componentes');
await figma.setCurrentPageAsync(page);
await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
const collections = await figma.variables.getLocalVariableCollectionsAsync();
const allVariables = await figma.variables.getLocalVariablesAsync();
const report = {};

for (const theme of ['Store', 'Admin']) {
  const set = page.findAllWithCriteria({ types: ['COMPONENT_SET'] }).find((n) => n.name === `${theme}/Button`);
  if (!set) throw new Error(`No existe ${theme}/Button`);
  const collection = collections.find((c) => c.name === theme);
  const paint = (name) => {
    const variable = allVariables.find(
      (v) => v.variableCollectionId === collection.id && v.name === `button/${VARIANT}/${name}`,
    );
    if (!variable) throw new Error(`Falta button/${VARIANT}/${name}: sincronizá las variables primero`);
    return [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', variable)];
  };
  const find = (variant, size, state) =>
    set.children.find((c) => c.name === `variant=${variant}, size=${size}, state=${state}`);
  const textProperty = Object.keys(set.componentPropertyDefinitions).find((k) => k.startsWith('children#'));

  let created = 0;
  for (const size of SIZES) {
    for (const state of STATES) {
      if (find(VARIANT, size, state)) continue;
      const copy = find(FROM, size, state).clone();
      set.appendChild(copy);
      copy.name = `variant=${VARIANT}, size=${size}, state=${state}`;
      const look = state === 'hover' || state === 'disabled' ? state : 'default';
      const text = paint(`text/${state === 'disabled' ? 'disabled' : 'default'}`);
      copy.fills = paint(`background/${look}`);
      copy.strokes = paint(`border/${look}`);
      const label = copy.children.find((n) => n.type === 'TEXT');
      label.fills = text;
      // Al copiar una variante, el texto pierde la conexión con su propiedad.
      label.componentPropertyReferences = { characters: textProperty };
      for (const ring of copy.findAll((n) => n.type === 'ELLIPSE')) ring.fills = text;
      created++;
    }
  }

  // Ordena las variantes y la grilla. Fila: variante y tamaño. Columna: estado.
  let index = 0;
  for (const variant of ORDER) {
    for (const size of SIZES) {
      for (const state of STATES) set.insertChild(index++, find(variant, size, state));
    }
  }
  const columnWidth = Math.max(...set.children.map((c) => c.width)) + GAP;
  const rowHeight = Math.max(...set.children.map((c) => c.height)) + GAP;
  [...set.children].forEach((component, i) => {
    component.x = GAP + (i % STATES.length) * columnWidth;
    component.y = GAP + Math.floor(i / STATES.length) * rowHeight;
  });
  set.resizeWithoutConstraints(GAP + STATES.length * columnWidth, GAP + ORDER.length * SIZES.length * rowHeight);
  report[theme] = { created, variants: set.children.length };
}
return report;
