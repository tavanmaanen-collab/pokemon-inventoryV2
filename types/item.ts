export type ItemStatus = 'in_stock' | 'sold'

export interface Item {
  id: string
  item_code: string
  qr_value: string
  name: string
  set_name: string | null
  card_number: string | null
  condition: string | null
  language: string | null
  purchase_price: number | null
  estimated_value: number | null
  status: ItemStatus
  date_received: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface ItemWithTransactions extends Item {
  transactions: Transaction[]
}

// Re-export for convenience
export type { Transaction } from './transaction'
