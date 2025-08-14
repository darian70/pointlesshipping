import Link from 'next/link'

const PRODUCTS = [
  // Core catalog
  { slug: 'whoopee-cushion-deluxe', title: 'Whoopee Cushion Deluxe', price: 6.99, tagline: 'The timeless classic', image: 'https://images.unsplash.com/photo-1556227701-43b88a0e3fca?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'desk-cowbell', title: 'Desk Cowbell', price: 8.5, tagline: 'Meetings will never be the same', image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'golden-participation-trophy', title: 'Participation Trophy', price: 12, tagline: 'You showed up. Iconic.', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop' },

  // Random Items
  { slug: 'single-potato-sock', title: 'Single Potato Sock', price: 4.99, tagline: 'One sock. For a potato.', image: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'left-handed-mug', title: 'Left‑Handed Mug', price: 7.49, tagline: 'Don’t tell right hands', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'pocket-sand', title: 'Pocket Sand (Ethically Sourced)', price: 3.5, tagline: 'For emergencies only', image: 'https://images.unsplash.com/photo-1606644075865-804f4d3d9f35?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'emotional-support-brick', title: 'Emotional Support Brick', price: 12.0, tagline: 'A great listener', image: 'https://images.unsplash.com/photo-1604335399105-44b31bfe6f8a?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'tiny-traffic-cone', title: 'Tiny Traffic Cone', price: 5.25, tagline: 'Reserve a 3″ parking spot', image: 'https://images.unsplash.com/photo-1612502184956-5f1e149eae45?q=80&w=1200&auto=format&fit=crop' },
  { slug: 'mystery-noise-button', title: 'Mystery Noise Button', price: 9.99, tagline: 'It will sound', image: 'https://images.unsplash.com/photo-1605901309584-818e25960a8b?q=80&w=1200&auto=format&fit=crop' },
]

export default function CatalogPage() {
  return (
    <main className="py-12">
      <h1 className="text-3xl font-extrabold inline-flex items-center gap-2">🛍️ Catalog</h1>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <Link key={p.slug} href={`/product/${p.slug}`} className="group block rounded-2xl border-2 border-dashed border-slate-400 bg-white p-4 hover:-rotate-1 transition shadow-doodle">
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
          </Link>
        ))}
      </div>
    </main>
  )
}
