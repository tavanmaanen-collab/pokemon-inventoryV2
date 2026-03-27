import Link from 'next/link'
import { getItems, getAllTransactions } from '@/lib/db'
import {
  calcInventoryValue, calcTotalRevenue, calcTotalProfit, formatCurrency
} from '@/lib/calculations'
import StatsCards from '@/components/StatsCards'
import ItemsTable from '@/components/ItemsTable'

export const revalidate = 0

export default async function DashboardPage() {
  const [items, transactions] = await Promise.all([getItems(), getAllTransactions()])

  const inStock = items.filter(i => i.status === 'in_stock')
  const sold    = items.filter(i => i.status === 'sold')
  const recent  = [...items].slice(0, 6)
  const totalSpent = items.reduce((s, i) => s + (i.purchase_price ?? 0), 0)

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <Link
          href="/items/new"
          className="bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          + Register card
        </Link>
      </div>

      <StatsCards
        inStock={inStock.length}
        sold={sold.length}
        inventoryValue={calcInventoryValue(items)}
        totalRevenue={calcTotalRevenue(transactions)}
        totalProfit={calcTotalProfit(items, transactions)}
        totalSpent={totalSpent}
      />

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Link href="/items/new" className="flex items-center gap-3 bg-red-600 text-white rounded-xl p-4 hover:bg-red-700 transition-colors">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-lg font-bold">+</div>
          <div>
            <p className="text-sm font-medium">Register card</p>
            <p className="text-xs opacity-75">Add new inventory</p>
          </div>
        </Link>
        <Link href="/scan" className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:bg-gray-50 transition-colors">
          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-base">⬡</div>
          <div>
            <p className="text-sm font-medium text-gray-900">Scan QR code</p>
            <p className="text-xs text-gray-400">Sell or view card</p>
          </div>
        </Link>
      </div>

      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wide">Recent cards</h2>
        <Link href="/items" className="text-xs text-blue-600 hover:underline">View all →</Link>
      </div>
      <ItemsTable items={recent} transactions={transactions} emptyMessage="No cards yet. Register your first card!" />
    </div>
  )
}
