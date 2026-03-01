import { type ReactNode } from 'react'

const statusStyles: Record<string, string> = {
  success: 'bg-[var(--color-status-success)] text-white',
  failed: 'bg-[var(--color-status-failed)] text-white',
  processing: 'bg-[var(--color-status-processing)] text-white',
  pending: 'bg-[var(--color-status-pending)] text-white',
  default: 'bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)]',
}

type BadgeProps = { status?: keyof typeof statusStyles; children: ReactNode }

export function Badge({ status = 'default', children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[4px] px-2 py-1 text-xs font-semibold ${statusStyles[status] ?? statusStyles.default}`}
    >
      {children}
    </span>
  )
}
