import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section, useTokens } from './parts';

const meta = {
  title: 'Fundamentos/Tipografía',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const styles = [
  { name: 'heading.lg', weight: 'heading', sample: 'Nueva colección' },
  { name: 'heading.md', weight: 'heading', sample: 'Productos destacados' },
  { name: 'heading.sm', weight: 'heading', sample: 'Resumen del pedido' },
  { name: 'body', weight: 'body', sample: 'Recibilo en tu casa o retiralo en el punto más cercano.' },
  { name: 'label.md', weight: 'label', sample: 'Agregar al carrito' },
  { name: 'label.sm', weight: 'label', sample: 'Editar producto' },
];

function Styles() {
  const tokens = useTokens('text');
  return (
    <div className="fd-list">
      {styles.map(({ name, weight, sample }) => {
        const size = tokens.find((token) => token.path === `text.${name}.size`);
        const line = tokens.find((token) => token.path === `text.${name}.line-height`);
        if (!size || !line) throw new Error(`Falta el estilo de texto ${name}`);
        return (
          <div key={name}>
            <p
              className="fd-type"
              style={{
                fontSize: `var(${size.cssVar})`,
                lineHeight: `var(${line.cssVar})`,
                fontWeight: `var(--momo-font-weight-${weight})`,
              }}
            >
              {sample}
            </p>
            <p className="fd-meta">
              text.{name} · {size.value} / {line.value} · {weight}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export const Styled: Story = {
  name: 'Estilos de texto',
  render: () => <Section title="Estilos de texto"><Styles /></Section>,
};
