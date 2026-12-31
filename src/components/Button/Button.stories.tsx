import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';
import tokens from '../../styles/tokens.json';
import { Button, type ButtonSize, type ButtonVariant } from './Button';

const variants: ButtonVariant[] = ['primary', 'secondary', 'tonal', 'ghost', 'destructive'];
const sizes: ButtonSize[] = ['md', 'sm'];
const labels: Record<ButtonVariant, string> = {
  primary: 'Agregar al carrito',
  secondary: 'Ver detalle',
  tonal: 'Guardar borrador',
  ghost: 'Cancelar',
  destructive: 'Eliminar producto',
};

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Agregar al carrito', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    children: { control: 'text' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  name: 'Probar',
  args: { variant: 'primary', size: 'md', loading: false, disabled: false },
};

export const Variants: Story = {
  name: 'Variantes',
  render: () => (
    <div className="momo-story-row">
      {variants.map((variant) => (
        <Button key={variant} variant={variant}>
          {labels[variant]}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  name: 'Tamaños',
  render: () => (
    <div className="momo-story-row">
      {sizes.map((size) => (
        <Button key={size} size={size}>
          {size === 'md' ? 'Mediano' : 'Chico'}
        </Button>
      ))}
    </div>
  ),
};

export const WithIcon: Story = {
  name: 'Con ícono',
  render: () => (
    <div className="momo-story-row">
      {sizes.map((size) => (
        <Button key={size} size={size} variant="secondary">
          <svg
            aria-hidden="true"
            width="1em"
            height="1em"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M8 3v10M3 8h10" />
          </svg>
          Nuevo producto
        </Button>
      ))}
    </div>
  ),
};

export const States: Story = {
  name: 'Estados',
  render: () => (
    <div className="momo-story-stack">
      {variants.map((variant) => (
        <div key={variant} className="momo-story-row">
          <Button variant={variant}>{labels[variant]}</Button>
          <Button variant={variant} disabled>
            {labels[variant]}
          </Button>
          <Button variant={variant} loading>
            {labels[variant]}
          </Button>
        </div>
      ))}
    </div>
  ),
};

// Pruebas de comportamiento. No aparecen en el menú de Storybook.
const testOnly = ['!dev', '!autodocs'];

export const TestKeyboard: Story = {
  tags: testOnly,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole('button');
    await expect(button).toHaveAttribute('type', 'button');
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(getComputedStyle(button).outlineStyle).toBe('solid');
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const TestDisabled: Story = {
  tags: testOnly,
  args: { disabled: true, loading: true },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole('button');
    await expect(button).toBeDisabled();
    await expect(button).not.toHaveAttribute('aria-busy');
    await expect(button.querySelector('svg')).toBeNull();
    button.click();
    await userEvent.tab();
    await expect(button).not.toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

const onSubmit = fn((event: { preventDefault: () => void }) => event.preventDefault());

export const TestLoading: Story = {
  tags: testOnly,
  args: { type: 'submit' },
  render: (args) => (
    <form onSubmit={onSubmit}>
      <div className="momo-story-row">
        <Button {...args}>Guardar cambios</Button>
        <Button {...args} loading>
          Guardar cambios
        </Button>
      </div>
    </form>
  ),
  play: async ({ args, canvas }) => {
    onSubmit.mockClear();
    const [idle, busy] = canvas.getAllByRole('button', { name: 'Guardar cambios' });
    await expect(busy).toHaveAttribute('aria-busy', 'true');
    await expect(busy).toHaveAttribute('aria-disabled', 'true');
    await expect(busy!.offsetWidth).toBe(idle!.offsetWidth);

    busy!.focus();
    await expect(busy).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    busy!.click();
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(onSubmit).not.toHaveBeenCalled();

    idle!.click();
    await expect(args.onClick).toHaveBeenCalledOnce();
    await expect(onSubmit).toHaveBeenCalledOnce();
  },
};

export const TestTheme: Story = {
  tags: testOnly,
  render: () => (
    <div className="momo-story-row">
      {sizes.map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas, globals }) => {
    const expectedTheme = import.meta.env.VITE_EXPECTED_THEME;
    if (expectedTheme) await expect(globals.theme).toBe(expectedTheme);

    const expected = tokens[globals.theme as keyof typeof tokens];
    for (const size of sizes) {
      const style = getComputedStyle(canvas.getByRole('button', { name: size }));
      await expect(style.height).toBe(expected[`button.${size}.height`].value);
      await expect(style.paddingLeft).toBe(expected[`button.${size}.padding-inline`].value);
      await expect(style.fontSize).toBe(expected[`button.${size}.font-size`].value);
      await expect(style.lineHeight).toBe(expected[`button.${size}.line-height`].value);
      await expect(style.borderTopLeftRadius).toBe(expected['button.radius'].value);
      await expect(style.borderTopWidth).toBe(expected['button.border-width'].value);
      await expect(style.fontWeight).toBe(String(expected['button.font-weight'].value));
      await expect(style.fontFamily).toContain('Inter Variable');
    }
  },
};
