import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getItemByCode, getTransactionsByItemId } from '@/lib/db'
import { calcProfit, formatCurrency } from '@/lib/calculations'
import QRCodeCard from '@/components/QRCodeCard'
import TransactionList from '@/components/TransactionList'

export const revalidate = 0

interface Props { params: { itemCode: string } }

export default async function ItemDetailPage({ params }: Props) {
  const item = await getItemByCode(params.itemCode)
  if (!item) notFound()

  const transactions = await getTransactionsByItemId(item.id)
  const profit = calcProfit(item, transactions)

  const fields = [
    { label: 'Condition',       value: item.condition    ?? '—' },
    { label: 'Language',        value: item.language     ?? '—' },
    { label: 'Purchase price',  value: item.purchase_price  != null ? formatCurrency(item.purchase_price)  : '—' },
    { label: 'Estimated value', value: item.estimated_value != null ? formatCurrency(item.estimated_value) : '—' },
    { label: 'Date received',   value: item.date_received   ? new Date(item.date_received).toLocaleDateString('nl-NL') : '—' },
    { label: 'Status',          value: item.status === 'in_stock' ? 'In stock' : 'Sold' },
  ]
  if (item.notes) fields.push({ label: 'Notes', value: item.notes })

  return (
    <div>
      {/* Header */}
      <div className="flex items-start gap-3 mb-5">
        <Link href="/items" className="mt-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-50 shrink-0">←</Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-semibold truncate">{item.name}</h1>
          <p className="text-xs font-mono text-gray-400 mt-0.5">{item.item_code}</p>
        </div>
        <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full mt-1 ${
          item.status === 'sold' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'
        }`}>
          {item.status === 'sold' ? 'Sold' : 'In stock'}
        </span>
      </div>

      {/* QR code */}
      <div className="mb-5">
        <QRCodeCard value={item.qr_value} itemCode={item.item_code} cardName={item.name} />
        <div className="flex gap-2 mt-2">
          <Link
            href={`/items/${item.item_code}/label`}
            className="flex-1 text-center border border-gray-200 rounded-lg py-2 text-sm text-gray-600 hover:bg-gray-50"
          >
            Print label
          </Link>
        </div>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-2 gap-2 mb-5">
        {fields.map(f => (
          <div key={f.label} className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">{f.label}</p>
            <p className="text-sm font-medium">{f.value}</p>
          </div>
        ))}
      </div>

      {/* Transactions */}
      <div className="border border-gray-200 rounded-xl px-4 py-1 mb-5">
        <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wide py-2 border-b border-gray-100">Transactions</h2>
        <TransactionList transactions={transactions} />
      </div>

      {/* Actions */}
      {item.status === 'in_stock' ? (
        <Link
          href={`/items/${item.item_code}/sell`}
          className="block w-full text-center bg-red-600 text-white rounded-xl py-3 font-medium text-sm hover:bg-red-700"
        >
          Register sale
        </Link>
      ) : (
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-500">Profit on this card</p>
          <p className={`text-2xl font-semibold mt-1 ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(profit)}
          </p>
        </div>
      )}
    </div>
  )
}
