import Link from 'next/link'

const RETURNS = [
  {
    slug: 'mystery-return-small',
    title: 'Mystery Return (Small)',
    price: 9.99,
    desc: 'This box was returned. It has… something. Possibly judging you.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',
  },
  {
    slug: 'mystery-return-medium',
    title: 'Mystery Return (Medium)',
    price: 19.99,
    desc: 'Contains items we can neither confirm nor deny exist.',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    slug: 'mystery-return-chaos',
    title: 'Certified Chaos Return',
    price: 29.99,
    desc: 'This one came back humming. We didn’t ask why.',
    image: 'https://images.unsplash.com/photo-1515165562835-c3b8c1ab0b4b?q=80&w=1200&auto=format&fit=crop',
  },
]

export default function ReturnsPage() {
  return (
    <main className="py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold inline-flex items-center gap-2">🔁 Random Return Packages</h1>
        <p className="mt-2 text-slate-700">One person’s regret is another person’s conversation starter.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {RETURNS.map((p) => (
          <div key={p.slug} className="group rounded-2xl border-2 border-dashed border-slate-400 bg-white p-4 hover:-rotate-1 transition shadow-doodle">
            <div className="overflow-hidden rounded-xl border-2 border-dashed border-slate-400">
              <img src={p.image} alt="" className="aspect-square w-full object-cover transition group-hover:scale-105" />
            </div>
            <div className="mt-3">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-slate-700">{p.desc}</p>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-semibold">${p.price.toFixed(2)}</span>
              <Link href={`/product/${p.slug}`} className="rounded-lg bg-[rgb(var(--color-accent))] px-4 py-2 text-sm font-semibold text-white pop">Order This Mistake</Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
