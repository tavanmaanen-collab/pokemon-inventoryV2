import { formatCurrency } from '@/lib/calculations'

interface Props {
  inStock: number
  sold: number
  inventoryValue: number
  totalRevenue: number
  totalProfit: number
  totalSpent: number
}

export default function StatsCards(props: Props) {
  const cards = [
    { label: 'In stock',     value: props.inStock,         format: 'number', color: '' },
    { label: 'Sold',         value: props.sold,            format: 'number', color: 'text-red-600' },
    { label: 'Profit',       value: props.totalProfit,     format: 'currency', color: props.totalProfit >= 0 ? 'text-green-600' : 'text-red-600' },
    { label: 'Inv. value',   value: props.inventoryValue,  format: 'currency', color: '' },
    { label: 'Revenue',      value: props.totalRevenue,    format: 'currency', color: '' },
    { label: 'Spent',        value: props.totalSpent,      format: 'currency', color: '' },
  ]
  return (
    <div className="grid grid-cols-3 gap-2 mb-5">
      {cards.map(c => (
        <div key={c.label} className="bg-gray-50 rounded-xl p-3">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{c.label}</div>
          <div className={`text-xl font-semibold tabular-nums ${c.color}`}>
            {c.format === 'currency' ? formatCurrency(c.value as number) : c.value}
          </div>
        </div>
      ))}
    </div>
  )
}
