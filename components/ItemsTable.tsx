import Link from 'next/link'
import { Item } from '@/types/item'
import { Transaction } from '@/types/transaction'
import { formatCurrency } from '@/lib/calculations'

interface Props {
  items: Item[]
  transactions?: Transaction[]
  emptyMessage?: string
}

export default function ItemsTable({ items, transactions = [], emptyMessage }: Props) {
  if (!items.length) {
    return (
      <div className="text-center py-12 text-gray-400">
        <div className="text-4xl mb-2">🃏</div>
        <p className="text-sm">{emptyMessage ?? 'No items found'}</p>
      </div>
    )
  }

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      {items.map((item, i) => {
        const saleTx = transactions.find(
          t => t.item_id === item.id && t.transaction_type === 'sale'
        )
        const displayPrice = saleTx
          ? formatCurrency(saleTx.amount ?? 0)
          : item.purchase_price != null
          ? formatCurrency(item.purchase_price)
          : '—'

        return (
          <Link
            key={item.id}
            href={`/items/${item.item_code}`}
            className={`flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
              i < items.length - 1 ? 'border-b border-gray-100' : ''
            }`}
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-gray-900 truncate">{item.name}</p>
              <p className="text-xs text-gray-400 font-mono mt-0.5">
                {item.item_code}
                {item.set_name ? ` · ${item.set_name}` : ''}
                {item.card_number ? ` #${item.card_number}` : ''}
              </p>
            </div>
            <span className="text-sm font-mono text-gray-500 shrink-0">{displayPrice}</span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${
              item.status === 'sold'
                ? 'bg-red-50 text-red-600'
                : 'bg-green-50 text-green-700'
            }`}>
              {item.status === 'sold' ? 'Sold' : 'In stock'}
            </span>
          </Link>
        )
      })}
    </div>
  )
}
