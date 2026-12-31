import type { ComponentProps, MouseEvent, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tonal' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md';

export type ButtonProps = Omit<
  ComponentProps<'button'>,
  'className' | 'style' | 'children' | 'aria-busy' | 'aria-disabled'
> & {
  /** Importancia o riesgo de la acción. */
  variant?: ButtonVariant;
  /** Tamaño del botón. */
  size?: ButtonSize;
  /** La acción está en curso: muestra un indicador y no responde. */
  loading?: boolean;
  /** La acción no está disponible. */
  disabled?: boolean;
  /** Texto del botón, con ícono opcional. */
  children: ReactNode;
};

const base = [
  'relative inline-flex cursor-pointer items-center justify-center text-center',
  'rounded-(--momo-button-radius)',
  'border-(length:--momo-button-border-width)',
  'font-(family-name:--momo-button-font-family)',
  'font-(weight:--momo-button-font-weight)',
  'focus-visible:outline-solid',
  'focus-visible:outline-(length:--momo-button-focus-width)',
  'focus-visible:outline-(color:--momo-button-focus-color)',
  'focus-visible:outline-offset-(--momo-button-focus-offset)',
  'disabled:cursor-not-allowed aria-busy:cursor-progress',
].join(' ');

// "enabled:not-aria-busy:hover" evita el cambio de color cuando no se puede usar.
const variants: Record<ButtonVariant, string> = {
  primary: [
    'bg-(--momo-button-primary-background-default)',
    'text-(color:--momo-button-primary-text-default)',
    'border-(color:--momo-button-primary-border-default)',
    'enabled:not-aria-busy:hover:bg-(--momo-button-primary-background-hover)',
    'enabled:not-aria-busy:hover:border-(color:--momo-button-primary-border-hover)',
    'disabled:bg-(--momo-button-primary-background-disabled)',
    'disabled:text-(color:--momo-button-primary-text-disabled)',
    'disabled:border-(color:--momo-button-primary-border-disabled)',
  ].join(' '),
  secondary: [
    'bg-(--momo-button-secondary-background-default)',
    'text-(color:--momo-button-secondary-text-default)',
    'border-(color:--momo-button-secondary-border-default)',
    'enabled:not-aria-busy:hover:bg-(--momo-button-secondary-background-hover)',
    'enabled:not-aria-busy:hover:border-(color:--momo-button-secondary-border-hover)',
    'disabled:bg-(--momo-button-secondary-background-disabled)',
    'disabled:text-(color:--momo-button-secondary-text-disabled)',
    'disabled:border-(color:--momo-button-secondary-border-disabled)',
  ].join(' '),
  tonal: [
    'bg-(--momo-button-tonal-background-default)',
    'text-(color:--momo-button-tonal-text-default)',
    'border-(color:--momo-button-tonal-border-default)',
    'enabled:not-aria-busy:hover:bg-(--momo-button-tonal-background-hover)',
    'enabled:not-aria-busy:hover:border-(color:--momo-button-tonal-border-hover)',
    'disabled:bg-(--momo-button-tonal-background-disabled)',
    'disabled:text-(color:--momo-button-tonal-text-disabled)',
    'disabled:border-(color:--momo-button-tonal-border-disabled)',
  ].join(' '),
  ghost: [
    'bg-(--momo-button-ghost-background-default)',
    'text-(color:--momo-button-ghost-text-default)',
    'border-(color:--momo-button-ghost-border-default)',
    'enabled:not-aria-busy:hover:bg-(--momo-button-ghost-background-hover)',
    'enabled:not-aria-busy:hover:border-(color:--momo-button-ghost-border-hover)',
    'disabled:bg-(--momo-button-ghost-background-disabled)',
    'disabled:text-(color:--momo-button-ghost-text-disabled)',
    'disabled:border-(color:--momo-button-ghost-border-disabled)',
  ].join(' '),
  destructive: [
    'bg-(--momo-button-destructive-background-default)',
    'text-(color:--momo-button-destructive-text-default)',
    'border-(color:--momo-button-destructive-border-default)',
    'enabled:not-aria-busy:hover:bg-(--momo-button-destructive-background-hover)',
    'enabled:not-aria-busy:hover:border-(color:--momo-button-destructive-border-hover)',
    'disabled:bg-(--momo-button-destructive-background-disabled)',
    'disabled:text-(color:--momo-button-destructive-text-disabled)',
    'disabled:border-(color:--momo-button-destructive-border-disabled)',
  ].join(' '),
};

const sizes: Record<ButtonSize, string> = {
  sm: [
    'min-h-(--momo-button-sm-height)',
    'px-(--momo-button-sm-padding-inline)',
    'text-(length:--momo-button-sm-font-size)',
    'leading-(--momo-button-sm-line-height)',
  ].join(' '),
  md: [
    'min-h-(--momo-button-md-height)',
    'px-(--momo-button-md-padding-inline)',
    'text-(length:--momo-button-md-font-size)',
    'leading-(--momo-button-md-line-height)',
  ].join(' '),
};

const spinnerSizes: Record<ButtonSize, string> = {
  sm: 'size-(--momo-button-sm-line-height)',
  md: 'size-(--momo-button-md-line-height)',
};

function Spinner({ size }: { size: ButtonSize }) {
  return (
    <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className={`animate-spin motion-reduce:animate-none ${spinnerSizes[size]}`}
      >
        <circle cx="12" cy="12" r="9" opacity="0.3" />
        <path d="M21 12a9 9 0 0 0-9-9" />
      </svg>
    </span>
  );
}

/** Ejecuta una acción. Reglas de uso en Button.contract.md. */
export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  children,
  ...props
}: ButtonProps) {
  const busy = loading && !disabled;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (busy) {
      // También evita que se envíe el formulario por segunda vez.
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      onClick={handleClick}
      className={`${base} ${variants[variant]} ${sizes[size]}`}
    >
      {busy && <Spinner size={size} />}
      <span
        className={`inline-flex items-center justify-center gap-(--momo-button-gap) ${busy ? 'opacity-0' : ''}`}
      >
        {children}
      </span>
    </button>
  );
}
