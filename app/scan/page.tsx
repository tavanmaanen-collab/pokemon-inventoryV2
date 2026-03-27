import ScannerView from '@/components/ScannerView'

export default function ScanPage() {
  return (
    <div>
      <div className="mb-5">
        <h1 className="text-xl font-semibold">QR Scanner</h1>
        <p className="text-sm text-gray-400 mt-0.5">Scan a card label to view details or register a sale</p>
      </div>
      <ScannerView />
    </div>
  )
}
