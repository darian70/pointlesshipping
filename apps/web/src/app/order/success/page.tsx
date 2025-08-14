import Link from 'next/link'

export const dynamic = 'force-static'

export default function SuccessPage() {
  return (
    <main className="py-10">
      <div className="mx-auto max-w-2xl text-center rounded-2xl border-2 border-dashed border-slate-400 bg-white p-8 shadow-doodle hover:-rotate-1 transition">
        <h1 className="text-3xl font-extrabold inline-flex items-center justify-center gap-2 text-slate-900">🎉 Order Confirmed</h1>
        <p className="mt-3 text-slate-700">
          We’re packaging your tasteful nonsense. You’ll get an email with tracking once it ships.
        </p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <Link href="/catalog" className="rounded-xl bg-[rgb(var(--color-accent))] text-white px-5 py-2 font-semibold pop">🛍️ Keep Browsing</Link>
          <Link href="/" className="rounded-xl border-2 border-dashed border-slate-400 bg-white px-5 py-2 font-semibold text-slate-800 hover:-rotate-1 transition">🏠 Go Home</Link>
        </div>
      </div>
    </main>
  )
}
