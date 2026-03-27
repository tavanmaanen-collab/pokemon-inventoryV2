import { Item } from '@/types/item'
import { Transaction } from '@/types/transaction'

export function calcProfit(item: Item, transactions: Transaction[]): number {
  const sale = transactions.find(
    (t) => t.item_id === item.id && t.transaction_type === 'sale'
  )
  if (!sale) return 0
  return (sale.amount ?? 0) - (item.purchase_price ?? 0)
}

export function calcTotalRevenue(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.transaction_type === 'sale')
    .reduce((sum, t) => sum + (t.amount ?? 0), 0)
}

export function calcInventoryValue(items: Item[]): number {
  return items
    .filter((i) => i.status === 'in_stock')
    .reduce((sum, i) => sum + (i.purchase_price ?? 0), 0)
}

export function calcTotalProfit(items: Item[], transactions: Transaction[]): number {
  return items
    .filter((i) => i.status === 'sold')
    .reduce((sum, item) => sum + calcProfit(item, transactions), 0)
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
  }).format(value)
}
