// Verifica el contraste WCAG AA de los pares de tokens/contrast-pairs.json.
import { readFile } from 'node:fs/promises';

const read = async (path) => JSON.parse(await readFile(path, 'utf8'));
const tokens = await read('src/styles/tokens.json');
const pairs = await read('tokens/contrast-pairs.json');
const MINIMUM = { text: 4.5, ui: 3 };

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failures = 0;
for (const [theme, set] of Object.entries(tokens)) {
  console.log(`\n${theme}`);
  for (const [kind, list] of Object.entries(pairs)) {
    for (const [front, back] of list) {
      const values = [front, back].map((path) => set[path]?.value);
      if (!values.every((value) => /^#[0-9a-f]{6}$/i.test(value ?? ''))) {
        console.log(`  ERROR  ${front} / ${back}: falta el token o no es un color #RRGGBB`);
        failures++;
        continue;
      }
      const ratio = contrast(...values);
      const ok = ratio >= MINIMUM[kind];
      if (!ok) failures++;
      const shown = (Math.floor(ratio * 100) / 100).toFixed(2);
      console.log(`  ${ok ? 'ok   ' : 'FALLA'}  ${shown} (mín. ${MINIMUM[kind]})  ${front} / ${back}`);
    }
  }
}
if (failures) {
  console.error(`\n${failures} pares no cumplen.`);
  process.exit(1);
}
console.log('\nTodos los pares cumplen WCAG AA.');
