/* Simple bar chart – accent (#ccff00) for primary series only */

const data = [
  { label: 'Mon', value: 65 },
  { label: 'Tue', value: 90 },
  { label: 'Wed', value: 45 },
  { label: 'Thu', value: 78 },
  { label: 'Fri', value: 120 },
  { label: 'Sat', value: 85 },
  { label: 'Sun', value: 95 },
]
const max = Math.max(...data.map((d) => d.value))

export function ChartCard() {
  return (
    <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 transition-all duration-[250ms] ease-out">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">Spending overview</h2>
        <p className="mt-1 text-xs text-[var(--color-text-secondary)]">Weekly</p>
      </div>
      <div className="flex items-end justify-between gap-2" style={{ minHeight: '120px' }}>
        {data.map((d) => (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-1">
            <div
              className="w-full max-w-[32px] rounded-t transition-all duration-[250ms] ease-out"
              style={{
                height: `${(d.value / max) * 100}%`,
                minHeight: '8px',
                background: 'var(--color-accent)',
              }}
              role="img"
              aria-label={`${d.label}: ${d.value}`}
            />
            <span className="text-xs font-medium text-[var(--color-text-secondary)]">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
