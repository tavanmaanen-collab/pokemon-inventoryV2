import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getItemByCode } from '@/lib/db'
import PrintLabelView from '@/components/PrintLabelView'

interface Props { params: { itemCode: string } }

export default async function LabelPage({ params }: Props) {
  const item = await getItemByCode(params.itemCode)
  if (!item) notFound()

  return (
    <div>
      <div className="flex items-center gap-3 mb-5 print:hidden">
        <Link href={`/items/${item.item_code}`} className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-50">← Back</Link>
        <h1 className="text-xl font-semibold">Print label</h1>
      </div>
      <PrintLabelView item={item} />
    </div>
  )
}
