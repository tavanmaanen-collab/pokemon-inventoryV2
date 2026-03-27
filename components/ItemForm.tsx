'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createItem } from '@/lib/db'
import { createTransaction } from '@/lib/db'
import { generateItemCode } from '@/lib/item-code'

const CONDITIONS = ['Mint (M)', 'Near Mint (NM)', 'Excellent (EX)', 'Good (GD)', 'Light Played (LP)', 'Played (PL)', 'Poor (PR)']
const LANGUAGES  = ['English', 'Japanese', 'Dutch', 'German', 'French', 'Spanish', 'Italian', 'Korean']

export default function ItemForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const [form, setForm] = useState({
    name: '', set_name: '', card_number: '', condition: '',
    language: 'English', purchase_price: '', estimated_value: '',
    date_received: new Date().toISOString().split('T')[0], notes: '',
  })

  const set = (key: string, value: string) => setForm(f => ({ ...f, [key]: value }))

  async function handleSubmit() {
    if (!form.name.trim()) { setError('Card name is required.'); return }
    setLoading(true)
    setError('')
    try {
      const item_code = await generateItemCode()
      const item = await createItem({
        item_code,
        qr_value: item_code,
        name: form.name.trim(),
        set_name: form.set_name.trim() || null,
        card_number: form.card_number.trim() || null,
        condition: form.condition || null,
        language: form.language || null,
        purchase_price: form.purchase_price ? parseFloat(form.purchase_price) : null,
        estimated_value: form.estimated_value ? parseFloat(form.estimated_value) : null,
        status: 'in_stock',
        date_received: form.date_received || null,
        notes: form.notes.trim() || null,
      })
      await createTransaction({
        item_id: item.id,
        transaction_type: 'incoming',
        amount: item.purchase_price,
        transaction_date: new Date().toISOString(),
        sales_channel: null,
        notes: 'Initial purchase',
      })
      router.push(`/items/${item.item_code}`)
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
        {/* Name - full width */}
        <div className="col-span-2">
          <label className={label}>Card name *</label>
          <input className={input} value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Charizard VMAX" />
        </div>

        <div>
          <label className={label}>Set / Series</label>
          <input className={input} value={form.set_name} onChange={e => set('set_name', e.target.value)} placeholder="e.g. Shining Fates" />
        </div>
        <div>
          <label className={label}>Card number</label>
          <input className={input} value={form.card_number} onChange={e => set('card_number', e.target.value)} placeholder="e.g. 074/073" />
        </div>

        <div>
          <label className={label}>Condition</label>
          <select className={input} value={form.condition} onChange={e => set('condition', e.target.value)}>
            <option value="">Select…</option>
            {CONDITIONS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>Language</label>
          <select className={input} value={form.language} onChange={e => set('language', e.target.value)}>
            {LANGUAGES.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>

        <div>
          <label className={label}>Purchase price (€)</label>
          <input className={input} type="number" min="0" step="0.01" value={form.purchase_price} onChange={e => set('purchase_price', e.target.value)} placeholder="0.00" />
        </div>
        <div>
          <label className={label}>Estimated value (€)</label>
          <input className={input} type="number" min="0" step="0.01" value={form.estimated_value} onChange={e => set('estimated_value', e.target.value)} placeholder="0.00" />
        </div>

        <div>
          <label className={label}>Date received</label>
          <input className={input} type="date" value={form.date_received} onChange={e => set('date_received', e.target.value)} />
        </div>

        <div className="col-span-2">
          <label className={label}>Notes</label>
          <input className={input} value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Optional notes…" />
        </div>
      </div>

      <div className="flex gap-2 mt-5">
        <button onClick={() => router.back()} className="flex-1 border border-gray-200 rounded-lg py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 bg-red-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-60"
        >
          {loading ? 'Registering…' : 'Register & generate QR'}
        </button>
      </div>
    </div>
  )
}
