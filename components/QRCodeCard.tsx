'use client'
import { QRCodeSVG } from 'qrcode.react'

interface Props {
  value: string
  itemCode: string
  cardName?: string
  size?: number
}

export default function QRCodeCard({ value, itemCode, cardName, size = 140 }: Props) {
  return (
    <div className="flex flex-col items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl p-5">
      <div className="bg-white p-3 rounded-lg border border-gray-100">
        <QRCodeSVG value={value} size={size} level="M" />
      </div>
      <p className="font-mono text-base font-semibold tracking-widest text-gray-800">{itemCode}</p>
      {cardName && <p className="text-xs text-gray-400 text-center">{cardName}</p>}
    </div>
  )
}
