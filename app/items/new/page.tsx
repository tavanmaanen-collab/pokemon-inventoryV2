import Link from 'next/link'
import ItemForm from '@/components/ItemForm'

export default function NewItemPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <Link href="/" className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-50">← Back</Link>
        <h1 className="text-xl font-semibold">Register card</h1>
      </div>
      <ItemForm />
    </div>
  )
}
