'use client'
import { useState } from 'react'

export default function BuilderPage() {
  const [cap, setCap] = useState(25)
  const [items, setItems] = useState<string[]>([])

  async function generate() {
    const res = await fetch('/api/randomize', { method: 'POST', body: JSON.stringify({ cap }) })
    const data = await res.json()
    setItems(data.items)
  }

  return (
    <main className="py-12">
      <h1 className="text-3xl font-extrabold inline-flex items-center gap-2">🎲 Randomize My Box</h1>
      <p className="mt-2 text-slate-700">We will assemble a mystery bundle under your spend cap.</p>

      <div className="mt-6 flex items-center gap-3">
        <input type="number" className="w-28 rounded-lg border-2 border-dashed border-slate-400 p-2 shadow-doodle" value={cap} onChange={(e) => setCap(parseInt(e.target.value || '0'))} />
        <button onClick={generate} className="rounded-xl bg-[rgb(var(--color-accent))] px-5 py-2 font-semibold text-white pop">Generate</button>
      </div>

      <ul className="mt-6 list-disc pl-6 text-slate-700 rounded-2xl border-2 border-dashed border-slate-400 bg-white p-4 shadow-doodle hover:-rotate-1 transition">
        {items.map((i) => (<li key={i}>{i}</li>))}
      </ul>
    </main>
  )
}
