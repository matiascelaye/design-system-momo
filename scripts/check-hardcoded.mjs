// Revisa que los componentes no tengan colores ni medidas escritos a mano
// y que usen solo tokens de componente que existan.
import { glob, readFile } from 'node:fs/promises';

const tokens = JSON.parse(await readFile('src/styles/tokens.json', 'utf8')).store;
const levels = new Map(Object.values(tokens).map((token) => [token.cssVar, token.level]));

const RAW_VALUES = [
  [/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/gi, 'color escrito a mano'],
  [/\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/gi, 'color escrito a mano'],
  [/(?<![\w-])-?\d*\.?\d+(?:px|rem|em|pt|vh|vw)\b/g, 'medida escrita a mano'],
  [/\bstyle=\{/g, 'estilo en línea'],
  [/[a-z]-\[[^\]]+\]/g, 'valor arbitrario de Tailwind'],
];

// Clases de Tailwind que definen aspecto: solo valen con un token, como bg-(--momo-...).
const VISUAL =
  /^-?(?:bg|text|font|leading|tracking|border(?:-[xytrbles])?|rounded(?:-[a-z]{1,2})?|outline(?:-offset)?|ring|shadow|fill|stroke|accent|caret|decoration|divide|from|via|to|p[xytrbles]?|m[xytrbles]?|gap(?:-[xy])?|space-[xy]|w|h|size|min-[wh]|max-[wh]|basis|opacity|duration|delay|blur|inset(?:-[xy])?|top|right|bottom|left)-(.+)$/;
const NEUTRAL = new Set([
  'text-left', 'text-center', 'text-right', 'text-start', 'text-end', 'text-wrap', 'text-nowrap',
  'text-balance', 'text-pretty', 'text-ellipsis', 'text-clip',
  'border-solid', 'border-dashed', 'border-none', 'outline-solid', 'outline-none',
  'bg-transparent', 'border-transparent', 'text-inherit', 'text-current',
  'opacity-0', 'opacity-100', 'inset-0', 'top-0', 'right-0', 'bottom-0', 'left-0',
  'w-full', 'h-full', 'size-full', 'w-auto', 'h-auto', 'w-fit', 'min-w-0', 'max-w-full', 'm-auto', 'mx-auto', 'my-auto',
]);
const WITH_TOKEN = /^\((?:[a-z-]+:)?--momo-[a-z0-9-]+\)$/;

const problems = [];

for await (const file of glob('src/components/**/*.{ts,tsx,css}')) {
  if (/\.(stories|test)\.tsx?$/.test(file)) continue;
  const source = (await readFile(file, 'utf8'))
    // Quita los comentarios sin mover los números de línea.
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '))
    .replace(/(^|\s)\/\/.*$/gm, '$1');

  source.split('\n').forEach((line, index) => {
    const report = (text, reason) => problems.push(`${file}:${index + 1}  ${text}  →  ${reason}`);

    for (const [pattern, reason] of RAW_VALUES) {
      for (const [match] of line.matchAll(pattern)) report(match, reason);
    }
    for (const [name] of line.matchAll(/--momo-[a-z0-9-]+/g)) {
      const level = levels.get(name);
      if (!level) report(name, 'el token no existe');
      else if (level !== 'component') report(name, `es un token ${level}; usá uno de componente`);
    }
    for (const word of line.split(/[\s'"`{}]+/)) {
      // Quita variantes como "hover:" sin cortar "(color:--momo-...)".
      const utility = word.split(/:(?![^(]*\))/).at(-1).replace(/^!|!$/g, '');
      const value = utility.match(VISUAL)?.[1];
      if (value && !NEUTRAL.has(utility) && !WITH_TOKEN.test(value) && !value.startsWith('[')) {
        report(word, 'clase de Tailwind sin token');
      }
    }
  });
}

if (problems.length) {
  console.error(`Valores que no salen de tokens:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}
console.log('Los componentes usan solo tokens de componente.');
