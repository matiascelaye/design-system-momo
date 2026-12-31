import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section, TokenList } from './parts';

const meta = {
  title: 'Fundamentos/Radios',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const radius = (variable: string) => ({ borderRadius: variable });

export const Semantic: Story = {
  name: 'Semánticos',
  render: () => (
    <Section title="Uso"><TokenList prefix="radius" className="fd-corner" sample={radius} /></Section>
  ),
};

export const Primitives: Story = {
  name: 'Primitivos',
  render: () => (
    <Section title="Escala de radios"><TokenList prefix="primitive.radius" className="fd-corner" sample={radius} /></Section>
  ),
};
