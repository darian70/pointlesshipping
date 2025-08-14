import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="py-12">
      <section className="relative overflow-hidden rounded-3xl border-2 border-dashed border-slate-400 bg-white p-10 shadow-doodle">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[rgb(var(--color-accent))]/10 blur-3xl" />
        <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700">
          <span className="inline-block h-2 w-2 rounded-full bg-[rgb(var(--color-accent))]"></span>
          Certified Nonsense Vendor
        </p>
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl inline-flex items-center gap-3">
          <span>📦✨</span>
          <span>Pointlesshipping</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-700">
          A store for wildly unnecessary items and questionably useful packing fillers. Send a box of mild chaos to your friends.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/catalog" className="rounded-xl bg-[rgb(var(--color-accent))] px-5 py-3 font-semibold text-white shadow pop hover:opacity-95">
            Shop the Catalog
          </Link>
          <Link href="/builder" className="rounded-xl border-2 border-dashed border-slate-400 bg-white px-5 py-3 font-semibold text-slate-900 hover:-rotate-1 hover:scale-105 transition">
            Randomize My Box
          </Link>
        </div>
      </section>

      <section className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-2xl dashed-card bg-white p-6 hover:-rotate-1 transition">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-[rgb(var(--color-accent))]">
              {f.emoji}
            </div>
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-1 text-slate-700">{f.desc}</p>
          </div>
        ))}
      </section>

      <section className="mt-16 rounded-2xl border-2 border-dashed border-slate-400 bg-white p-6 shadow-doodle">
        <h2 className="text-2xl font-bold inline-flex items-center gap-2">🌀 Choose Your Chaos</h2>
        <p className="mt-1 text-slate-700">Three perfectly unreasonable adventures. Pick one. Or all.</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Link href="/random-items" className="group hover:-rotate-1 transition">
            <div className="overflow-hidden rounded-xl border-2 border-dashed border-slate-400">
              <img src="https://images.unsplash.com/photo-1616627456042-26a9dbabbd0c?q=80&w=1200&auto=format&fit=crop" alt="Random Items" className="aspect-video w-full object-cover transition group-hover:scale-105" />
            </div>
            <div className="mt-3">
              <h3 className="font-semibold inline-flex items-center gap-2">🎲 Random Items</h3>
              <p className="text-sm text-slate-600">Single potato sock. Pocket sand. Emotional support brick. Need we say more?</p>
            </div>
          </Link>

          <Link href="/packaging" className="group hover:rotate-1 transition">
            <div className="overflow-hidden rounded-xl border-2 border-dashed border-slate-400">
              <img src="https://images.unsplash.com/photo-1556227701-388ff7ad1e4f?q=80&w=1200&auto=format&fit=crop" alt="Packaging" className="aspect-video w-full object-cover transition group-hover:scale-105" />
            </div>
            <div className="mt-3">
              <h3 className="font-semibold inline-flex items-center gap-2">📦 Packaging</h3>
              <p className="text-sm text-slate-600">Select premium fillers: sprinkles, dirt, honey, glitter. Science may disagree.</p>
            </div>
          </Link>

          <Link href="/returns" className="group hover:-rotate-1 transition">
            <div className="overflow-hidden rounded-xl border-2 border-dashed border-slate-400">
              <img src="https://images.unsplash.com/photo-1605901309584-818e25960a8b?q=80&w=1200&auto=format&fit=crop" alt="Random Returns" className="aspect-video w-full object-cover transition group-hover:scale-105" />
            </div>
            <div className="mt-3">
              <h3 className="font-semibold inline-flex items-center gap-2">🔁 Random Return Packages</h3>
              <p className="text-sm text-slate-600">Adopt a previously regretted box. Comes with a story. Or a hum.</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="mt-16 rounded-2xl border-2 border-dashed border-slate-400 bg-white p-6">
        <h2 className="text-2xl font-bold inline-flex items-center gap-2">🔥 Trending Oddities</h2>
        <p className="mt-1 text-slate-700">Freshly baffling picks from our collection.</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRENDING.map((p) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="group hover:-rotate-1 transition">
              <div className="overflow-hidden rounded-xl border-2 border-dashed border-slate-400">
                <img src={p.image} alt="" className="aspect-square w-full object-cover transition group-hover:scale-105" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="text-sm text-slate-700">{p.tagline}</p>
                </div>
                <span className="font-semibold">${'{'}p.price.toFixed(2){'}'}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

const FEATURES = [
  { title: 'Gift to Friends', desc: 'Add a prank note and ship straight to them.', emoji: '🎁' },
  { title: 'Packing Fillers', desc: 'Squeaky peanuts, fake grass, cryptic slips.', emoji: '📦' },
  { title: 'Fast Checkout', desc: 'Stripe-powered checkout and order tracking.', emoji: '⚡' },
]

const TRENDING = [
  { slug: 'whoopee-cushion-deluxe', title: 'Whoopee Cushion Deluxe', price: 6.99, tagline: 'The timeless classic', image: 'https://images.unsplash.com/photo-1556227701-43b88a0e3fca?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'desk-cowbell', title: 'Desk Cowbell', price: 8.5, tagline: 'Meetings will never be the same', image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'golden-participation-trophy', title: 'Participation Trophy', price: 12, tagline: 'You showed up. Iconic.', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop' },
]
