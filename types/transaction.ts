export type TransactionType = 'incoming' | 'sale'

export interface Transaction {
  id: string
  item_id: string
  transaction_type: TransactionType
  amount: number | null
  transaction_date: string
  sales_channel: string | null
  notes: string | null
  created_at: string
}
