'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const tabs = [
  { href: '/',       label: 'Dashboard' },
  { href: '/items',  label: 'Stock'     },
  { href: '/sales',  label: 'Sold'      },
  { href: '/scan',   label: '⬡ Scan'   },
]

export default function Nav() {
  const path = usePathname()
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 flex items-center px-3 gap-1 print:hidden">
      <Link href="/" className="text-sm font-semibold text-red-600 pr-3 mr-2 border-r border-gray-200 py-3 whitespace-nowrap">
        ⬡ PokéInv
      </Link>
      {tabs.map(t => (
        <Link
          key={t.href}
          href={t.href}
          className={`px-3 py-3 text-sm border-b-2 -mb-px whitespace-nowrap transition-colors ${
            path === t.href
              ? 'border-red-600 text-gray-900 font-medium'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          {t.label}
        </Link>
      ))}
      <div className="ml-auto">
        <Link
          href="/items/new"
          className="inline-flex items-center gap-1.5 bg-red-600 text-white text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-700 transition-colors"
        >
          + Register card
        </Link>
      </div>
    </nav>
  )
}
