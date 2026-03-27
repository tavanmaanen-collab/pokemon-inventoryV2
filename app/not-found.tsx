import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <p className="text-5xl mb-4">🃏</p>
      <h2 className="text-lg font-semibold mb-2">Card not found</h2>
      <p className="text-sm text-gray-400 mb-6">No item matches that QR code or ID.</p>
      <Link href="/" className="bg-red-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-red-700">
        Back to dashboard
      </Link>
    </div>
  )
}
