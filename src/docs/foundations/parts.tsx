import { createContext, use, type CSSProperties, type ReactNode } from 'react';
import { tokensOf, type Theme, type Token } from './tokens';
import './foundations.css';

export const ThemeContext = createContext<Theme>('store');
export const useTokens = (prefix: string) => tokensOf(use(ThemeContext), prefix);

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="fd-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

const shortReference = (token: Token) => token.reference?.replace('primitive.', '');

export function TokenInfo({ token }: { token: Token }) {
  return (
    <div>
      <p className="fd-name">{token.path}</p>
      <p className="fd-meta">
        {token.value}
        {token.reference && ` · ${shortReference(token)}`}
      </p>
      {token.description && <p className="fd-meta">{token.description}</p>}
    </div>
  );
}

/** Lista de tokens con una muestra visual que usa la variable CSS real. */
export function TokenList({
  prefix,
  className,
  sample,
}: {
  prefix: string;
  className: string;
  sample: (variable: string) => CSSProperties;
}) {
  return (
    <div className="fd-list">
      {useTokens(prefix).map((token) => (
        <div key={token.path} className="fd-row">
          <div className={className} style={sample(`var(${token.cssVar})`)} />
          <TokenInfo token={token} />
        </div>
      ))}
    </div>
  );
}
