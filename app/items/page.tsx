'use client'
import { useEffect, useState } from 'react'
import { searchItems } from '@/lib/db'
import { Item } from '@/types/item'
import SearchBar from '@/components/SearchBar'
import ItemsTable from '@/components/ItemsTable'

export default function InventoryPage() {
  const [items, setItems]   = useState<Item[]>([])
  const [query, setQuery]   = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    searchItems(query, 'in_stock')
      .then(setItems)
      .finally(() => setLoading(false))
  }, [query])

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-xl font-semibold">Inventory</h1>
        <p className="text-sm text-gray-400 mt-0.5">{loading ? '…' : `${items.length} card${items.length === 1 ? '' : 's'} in stock`}</p>
      </div>
      <SearchBar value={query} onChange={setQuery} placeholder="Search by name, set, card number, ID…" />
      {loading
        ? <div className="text-center py-10 text-gray-400 text-sm">Loading…</div>
        : <ItemsTable items={items} emptyMessage="No cards in stock" />
      }
    </div>
  )
}
