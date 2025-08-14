export const dynamic = 'force-static'

export default function AboutPage() {
  return (
    <main className="prose prose-slate max-w-3xl py-10">
      <div className="rounded-2xl border-2 border-dashed border-slate-400 bg-white p-6 shadow-doodle hover:-rotate-1 transition">
        <h1>🤪 About Pointlesshipping</h1>
        <p>
          We are a highly serious e‑commerce operation dedicated to shipping delightfully unnecessary items
          with alarming efficiency. Our mission is to bring low‑stakes chaos straight to your doorstep.
        </p>
        <h2>🧰 What we sell</h2>
        <ul>
          <li>Random gag gifts</li>
          <li>Unreasonably fancy packing fillers</li>
          <li>Mystery boxes curated by a questionable algorithm</li>
        </ul>
        <p>
          We build with modern, fast tech so your checkout is quick and your chuckles are plentiful.
        </p>
      </div>
    </main>
  )
}
