"use client"

import { salesToCSV } from "@/lib/export"
import {supabase} from "@/lib/supabase"

export default function ExportButton() {
  const handleExport = async () => {

    const { data, error } = await supabase
      .from("transactions")
      .select(`
        transaction_date,
        amount,
        sales_channel,
        notes,
        items (
          item_code,
          name,
          set_name,
          card_number,
          purchase_price
        )
      `)
      .eq("transaction_type", "sale")

    if (error) {
      console.error("Export failed:", error)
      return
    }

    const records = data.map((t: any) => ({
      transaction_date: t.transaction_date,
      item_code: t.items?.item_code,
      name: t.items?.name,
      set_name: t.items?.set_name,
      card_number: t.items?.card_number,
      purchase_price: t.items?.purchase_price,
      sale_price: t.amount,
      profit: t.amount - (t.items?.purchase_price ?? 0),
      sales_channel: t.sales_channel,
      notes: t.notes
    }))

    const csv = salesToCSV(records)

    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)

    const a = document.createElement("a")
    a.href = url
    a.download = "sales-export.csv"
    a.click()

    URL.revokeObjectURL(url)
  }

  return (
    <button
      onClick={handleExport}
      className="px-4 py-2 bg-blue-600 text-white rounded"
    >
      Export sales CSV
    </button>
  )
}