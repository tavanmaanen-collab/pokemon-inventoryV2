import { supabase } from './supabase'

export async function generateItemCode(): Promise<string> {
  // Fetch the highest existing item number
  const { data, error } = await supabase
    .from('items')
    .select('item_code')
    .order('item_code', { ascending: false })
    .limit(1)

  if (error) throw error

  let nextNumber = 1
  if (data && data.length > 0) {
    const lastCode = data[0].item_code // e.g. "PKM-000042"
    const lastNumber = parseInt(lastCode.replace('PKM-', ''), 10)
    if (!isNaN(lastNumber)) nextNumber = lastNumber + 1
  }

  return `PKM-${String(nextNumber).padStart(6, '0')}`
}
