import { useState } from 'react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '◉' },
  { id: 'transactions', label: 'Transactions', icon: '→' },
  { id: 'cards', label: 'Cards', icon: '◆' },
  { id: 'analytics', label: 'Analytics', icon: '▣' },
]

type SidebarProps = { isOpen: boolean; onToggle: () => void }

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const [activeId, setActiveId] = useState('dashboard')

  return (
    <aside
      className={`
        fixed left-0 top-0 z-40 flex h-full flex-col border-r border-[var(--color-border)]
        bg-[var(--color-bg-main)] py-4 transition-[width,transform] duration-[250ms] ease-out
        w-0 -translate-x-full
        ${isOpen ? 'translate-x-0 w-[180px]' : ''}
        md:translate-x-0 md:w-[60px] md:items-center md:py-3
        lg:w-[180px] lg:items-stretch lg:px-4 lg:py-4
      `}
      aria-label="Main navigation"
    >
      <div className="flex h-14 items-center justify-between px-4 lg:px-0">
        <span className="text-lg font-semibold text-[var(--color-text-primary)]">
          <span className="hidden lg:inline">Mevolut</span>
          <span className="lg:hidden">M</span>
        </span>
        <button
          type="button"
          onClick={onToggle}
          className="rounded-[6px] p-2 text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-bg-elevated)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] md:block"
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
      </div>
      <nav className="mt-4 flex flex-col gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={`
              flex items-center gap-3 rounded-[8px] px-3 py-2 text-left text-sm font-medium transition-colors duration-[250ms] ease-out
              ${activeId === item.id
                ? 'border-l-4 border-[var(--color-primary)] bg-[var(--color-bg-card)] pl-[calc(12px-4px)] text-[var(--color-text-primary)]'
                : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]'}
            `}
          >
            <span className="text-base" aria-hidden>{item.icon}</span>
            <span className="hidden lg:inline">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
