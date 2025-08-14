import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="py-20 text-center">
      <div className="mx-auto max-w-xl">
        <div className="mx-auto mb-6 h-24 w-24 rounded-full bg-[rgb(var(--color-accent))]/10 grid place-items-center text-4xl">🧭</div>
        <h1 className="text-4xl font-extrabold">404: Misdirected Package</h1>
        <p className="mt-3 text-slate-600">We tried to ship this page but the label said “somewhere over there.”
          It might be covered in glitter now. Sorry (not sorry).</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/" className="rounded-xl bg-[rgb(var(--color-accent))] px-5 py-3 font-semibold text-white">Return to HQ</Link>
          <Link href="/builder" className="rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold">Randomize My Box</Link>
        </div>
      </div>
    </main>
  )
}
