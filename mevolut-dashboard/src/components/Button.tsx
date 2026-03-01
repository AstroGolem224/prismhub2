import { type ButtonHTMLAttributes, type ReactNode } from 'react'

type Variant = 'accent' | 'primary' | 'secondary' | 'icon'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  children: ReactNode
}

const base =
  'inline-flex items-center justify-center font-semibold transition-all duration-[250ms] ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:opacity-50'

const variants: Record<Variant, string> = {
  accent:
    'rounded-[8px] bg-[var(--color-accent)] px-4 py-2.5 text-[13px] text-black hover:bg-[var(--color-accent-hover)]',
  primary:
    'rounded-[8px] bg-[var(--color-primary)] px-4 py-2.5 text-sm text-black hover:bg-[var(--color-primary-hover)]',
  secondary:
    'rounded-[8px] border border-[var(--color-border)] bg-transparent px-4 py-2.5 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-border)]',
  icon: 'rounded-[6px] p-2 text-[var(--color-text-primary)] hover:bg-[var(--color-bg-elevated)]',
}

export function Button({ variant = 'secondary', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
