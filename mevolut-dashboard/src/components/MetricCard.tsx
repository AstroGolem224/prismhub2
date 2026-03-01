import { type ReactNode } from 'react'

type MetricCardProps = {
  title: string
  value: string
  subtitle?: string
  children?: ReactNode
}

export function MetricCard({ title, value, subtitle, children }: MetricCardProps) {
  return (
    <div
      className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 transition-all duration-[250ms] ease-out sm:p-3 md:p-4"
      style={{ padding: 'var(--spacing-card)' }}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)] sm:text-xs md:text-xs">
        {title}
      </p>
      <p className="mt-1 text-[28px] font-bold leading-tight text-[var(--color-text-primary)] sm:text-xl md:text-2xl lg:text-[28px]">
        {value}
      </p>
      {subtitle && (
        <p className="mt-1 text-xs text-[var(--color-text-secondary)]">{subtitle}</p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}
