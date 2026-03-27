import { supabase } from './supabase'
import { Item, ItemStatus } from '@/types/item'
import { Transaction } from '@/types/transaction'

// ── Items ──────────────────────────────────────────────

export async function getItems(status?: ItemStatus): Promise<Item[]> {
  let query = supabase.from('items').select('*').order('created_at', { ascending: false })
  if (status) query = query.eq('status', status)
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getItemByCode(itemCode: string): Promise<Item | null> {
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .eq('item_code', itemCode)
    .single()
  if (error && error.code !== 'PGRST116') throw error
  return data ?? null
}

export async function createItem(
  item: Omit<Item, 'id' | 'created_at' | 'updated_at'>
): Promise<Item> {
  const { data, error } = await supabase
    .from('items')
    .insert(item)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateItemStatus(id: string, status: ItemStatus): Promise<void> {
  const { error } = await supabase
    .from('items')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) throw error
}

export async function searchItems(query: string, status?: ItemStatus): Promise<Item[]> {
  let q = supabase
    .from('items')
    .select('*')
    .order('created_at', { ascending: false })

  if (status) q = q.eq('status', status)

  if (query) {
    q = q.or(
      `name.ilike.%${query}%,item_code.ilike.%${query}%,set_name.ilike.%${query}%,card_number.ilike.%${query}%`
    )
  }

  const { data, error } = await q
  if (error) throw error
  return data ?? []
}

// ── Transactions ───────────────────────────────────────

export async function getTransactionsByItemId(itemId: string): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('item_id', itemId)
    .order('created_at', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function getAllTransactions(): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createTransaction(
  tx: Omit<Transaction, 'id' | 'created_at'>
): Promise<Transaction> {
  const { data, error } = await supabase
    .from('transactions')
    .insert(tx)
    .select()
    .single()
  if (error) throw error
  return data
}
