import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getItemByCode } from '@/lib/db'
import SaleForm from '@/components/SaleForm'

interface Props { params: { itemCode: string } }

export default async function SellPage({ params }: Props) {
  const item = await getItemByCode(params.itemCode)
  if (!item) notFound()

  if (item.status === 'sold') {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-3">✓</p>
        <p className="font-medium text-gray-700">This card has already been sold.</p>
        <Link href={`/items/${item.item_code}`} className="mt-4 inline-block text-sm text-blue-600 underline">
          View card detail
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <Link href={`/items/${item.item_code}`} className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-50">← Back</Link>
        <div>
          <h1 className="text-xl font-semibold">Register sale</h1>
          <p className="text-xs text-gray-400 font-mono">{item.name} · {item.item_code}</p>
        </div>
      </div>
      <SaleForm item={item} />
    </div>
  )
}
