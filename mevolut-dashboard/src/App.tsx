import { useState } from 'react'
import { Sidebar } from './components/Layout/Sidebar'
import { Header } from './components/Layout/Header'
import { MetricCard } from './components/MetricCard'
import { TransactionTable } from './components/TransactionTable'
import { ChartCard } from './components/ChartCard'
import { Button } from './components/Button'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[var(--color-bg-main)]">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen((o) => !o)} />
      <Header onMenuClick={() => setSidebarOpen(true)} />

      <main
        className="mx-auto min-h-[calc(100vh-56px)] px-3 py-4 md:pl-[60px] md:pr-4 lg:pl-[180px] lg:px-6 lg:py-6"
        style={{ maxWidth: '1440px' }}
      >
        <div className="grid gap-4 sm:gap-4 md:gap-4 lg:gap-6">
          {/* Metrics row */}
          <section className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <MetricCard
              title="Available balance"
              value="€12,450.00"
              subtitle="Current account"
            />
            <MetricCard
              title="Pending"
              value="€320.00"
              subtitle="2 transactions"
            />
            <MetricCard
              title="This month"
              value="€2,840"
              subtitle="Spent"
            />
          </section>

          {/* CTAs – accent lime only here */}
          <section className="flex flex-wrap gap-3">
            <Button variant="accent">Transfer</Button>
            <Button variant="accent">Request</Button>
            <Button variant="secondary">View all</Button>
            <Button variant="accent">Upgrade</Button>
          </section>

          {/* Two-column: Chart + Transactions */}
          <section className="grid gap-4 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <ChartCard />
            </div>
            <div className="lg:col-span-3">
              <TransactionTable />
            </div>
          </section>
        </div>
      </main>

      {/* Mobile overlay when sidebar open */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-black/50 sm:block"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
