import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-dashed border-slate-400 bg-white/80 shadow-doodle">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-slate-600">
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <h3 className="font-bold text-slate-900 inline-flex items-center gap-2">🎉 Pointlesshipping</h3>
            <p className="mt-2 max-w-xs">We ship nonsense with care. Side effects may include giggles and glitter in unexpected places.</p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 inline-flex items-center gap-2">🧭 Explore</h4>
            <ul className="mt-2 space-y-1">
              <li><Link className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 hover:-rotate-1 hover:scale-105 transition" href="/random-items">🎲 Random Items</Link></li>
              <li><Link className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 hover:rotate-1 hover:scale-105 transition" href="/packaging">📦 Packaging</Link></li>
              <li><Link className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 hover:-rotate-1 hover:scale-105 transition" href="/returns">🔁 Random Returns</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 inline-flex items-center gap-2">⚖️ Legally Pointless</h4>
            <ul className="mt-2 space-y-1">
              <li><span>Refund Policy: Absolutely Maybe</span></li>
              <li><span>Support: carrier pigeon preferred</span></li>
              <li><span>© {new Date().getFullYear()} Pointlesshipping</span></li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">This website is a certified nonsense zone. Proceed with whimsy. ✨</p>
      </div>
    </footer>
  )
}
