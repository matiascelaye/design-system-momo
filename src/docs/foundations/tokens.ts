import data from '../../styles/tokens.json';

export type Theme = keyof typeof data;

export type Token = {
  path: string;
  level: string;
  type: string;
  cssVar: string;
  value: string | number;
  reference?: string;
  description?: string;
};

/** Tokens de un tema cuyo nombre empieza con el prefijo dado. */
export function tokensOf(theme: Theme, prefix: string): Token[] {
  const entries = Object.entries(data[theme]) as [string, Omit<Token, 'path'>][];
  return entries
    .filter(([path]) => path.startsWith(`${prefix}.`))
    .map(([path, token]) => ({ path, ...token }));
}
