import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section, TokenList } from './parts';

const meta = {
  title: 'Fundamentos/Espaciado',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const width = (variable: string) => ({ width: variable });

export const Semantic: Story = {
  name: 'Semánticos',
  render: () => (
    <>
      <Section title="Dentro de controles"><TokenList prefix="space.control" className="fd-bar" sample={width} /></Section>
      <Section title="Entre elementos"><TokenList prefix="space.stack" className="fd-bar" sample={width} /></Section>
      <Section title="Alto de controles"><TokenList prefix="size.control" className="fd-bar" sample={width} /></Section>
    </>
  ),
};

export const Primitives: Story = {
  name: 'Primitivos',
  render: () => (
    <Section title="Escala de espaciado"><TokenList prefix="primitive.space" className="fd-bar" sample={width} /></Section>
  ),
};
