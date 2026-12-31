// Corre dentro de Figma (Plugin API). Solo lee: calcula la huella de las variables
// para compararla con la que muestra "npm run tokens".
const vars = await figma.variables.getLocalVariablesAsync();
const byId = new Map(vars.map((v) => [v.id, v]));
const hash = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h.toString(16);
};
const hex = (c) =>
  `#${[c.r, c.g, c.b, ...(c.a < 1 ? [c.a] : [])].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
const valueOf = (v) => Object.values(v.valuesByMode)[0];
const out = {};
for (const collection of await figma.variables.getLocalVariableCollectionsAsync()) {
  const lines = collection.variableIds.map((id) => {
    const variable = byId.get(id);
    let value = valueOf(variable);
    const reference = value.type === 'VARIABLE_ALIAS' ? byId.get(value.id).name : '';
    while (value.type === 'VARIABLE_ALIAS') value = valueOf(byId.get(value.id));
    const shown = typeof value === 'object' ? hex(value) : value;
    return `${variable.codeSyntax.WEB}|${reference}|${shown}|${variable.description}`;
  });
  out[collection.name] = hash(lines.sort().join('\n'));
}
return out;
