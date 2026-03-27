'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createTransaction, updateItemStatus } from '@/lib/db'
import { Item } from '@/types/item'

const CHANNELS = ['Cardmarket', 'eBay', 'Local / in-person', 'Facebook Marketplace', 'Vinted', 'Other']

interface Props { item: Item }

export default function SaleForm({ item }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [form, setForm]       = useState({
    sale_price: '',
    sale_date: new Date().toISOString().split('T')[0],
    sales_channel: '',
    notes: '',
  })

  const set = (key: string, value: string) => setForm(f => ({ ...f, [key]: value }))

  async function handleSubmit() {
    const price = parseFloat(form.sale_price)
    if (isNaN(price) || price < 0) { setError('Enter a valid sale price.'); return }
    if (item.status === 'sold') { setError('This card has already been sold.'); return }

    setLoading(true)
    setError('')
    try {
      await createTransaction({
        item_id: item.id,
        transaction_type: 'sale',
        amount: price,
        transaction_date: form.sale_date ? new Date(form.sale_date).toISOString() : new Date().toISOString(),
        sales_channel: form.sales_channel || null,
        notes: form.notes.trim() || null,
      })
      await updateItemStatus(item.id, 'sold')
      router.push(`/items/${item.item_code}`)
      router.refresh()
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
      setLoading(false)
    }
  }

  const input = 'w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-red-400 bg-white'
  const label = 'block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1'

  return (
    <div>
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label className={label}>Sale price (€) *</label>
          <input
            className={input} type="number" min="0" step="0.01"
            value={form.sale_price} onChange={e => set('sale_price', e.target.value)}
            placeholder="0.00" autoFocus
          />
        </div>
        <div>
          <label className={label}>Sale date</label>
          <input className={input} type="date" value={form.sale_date} onChange={e => set('sale_date', e.target.value)} />
        </div>
        <div>
          <label className={label}>Sales channel</label>
          <select className={input} value={form.sales_channel} onChange={e => set('sales_channel', e.target.value)}>
            <option value="">Select…</option>
            {CHANNELS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-span-2">
          <label className={label}>Notes</label>
          <input className={input} value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Optional…" />
        </div>
      </div>

      <div className="flex gap-2 mt-5">
        <button onClick={() => router.back()} className="flex-1 border border-gray-200 rounded-lg py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50">
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 bg-red-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-red-700 disabled:opacity-60"
        >
          {loading ? 'Saving…' : 'Confirm sale'}
        </button>
      </div>
    </div>
  )
}
