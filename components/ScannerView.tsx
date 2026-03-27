'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ScannerView() {
  const router   = useRouter()
  const scanRef  = useRef<HTMLDivElement>(null)
  const [active, setActive]   = useState(false)
  const [error, setError]     = useState('')
  const [manual, setManual]   = useState('')
  const scannerRef = useRef<unknown>(null)

  async function startScanner() {
    setError('')
    try {
      // Dynamically import to avoid SSR issues
      const { Html5Qrcode } = await import('html5-qrcode')
      const scanner = new Html5Qrcode('qr-reader')
      scannerRef.current = scanner
      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText: string) => {
          stopScanner()
          const code = decodedText.trim().toUpperCase()
          router.push(`/items/${code}`)
        },
        () => { /* scan attempt, ignore */ }
      )
      setActive(true)
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e)
      if (msg.includes('permission') || msg.includes('NotAllowed')) {
        setError('Camera permission denied. Please allow camera access and try again.')
      } else {
        setError('Could not start scanner: ' + msg)
      }
    }
  }

  async function stopScanner() {
    if (scannerRef.current) {
      try {
        const { Html5Qrcode } = await import('html5-qrcode')
        const s = scannerRef.current as InstanceType<typeof Html5Qrcode>
        await s.stop()
        s.clear()
      } catch { /* ignore cleanup errors */ }
      scannerRef.current = null
    }
    setActive(false)
  }

  useEffect(() => () => { stopScanner() }, [])

  function handleManual() {
    const code = manual.trim().toUpperCase()
    if (!code) return
    router.push(`/items/${code}`)
  }

  return (
    <div>
      {/* Camera viewfinder */}
      <div
        id="qr-reader"
        ref={scanRef}
        className={`rounded-xl overflow-hidden bg-gray-900 ${active ? '' : 'hidden'}`}
        style={{ minHeight: 300 }}
      />

      {!active && (
        <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl p-10 text-center">
          <div className="text-5xl mb-3">⬡</div>
          <p className="font-medium text-gray-700 mb-1">QR Scanner</p>
          <p className="text-sm text-gray-400 mb-5">Point your camera at a card label to look it up instantly</p>
          <button
            onClick={startScanner}
            className="bg-red-600 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-red-700 transition-colors"
          >
            Open camera
          </button>
        </div>
      )}

      {active && (
        <div className="mt-3 text-center">
          <button onClick={stopScanner} className="text-sm text-gray-500 underline">Stop scanner</button>
        </div>
      )}

      {error && (
        <div className="mt-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      {/* Manual entry fallback */}
      <div className="mt-6">
        <p className="text-xs text-gray-400 text-center mb-3">— or enter item code manually —</p>
        <div className="flex gap-2">
          <input
            type="text"
            value={manual}
            onChange={e => setManual(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleManual()}
            placeholder="PKM-000001"
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono uppercase outline-none focus:border-red-400"
          />
          <button
            onClick={handleManual}
            className="bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Look up
          </button>
        </div>
      </div>
    </div>
  )
}
