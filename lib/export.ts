export type SaleRecord = {
  transaction_date: string
  item_code: string
  name: string
  set_name?: string
  card_number?: string
  purchase_price?: number
  sale_price?: number
  profit?: number
  sales_channel?: string
  notes?: string
}

export function salesToCSV(records: SaleRecord[]): string {
  const headers = [
    "transaction_date",
    "item_code",
    "name",
    "set_name",
    "card_number",
    "purchase_price",
    "sale_price",
    "profit",
    "sales_channel",
    "notes"
  ]

  const rows = records.map((r) => [
    r.transaction_date ?? "",
    r.item_code ?? "",
    r.name ?? "",
    r.set_name ?? "",
    r.card_number ?? "",
    r.purchase_price ?? "",
    r.sale_price ?? "",
    r.profit ?? "",
    r.sales_channel ?? "",
    r.notes ?? ""
  ])

  const csv = [
    headers.join(","),
    ...rows.map((row) =>
      row
        .map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        )
        .join(",")
    )
  ].join("\n")

  return csv
}