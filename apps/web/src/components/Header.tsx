import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b-2 border-dashed border-slate-400 shadow-doodle">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-slate-900 text-lg inline-flex items-center gap-2 hover:rotate-1 transition">
          <span>📦✨</span>
          <span>Pointlesshipping</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-slate-800">
          <Link href="/catalog" className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 hover:-rotate-1 hover:scale-105 transition">
            <span>🛍️</span> <span>Catalog</span>
          </Link>
          <Link href="/random-items" className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 hover:rotate-1 hover:scale-105 transition">
            <span>🎲</span> <span>Random</span>
          </Link>
          <Link href="/packaging" className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 hover:-rotate-1 hover:scale-105 transition">
            <span>📦</span> <span>Packaging</span>
          </Link>
          <Link href="/returns" className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 hover:rotate-1 hover:scale-105 transition">
            <span>🔁</span> <span>Returns</span>
          </Link>
          <Link href="/builder" className="inline-flex items-center gap-1 rounded-full border-2 border-dashed border-slate-400 bg-white px-3 py-1 hover:-rotate-1 hover:scale-105 transition">
            <span>🧪</span> <span>Mystery Box</span>
          </Link>
          <Link href="/about" className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 hover:rotate-1 hover:scale-105 transition">
            <span>❓</span> <span>About</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
