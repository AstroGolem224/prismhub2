import { Badge } from './Badge'

type Status = 'success' | 'failed' | 'processing' | 'pending'

type Transaction = {
  id: string
  description: string
  amount: string
  date: string
  status: Status
}

const rows: Transaction[] = [
  { id: '1', description: 'Salary credit', amount: '+ €4,200.00', date: '28 Feb 2025', status: 'success' },
  { id: '2', description: 'Netflix subscription', amount: '- €12.99', date: '27 Feb 2025', status: 'success' },
  { id: '3', description: 'Wire transfer to John', amount: '- €350.00', date: '26 Feb 2025', status: 'processing' },
  { id: '4', description: 'Refund — Online store', amount: '+ €89.50', date: '25 Feb 2025', status: 'success' },
  { id: '5', description: 'Card payment failed', amount: '- €45.00', date: '24 Feb 2025', status: 'failed' },
]

export function TransactionTable() {
  return (
    <div className="overflow-x-auto rounded-[12px] border border-[var(--color-border)] bg-[var(--color-bg-card)]">
      <div className="p-4">
        <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">Recent transactions</h2>
        <p className="mt-1 text-xs text-[var(--color-text-secondary)]">Last 30 days</p>
      </div>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[var(--color-bg-main)]/50">
            <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--color-text-secondary)]">
              Description
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-[var(--color-text-secondary)]">
              Amount
            </th>
            <th className="hidden px-4 py-3 text-left text-xs font-semibold text-[var(--color-text-secondary)] md:table-cell">
              Date
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--color-text-secondary)]">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className="border-t border-[var(--color-border)] transition-colors hover:bg-[var(--color-primary)]/5"
              style={{ padding: '12px 16px' }}
            >
              <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                {row.description}
              </td>
              <td className="px-4 py-3 text-right text-[var(--color-text-primary)]">{row.amount}</td>
              <td className="hidden px-4 py-3 text-[var(--color-text-secondary)] md:table-cell">
                {row.date}
              </td>
              <td className="px-4 py-3">
                <Badge status={row.status}>
                  {row.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
