'use client'
import { QRCodeSVG } from 'qrcode.react'
import { Item } from '@/types/item'

interface Props { item: Item }

export default function PrintLabelView({ item }: Props) {
  return (
    <div>
      <div className="text-center text-sm text-gray-400 mb-5 print:hidden">
        The label below will be printed. Use your browser's print dialog (Ctrl+P / ⌘+P).
      </div>

      <div id="print-area" className="flex justify-center">
        <div className="border-2 border-gray-800 rounded-xl p-5 inline-flex flex-col items-center gap-3 bg-white w-52">
          <div className="bg-white p-2 rounded-md">
            <QRCodeSVG value={item.qr_value} size={140} level="M" />
          </div>
          <p className="font-mono text-sm font-bold tracking-widest text-gray-900">{item.item_code}</p>
          <p className="text-xs text-gray-500 text-center leading-tight">{item.name}</p>
          {item.set_name && (
            <p className="text-xs text-gray-400 text-center">{item.set_name}{item.card_number ? ` · #${item.card_number}` : ''}</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex gap-3 justify-center print:hidden">
        <button
          onClick={() => window.print()}
          className="bg-red-600 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-red-700"
        >
          Print label
        </button>
      </div>
    </div>
  )
}
