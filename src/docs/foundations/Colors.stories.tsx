import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section, TokenList, useTokens } from './parts';

const meta = {
  title: 'Fundamentos/Colores',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Ramp({ name }: { name: string }) {
  return (
    <div className="fd-ramp">
      {useTokens(`primitive.color.${name}`).map((token) => (
        <div key={token.path}>
          <div className="fd-swatch" style={{ background: `var(${token.cssVar})` }} />
          <p className="fd-name">{token.path.split('.').at(-1)}</p>
          <p className="fd-meta">{token.value}</p>
        </div>
      ))}
    </div>
  );
}

const swatch = (variable: string) => ({ background: variable });

export const Semantic: Story = {
  name: 'Semánticos',
  render: () => (
    <>
      <Section title="Fondos"><TokenList prefix="color.background" className="fd-swatch" sample={swatch} /></Section>
      <Section title="Textos"><TokenList prefix="color.text" className="fd-swatch" sample={swatch} /></Section>
      <Section title="Bordes"><TokenList prefix="color.border" className="fd-swatch" sample={swatch} /></Section>
      <Section title="Acciones"><TokenList prefix="color.action" className="fd-swatch" sample={swatch} /></Section>
    </>
  ),
};

export const Primitives: Story = {
  name: 'Primitivos',
  render: () => (
    <>
      <Section title="Acento"><Ramp name="accent" /></Section>
      <Section title="Neutros"><Ramp name="neutral" /></Section>
      <Section title="Rojo"><Ramp name="red" /></Section>
    </>
  ),
};
