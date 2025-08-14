import Link from 'next/link'

const DB: Record<string, { title: string; price: number; description: string }> = {
  // Core catalog
  'whoopee-cushion-deluxe': { title: 'Whoopee Cushion Deluxe', price: 6.99, description: 'The timeless classic of sophisticated humor.' },
  'desk-cowbell': { title: 'Desk Cowbell', price: 8.5, description: 'Summon attention with unparalleled subtlety.' },
  'golden-participation-trophy': { title: 'Participation Trophy', price: 12, description: 'Award excellence in attendance.' },

  // Random Items
  'single-potato-sock': { title: 'Single Potato Sock', price: 4.99, description: 'One sock. For a potato. Obviously.' },
  'left-handed-mug': { title: 'Left‑Handed Mug', price: 7.49, description: 'Works for right hands too but don’t tell it.' },
  'pocket-sand': { title: 'Pocket Sand (Ethically Sourced)', price: 3.5, description: 'For emergencies and conversation starters.' },
  'emotional-support-brick': { title: 'Emotional Support Brick', price: 12.0, description: 'Heavy. Reliable. A great listener.' },
  'tiny-traffic-cone': { title: 'Tiny Traffic Cone', price: 5.25, description: 'Reserve a 3‑inch parking spot.' },
  'mystery-noise-button': { title: 'Mystery Noise Button', price: 9.99, description: 'Will it moo? Will it beep? Yes.' },

  // Random Returns
  'mystery-return-small': { title: 'Mystery Return (Small)', price: 9.99, description: 'This box was returned. It has… something. Possibly judging you.' },
  'mystery-return-medium': { title: 'Mystery Return (Medium)', price: 19.99, description: 'Contains items we can neither confirm nor deny exist.' },
  'mystery-return-chaos': { title: 'Certified Chaos Return', price: 29.99, description: 'This one came back humming. We didn’t ask why.' },
}

function titleFromSlug(slug: string): string {
  return slug
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = DB[params.slug] ?? {
    title: titleFromSlug(params.slug),
    price: 13.37,
    description: 'An enigmatic object from the Pointlesshipping dimension. Possibly sticky. Definitely a conversation starter.'
  }

  return (
    <main className="py-12">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="aspect-square w-full overflow-hidden rounded-xl border-2 border-dashed border-slate-400 bg-white shadow-doodle hover:-rotate-1 transition"></div>
        <div>
          <h1 className="text-3xl font-extrabold inline-flex items-center gap-2">🛒 {product.title}</h1>
          <p className="mt-2 text-slate-700">{product.description}</p>
          <p className="mt-4 text-xl font-semibold">${'{'}product.price.toFixed(2){'}'}</p>

          <form action="/api/checkout" method="post" className="mt-6">
            <input type="hidden" name="sku" value={params.slug} />
            <button className="rounded-xl bg-[rgb(var(--color-accent))] px-5 py-3 font-semibold text-white pop">Add to Cart</button>
          </form>

          <div className="mt-8 rounded-xl border-2 border-dashed border-slate-400 bg-white p-4 shadow-doodle hover:-rotate-1 transition">
            <h3 className="font-semibold inline-flex items-center gap-2">🫧 Packing fillers</h3>
            <p className="mt-1 text-sm text-slate-700">Add squeaky peanuts, fake grass, and cryptic slips at checkout.</p>
          </div>

          <div className="mt-4 rounded-xl border-2 border-dashed border-slate-400 bg-white p-4 shadow-doodle hover:-rotate-1 transition">
            <h3 className="font-semibold inline-flex items-center gap-2">📝 Prank note</h3>
            <p className="mt-1 text-sm text-slate-700">Leave a gentle, friendly note. No harassment allowed.</p>
          </div>

          <Link href="/builder" className="mt-6 inline-flex rounded-xl border-2 border-dashed border-slate-400 bg-white px-5 py-3 font-semibold hover:-rotate-1 transition shadow-doodle">Randomize My Box</Link>
        </div>
      </div>
    </main>
  )
}
