// Corre dentro de Figma (Plugin API). Crea el Button de un tema, vinculado a sus variables.
// Cambiar THEME a 'Admin' para el otro tema. No hace nada si ese Button ya existe.
const THEME = 'Store';
const VARIANTS = ['primary', 'secondary', 'tonal', 'ghost', 'destructive'];
const SIZES = ['md', 'sm'];
const STATES = ['default', 'hover', 'focus', 'disabled', 'loading'];
// Figma admite un solo texto por defecto para todas las variantes: conviene que sea neutro.
const LABEL = 'Botón';

const page = figma.root.children.find((p) => p.name === 'Componentes');
await figma.setCurrentPageAsync(page);
const setName = `${THEME}/Button`;
const previous = page.findAllWithCriteria({ types: ['COMPONENT_SET'] }).find((n) => n.name === setName);
if (previous) return { skipped: 'ya existe', id: previous.id };

await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
const collection = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === THEME);
const variables = new Map(
  (await figma.variables.getLocalVariablesAsync())
    .filter((v) => v.variableCollectionId === collection.id)
    .map((v) => [v.name, v]),
);
const token = (name) => {
  const variable = variables.get(`button/${name}`);
  if (!variable) throw new Error(`Falta button/${name}`);
  return variable;
};
const paint = (name) =>
  figma.variables.setBoundVariableForPaint(
    { type: 'SOLID', color: { r: 0, g: 0, b: 0 } },
    'color',
    token(name),
  );
const bindRadius = (node) => {
  for (const corner of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) {
    node.setBoundVariable(corner, token('radius'));
  }
};

const components = [];
for (const variant of VARIANTS) {
  for (const size of SIZES) {
    for (const state of STATES) {
      const look = state === 'hover' || state === 'disabled' ? state : 'default';
      const textColor = `${variant}/text/${state === 'disabled' ? 'disabled' : 'default'}`;

      const button = figma.createComponent();
      button.name = `variant=${variant}, size=${size}, state=${state}`;
      button.layoutMode = 'HORIZONTAL';
      button.primaryAxisAlignItems = 'CENTER';
      button.counterAxisAlignItems = 'CENTER';
      button.primaryAxisSizingMode = 'AUTO';
      button.counterAxisSizingMode = 'AUTO';
      button.strokesIncludedInLayout = true;
      button.clipsContent = false;
      button.fills = [paint(`${variant}/background/${look}`)];
      button.strokes = [paint(`${variant}/border/${look}`)];
      button.strokeAlign = 'INSIDE';
      button.setBoundVariable('strokeWeight', token('border-width'));
      button.setBoundVariable('minHeight', token(`${size}/height`));
      button.setBoundVariable('paddingLeft', token(`${size}/padding-inline`));
      button.setBoundVariable('paddingRight', token(`${size}/padding-inline`));
      button.setBoundVariable('itemSpacing', token('gap'));
      bindRadius(button);

      const label = figma.createText();
      label.name = 'children';
      label.fontName = { family: 'Inter', style: 'Medium' };
      label.characters = LABEL;
      label.setBoundVariable('fontFamily', token('font-family'));
      label.setBoundVariable('fontWeight', token('font-weight'));
      label.setBoundVariable('fontSize', token(`${size}/font-size`));
      label.setBoundVariable('lineHeight', token(`${size}/line-height`));
      label.fills = [paint(textColor)];
      button.appendChild(label);
      if (state === 'loading') label.opacity = 0;
      const key = button.addComponentProperty('children', 'TEXT', LABEL);
      label.componentPropertyReferences = { characters: key };

      if (state === 'loading') {
        // Mismas proporciones que el SVG de Button.tsx: círculo de radio 9 y trazo 2.5 sobre 24.
        const spinner = figma.createFrame();
        spinner.name = 'Spinner';
        spinner.fills = [];
        spinner.resize(24, 24);
        for (const [name, opacity, angle] of [['Pista', 0.3, Math.PI * 2], ['Arco', 1, Math.PI / 2]]) {
          const ring = figma.createEllipse();
          ring.name = name;
          ring.resize(20.5, 20.5);
          ring.x = ring.y = 1.75;
          ring.arcData = { startingAngle: angle > 2 ? 0 : -Math.PI / 2, endingAngle: angle > 2 ? angle : 0, innerRadius: 7.75 / 10.25 };
          ring.fills = [paint(textColor)];
          // La opacidad va en la forma: vincular un color a una variable anula la del relleno.
          ring.opacity = opacity;
          ring.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
          spinner.appendChild(ring);
        }
        button.appendChild(spinner);
        spinner.layoutPositioning = 'ABSOLUTE';
        spinner.setBoundVariable('width', token(`${size}/line-height`));
        spinner.setBoundVariable('height', token(`${size}/line-height`));
        spinner.constraints = { horizontal: 'CENTER', vertical: 'CENTER' };
        spinner.x = (button.width - spinner.width) / 2;
        spinner.y = (button.height - spinner.height) / 2;
      }

      if (state === 'focus') {
        const offset = token('focus/offset').resolveForConsumer(button).value;
        const ring = figma.createRectangle();
        ring.name = 'Anillo de foco';
        ring.fills = [];
        ring.strokes = [paint('focus/color')];
        ring.strokeAlign = 'OUTSIDE';
        ring.setBoundVariable('strokeWeight', token('focus/width'));
        bindRadius(ring);
        button.appendChild(ring);
        ring.layoutPositioning = 'ABSOLUTE';
        ring.resize(button.width + offset * 2, button.height + offset * 2);
        ring.x = ring.y = -offset;
        ring.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
      }
      components.push(button);
    }
  }
}

// Fila: variante y tamaño. Columna: estado.
const GAP = 32;
const columnWidth = Math.max(...components.map((c) => c.width)) + GAP;
const rowHeight = Math.max(...components.map((c) => c.height)) + GAP;
const right = Math.max(0, ...page.children.map((n) => n.x + n.width));
const set = figma.combineAsVariants(components, page);
set.name = setName;
set.layoutMode = 'NONE';
components.forEach((component, i) => {
  component.x = GAP + (i % STATES.length) * columnWidth;
  component.y = GAP + Math.floor(i / STATES.length) * rowHeight;
});
set.resizeWithoutConstraints(GAP + STATES.length * columnWidth, GAP + VARIANTS.length * SIZES.length * rowHeight);
set.x = right + 100;
set.y = 100;
const page_ = [...variables.values()].find((v) => v.name === 'color/background/page');
set.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }, 'color', page_)];
set.description = [
  'Ejecuta una acción: guardar, comprar, eliminar. Para ir a otra página se usa un enlace.',
  'primary: la acción más importante, una por sección. secondary: una alternativa importante. tonal: acciones de apoyo. ghost: menor peso, como cancelar. destructive: borrar o acciones sin vuelta atrás.',
  'state es solo de Figma. En código, disabled y loading son propiedades; hover y focus ocurren solos.',
  'Fuente de verdad: src/components/Button en el repositorio design-system-momo.',
].join('\n');

return {
  setId: set.id,
  variants: set.children.length,
  properties: Object.fromEntries(Object.entries(set.componentPropertyDefinitions).map(([k, d]) => [k, d.variantOptions ?? d.type])),
  sizes: set.children.filter((c) => c.name.includes('state=default')).map((c) => [c.name, c.width, c.height]),
};
