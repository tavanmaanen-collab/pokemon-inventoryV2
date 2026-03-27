import { Transaction } from '@/types/transaction'
import { formatCurrency } from '@/lib/calculations'

interface Props {
  transactions: Transaction[]
}

export default function TransactionList({ transactions }: Props) {
  if (!transactions.length) {
    return <p className="text-sm text-gray-400 py-3">No transactions yet.</p>
  }

  return (
    <div className="divide-y divide-gray-100">
      {transactions.map(tx => (
        <div key={tx.id} className="flex items-center justify-between py-2.5">
          <div>
            <p className={`text-sm font-medium ${
              tx.transaction_type === 'sale' ? 'text-green-600' : 'text-blue-600'
            }`}>
              {tx.transaction_type === 'sale' ? 'Sale' : 'Purchase'}
              {tx.sales_channel ? ` · ${tx.sales_channel}` : ''}
            </p>
            <p className="text-xs text-gray-400">
              {new Date(tx.transaction_date).toLocaleDateString('nl-NL')}
              {tx.notes ? ` · ${tx.notes}` : ''}
            </p>
          </div>
          <span className="text-sm font-mono font-medium">
            {tx.amount != null ? formatCurrency(tx.amount) : '—'}
          </span>
        </div>
      ))}
    </div>
  )
}
