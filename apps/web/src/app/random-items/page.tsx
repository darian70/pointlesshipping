import Link from 'next/link'

const ITEMS = [
  { slug: 'single-potato-sock', title: 'Single Potato Sock', price: 4.99, tagline: 'One sock. For a potato. Obviously.', image: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'left-handed-mug', title: 'Left‑Handed Mug', price: 7.49, tagline: 'Works for right hands too but don’t tell it.', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'pocket-sand', title: 'Pocket Sand (Ethically Sourced)', price: 3.5, tagline: 'For emergencies and conversation starters.', image: 'https://images.unsplash.com/photo-1606644075865-804f4d3d9f35?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'emotional-support-brick', title: 'Emotional Support Brick', price: 12.0, tagline: 'Heavy. Reliable. A great listener.', image: 'https://images.unsplash.com/photo-1604335399105-44b31bfe6f8a?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'tiny-traffic-cone', title: 'Tiny Traffic Cone', price: 5.25, tagline: 'Reserve a 3‑inch parking spot.', image: 'https://images.unsplash.com/photo-1612502184956-5f1e149eae45?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'mystery-noise-button', title: 'Mystery Noise Button', price: 9.99, tagline: 'Will it moo? Will it beep? Yes.', image: 'https://images.unsplash.com/photo-1605901309584-818e25960a8b?q=80&w=1200&auto=format&fit=crop' },
]

export default function RandomItemsPage() {
  return (
    <main className="py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold inline-flex items-center gap-2">🎲 Random Items</h1>
        <p className="mt-2 text-slate-700">Utterly unnecessary. Impeccably curated.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((p) => (
          <div key={p.slug} className="group rounded-2xl border-2 border-dashed border-slate-400 bg-white p-4 hover:-rotate-1 transition shadow-doodle">
            <div className="overflow-hidden rounded-xl border-2 border-dashed border-slate-400">
              <img src={p.image} alt="" className="aspect-square w-full object-cover transition group-hover:scale-105" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-slate-700">{p.tagline}</p>
              </div>
              <span className="font-semibold">${p.price.toFixed(2)}</span>
            </div>
            <div className="mt-3 flex gap-3">
              <Link href={`/product/${p.slug}`} className="rounded-lg bg-[rgb(var(--color-accent))] px-4 py-2 text-sm font-semibold text-white pop">Details</Link>
              <button className="rounded-lg border-2 border-dashed border-slate-400 px-4 py-2 text-sm font-semibold text-slate-800 hover:-rotate-1 transition" disabled>
                Add to Chaos
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
