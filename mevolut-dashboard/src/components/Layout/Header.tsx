type HeaderProps = { onMenuClick: () => void }

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg-main)] py-3 px-6 md:pl-[calc(60px+24px)] lg:pl-[calc(180px+24px)]"
      style={{ paddingBlock: '12px', paddingInline: '24px' }}
    >
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-[6px] p-2 text-[var(--color-text-primary)] hover:bg-[var(--color-bg-elevated)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] md:hidden"
        aria-label="Open menu"
      >
        ☰
      </button>
      <h1 className="text-sm font-semibold text-[var(--color-text-primary)] md:text-base">
        Dashboard
      </h1>
      <div className="flex items-center gap-2">
        <span className="text-xs text-[var(--color-text-secondary)] sm:text-sm">
          Welcome back
        </span>
      </div>
    </header>
  )
}
