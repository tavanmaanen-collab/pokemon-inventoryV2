'use client'
import { useEffect, useState } from 'react'
import { searchItems, getAllTransactions } from '@/lib/db'
import { Item } from '@/types/item'
import { Transaction } from '@/types/transaction'

import ExportButton from '@/components/ExportButton'
import SearchBar from '@/components/SearchBar'
import ItemsTable from '@/components/ItemsTable'

export default function SalesPage() {
  const [items, setItems]             = useState<Item[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [query, setQuery]             = useState('')
  const [loading, setLoading]         = useState(true)

  useEffect(() => {
    setLoading(true)
    Promise.all([searchItems(query, 'sold'), getAllTransactions()])
      .then(([i, t]) => { setItems(i); setTransactions(t) })
      .finally(() => setLoading(false))
  }, [query])

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-xl font-semibold">Sold cards</h1>
        <p className="text-sm text-gray-400 mt-0.5">{loading ? '…' : `${items.length} card${items.length === 1 ? '' : 's'} sold`}</p>
      </div>
      <ExportButton />
<SearchBar value={query} onChange={setQuery} placeholder="Search sold cards…" />
      {loading
        ? <div className="text-center py-10 text-gray-400 text-sm">Loading…</div>
        : <ItemsTable items={items} transactions={transactions} emptyMessage="No cards sold yet" />
      }
    </div>
  )
}
