// Corre dentro de Figma (Plugin API). Crea o actualiza variables; nunca borra.
// Es seguro repetirlo: busca cada variable por nombre antes de crearla.
// Cada grupo: [nivel, tipo, { nombre: valor o [valor, descripción] }]
const PARTIAL = false;
const REMOVED = [];
const COMPONENT = [
  ["component","c",{"button/primary/background/default":"color/action/primary/default","button/primary/background/hover":"color/action/primary/hover","button/primary/background/disabled":"color/action/disabled","button/primary/text/default":"color/text/on-primary","button/primary/text/disabled":"color/text/disabled","button/primary/border/default":"color/action/primary/default","button/primary/border/hover":"color/action/primary/hover","button/primary/border/disabled":"color/border/default","button/secondary/background/default":"color/action/secondary/default","button/secondary/background/hover":"color/action/secondary/hover","button/secondary/background/disabled":"color/action/disabled","button/secondary/text/default":"color/text/accent","button/secondary/text/disabled":"color/text/disabled","button/secondary/border/default":"color/border/accent","button/secondary/border/hover":"color/border/accent","button/secondary/border/disabled":"color/border/default","button/tonal/background/default":"color/action/tonal/default","button/tonal/background/hover":"color/action/tonal/hover","button/tonal/background/disabled":"color/action/disabled","button/tonal/text/default":"color/text/on-tonal","button/tonal/text/disabled":"color/text/disabled","button/tonal/border/default":"color/action/tonal/default","button/tonal/border/hover":"color/action/tonal/hover","button/tonal/border/disabled":"color/border/default","button/ghost/background/default":"color/action/ghost/default","button/ghost/background/hover":"color/action/ghost/hover","button/ghost/background/disabled":"color/action/ghost/default","button/ghost/text/default":"color/text/accent","button/ghost/text/disabled":"color/text/disabled","button/ghost/border/default":"color/action/ghost/default","button/ghost/border/hover":"color/action/ghost/hover","button/ghost/border/disabled":"color/action/ghost/default","button/destructive/background/default":"color/action/danger/default","button/destructive/background/hover":"color/action/danger/hover","button/destructive/background/disabled":"color/action/disabled","button/destructive/text/default":"color/text/on-danger","button/destructive/text/disabled":"color/text/disabled","button/destructive/border/default":"color/action/danger/default","button/destructive/border/hover":"color/action/danger/hover","button/destructive/border/disabled":"color/border/default","button/focus/color":"color/border/focus"}],
  ["component","n",{"button/sm/height":"size/control/sm","button/sm/padding-inline":"space/control/sm","button/sm/font-size":"text/label/sm/size","button/sm/line-height":"text/label/sm/line-height","button/md/height":"size/control/md","button/md/padding-inline":"space/control/md","button/md/font-size":"text/label/md/size","button/md/line-height":"text/label/md/line-height","button/gap":"space/control/gap","button/radius":"radius/control","button/border-width":"border/width/default","button/font-weight":"font/weight/label","button/focus/width":"border/width/focus","button/focus/offset":"border/width/focus"}],
  ["component","s",{"button/font-family":"font/family/default"}],
];
const DATA = {
  Primitives: [
  ["primitive","c",{"color/neutral/0":"#FFFFFF","color/neutral/50":"#F8F8FA","color/neutral/100":"#F0F0F3","color/neutral/200":"#E2E2E7","color/neutral/300":"#CBCBD3","color/neutral/400":"#9D9DA9","color/neutral/500":"#737380","color/neutral/600":"#565662","color/neutral/700":"#42424C","color/neutral/800":"#2A2A32","color/neutral/900":"#1A1A20","color/neutral/950":"#0E0E12","color/accent/50":"#EFFAF9","color/accent/100":"#D3F2EF","color/accent/200":"#A8E4DF","color/accent/300":"#71CEC8","color/accent/400":"#3BB0AA","color/accent/500":"#1B938E","color/accent/600":"#0B7773","color/accent/700":"#0A5F5C","color/accent/800":"#0C4C4A","color/accent/900":"#0D3F3E","color/accent/950":"#042625","color/red/50":"#FEF2F2","color/red/100":"#FDE3E3","color/red/200":"#FBCBCC","color/red/300":"#F6A5A7","color/red/400":"#EE7276","color/red/500":"#E0474C","color/red/600":"#C92A2F","color/red/700":"#A82126","color/red/800":"#8B1F23","color/red/900":"#742023","color/red/950":"#3F0C0E","color/transparent":"#00000000"}],
  ["primitive","n",{"space/4":4,"space/6":6,"space/8":8,"space/12":12,"space/16":16,"space/20":20,"space/24":24,"space/32":32,"space/40":40,"space/48":48,"space/64":64,"size/32":32,"size/36":36,"size/40":40,"size/48":48,"radius/6":6,"radius/8":8,"radius/12":12,"radius/16":16,"border/1":1,"border/2":2,"font-size/13":13,"font-size/14":14,"font-size/16":16,"font-size/18":18,"font-size/20":20,"font-size/24":24,"font-size/32":32,"font-size/48":48,"line-height/16":16,"line-height/20":20,"line-height/24":24,"line-height/28":28,"line-height/32":32,"line-height/40":40,"line-height/56":56,"font-weight/regular":400,"font-weight/medium":500,"font-weight/bold":700}],
  ["primitive","s",{"font-family/sans":"Inter"}],
],
  Store: [...[
  ["semantic","c",{"color/background/surface":["color/neutral/0","Fondo de tarjetas, paneles y formularios"],"color/background/page":["color/neutral/0","Fondo general de la página"],"color/text/default":["color/neutral/900","Texto principal"],"color/text/muted":["color/neutral/600","Texto secundario o de ayuda"],"color/text/disabled":["color/neutral/400","Texto de elementos deshabilitados"],"color/text/danger":["color/red/700","Mensajes de error"],"color/text/accent":["color/accent/600","Texto de acciones en el color de marca"],"color/text/on-primary":["color/neutral/0","Texto sobre la acción principal"],"color/text/on-tonal":["color/accent/700","Texto sobre la acción tonal"],"color/text/on-danger":["color/neutral/0","Texto sobre la acción destructiva"],"color/border/default":["color/neutral/200","Separadores y bordes decorativos"],"color/border/strong":["color/neutral/500","Bordes de controles interactivos"],"color/border/accent":["color/accent/600","Borde de acciones en el color de marca"],"color/border/focus":["color/accent/600","Anillo de foco del teclado"],"color/action/primary/default":["color/accent/600","Fondo de la acción principal"],"color/action/primary/hover":["color/accent/700","Acción principal con el cursor encima"],"color/action/secondary/default":["color/neutral/0","Fondo de la acción secundaria"],"color/action/secondary/hover":["color/accent/50","Acción secundaria con el cursor encima"],"color/action/tonal/default":["color/accent/100","Fondo de la acción de apoyo: el color de marca atenuado"],"color/action/tonal/hover":["color/accent/200","Acción de apoyo con el cursor encima"],"color/action/ghost/default":["color/transparent","Fondo de la acción de menor peso: deja ver lo que hay detrás"],"color/action/ghost/hover":["color/accent/100","Acción de menor peso con el cursor encima"],"color/action/danger/default":["color/red/600","Fondo de una acción destructiva"],"color/action/danger/hover":["color/red/700","Acción destructiva con el cursor encima"],"color/action/disabled":["color/neutral/100","Fondo de una acción deshabilitada"]}],
  ["semantic","n",{"border/width/default":["border/1","Grosor de borde habitual"],"border/width/focus":["border/2","Grosor del anillo de foco"],"font/weight/body":["font-weight/regular","Texto corrido"],"font/weight/label":["font-weight/medium","Botones y etiquetas"],"font/weight/heading":["font-weight/bold","Títulos"],"size/control/sm":["size/40","Alto de controles chicos"],"size/control/md":["size/48","Alto de controles medianos"],"space/control/sm":["space/16","Margen interno lateral de controles chicos"],"space/control/md":["space/24","Margen interno lateral de controles medianos"],"space/control/gap":["space/8","Separación entre ícono y texto"],"space/stack/sm":["space/12","Entre elementos muy relacionados"],"space/stack/md":["space/24","Entre elementos de un grupo"],"space/stack/lg":["space/64","Entre secciones"],"radius/control":["radius/12","Esquinas de botones y campos"],"radius/surface":["radius/16","Esquinas de tarjetas y paneles"],"text/body/size":["font-size/16","Texto corrido: tamaño"],"text/body/line-height":["line-height/24","Texto corrido: interlineado"],"text/label/sm/size":["font-size/14","Controles chicos: tamaño"],"text/label/sm/line-height":["line-height/20","Controles chicos: interlineado"],"text/label/md/size":["font-size/16","Controles medianos: tamaño"],"text/label/md/line-height":["line-height/24","Controles medianos: interlineado"],"text/heading/sm/size":["font-size/20","Título chico: tamaño"],"text/heading/sm/line-height":["line-height/28","Título chico: interlineado"],"text/heading/md/size":["font-size/32","Título mediano: tamaño"],"text/heading/md/line-height":["line-height/40","Título mediano: interlineado"],"text/heading/lg/size":["font-size/48","Título grande: tamaño"],"text/heading/lg/line-height":["line-height/56","Título grande: interlineado"]}],
  ["semantic","s",{"font/family/default":["font-family/sans","Tipografía de toda la interfaz"]}],
], ...COMPONENT],
  Admin: [...[
  ["semantic","c",{"color/background/surface":["color/neutral/0","Fondo de tarjetas, paneles y formularios"],"color/background/page":["color/neutral/50","Fondo general de la página"],"color/text/default":["color/neutral/900","Texto principal"],"color/text/muted":["color/neutral/600","Texto secundario o de ayuda"],"color/text/disabled":["color/neutral/400","Texto de elementos deshabilitados"],"color/text/danger":["color/red/700","Mensajes de error"],"color/text/accent":["color/accent/600","Texto de acciones en el color de marca"],"color/text/on-primary":["color/neutral/0","Texto sobre la acción principal"],"color/text/on-tonal":["color/accent/700","Texto sobre la acción tonal"],"color/text/on-danger":["color/neutral/0","Texto sobre la acción destructiva"],"color/border/default":["color/neutral/200","Separadores y bordes decorativos"],"color/border/strong":["color/neutral/500","Bordes de controles interactivos"],"color/border/accent":["color/accent/600","Borde de acciones en el color de marca"],"color/border/focus":["color/accent/600","Anillo de foco del teclado"],"color/action/primary/default":["color/accent/600","Fondo de la acción principal"],"color/action/primary/hover":["color/accent/700","Acción principal con el cursor encima"],"color/action/secondary/default":["color/neutral/0","Fondo de la acción secundaria"],"color/action/secondary/hover":["color/accent/50","Acción secundaria con el cursor encima"],"color/action/tonal/default":["color/accent/100","Fondo de la acción de apoyo: el color de marca atenuado"],"color/action/tonal/hover":["color/accent/200","Acción de apoyo con el cursor encima"],"color/action/ghost/default":["color/transparent","Fondo de la acción de menor peso: deja ver lo que hay detrás"],"color/action/ghost/hover":["color/accent/100","Acción de menor peso con el cursor encima"],"color/action/danger/default":["color/red/600","Fondo de una acción destructiva"],"color/action/danger/hover":["color/red/700","Acción destructiva con el cursor encima"],"color/action/disabled":["color/neutral/100","Fondo de una acción deshabilitada"]}],
  ["semantic","n",{"border/width/default":["border/1","Grosor de borde habitual"],"border/width/focus":["border/2","Grosor del anillo de foco"],"font/weight/body":["font-weight/regular","Texto corrido"],"font/weight/label":["font-weight/medium","Botones y etiquetas"],"font/weight/heading":["font-weight/bold","Títulos"],"size/control/sm":["size/32","Alto de controles chicos"],"size/control/md":["size/36","Alto de controles medianos"],"space/control/sm":["space/12","Margen interno lateral de controles chicos"],"space/control/md":["space/16","Margen interno lateral de controles medianos"],"space/control/gap":["space/6","Separación entre ícono y texto"],"space/stack/sm":["space/8","Entre elementos muy relacionados"],"space/stack/md":["space/16","Entre elementos de un grupo"],"space/stack/lg":["space/32","Entre secciones"],"radius/control":["radius/6","Esquinas de botones y campos"],"radius/surface":["radius/8","Esquinas de tarjetas y paneles"],"text/body/size":["font-size/14","Texto corrido: tamaño"],"text/body/line-height":["line-height/20","Texto corrido: interlineado"],"text/label/sm/size":["font-size/13","Controles chicos: tamaño"],"text/label/sm/line-height":["line-height/16","Controles chicos: interlineado"],"text/label/md/size":["font-size/14","Controles medianos: tamaño"],"text/label/md/line-height":["line-height/20","Controles medianos: interlineado"],"text/heading/sm/size":["font-size/16","Título chico: tamaño"],"text/heading/sm/line-height":["line-height/24","Título chico: interlineado"],"text/heading/md/size":["font-size/20","Título mediano: tamaño"],"text/heading/md/line-height":["line-height/28","Título mediano: interlineado"],"text/heading/lg/size":["font-size/24","Título grande: tamaño"],"text/heading/lg/line-height":["line-height/32","Título grande: interlineado"]}],
  ["semantic","s",{"font/family/default":["font-family/sans","Tipografía de toda la interfaz"]}],
], ...COMPONENT],
};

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
