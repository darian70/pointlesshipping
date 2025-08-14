'use client'

import { useMemo, useState } from 'react'

type PackKey = 'sprinkles' | 'dirt' | 'honey' | 'glitter' | 'bubblewrap' | 'grass'

type PackOption = {
  key: PackKey
  label: string
  price: number
  chaos: number
  stick: number
  emoji: string
}

const PACK_OPTIONS: PackOption[] = [
  { key: 'sprinkles', label: 'Sprinkles (rainbow, edible‑ish)', price: 2.5, chaos: 6, stick: 2, emoji: '🍬' },
  { key: 'dirt', label: 'Premium Dirt (hand‑scooped)', price: 1.25, chaos: 7, stick: 1, emoji: '🪨' },
  { key: 'honey', label: 'Honey Drizzle (locally sticky)', price: 3.75, chaos: 8, stick: 10, emoji: '🍯' },
  { key: 'glitter', label: 'Chaos Glitter (lifetime warranty)', price: 2.99, chaos: 10, stick: 9, emoji: '✨' },
  { key: 'bubblewrap', label: 'Screaming Bubble Wrap', price: 1.5, chaos: 4, stick: 0, emoji: '🫧' },
  { key: 'grass', label: 'Fake Grass Confetti', price: 1.0, chaos: 5, stick: 1, emoji: '🌿' },
]

export default function PackagingPage() {
  const [selected, setSelected] = useState<Record<PackKey, boolean>>({
    sprinkles: false,
    dirt: false,
    honey: false,
    glitter: false,
    bubblewrap: false,
    grass: false,
  })
  const [note, setNote] = useState('Make it confusing yet heartfelt.')
  const [previewOn, setPreviewOn] = useState(true)

  const summary = useMemo(() => {
    const chosen = PACK_OPTIONS.filter(o => selected[o.key])
    const total = chosen.reduce((s, o) => s + o.price, 0)
    const chaos = chosen.reduce((s, o) => s + o.chaos, 0)
    const stick = chosen.reduce((s, o) => s + o.stick, 0)
    return { chosen, total, chaos, stick }
  }, [selected])

  function toggle(key: PackKey) {
    setSelected(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <main className="py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold inline-flex items-center gap-2">📦 Packaging Options</h1>
        <p className="mt-2 text-slate-700">Select scientifically questionable fillers for your box. We guarantee vibes.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 rounded-2xl border-2 border-dashed border-slate-400 bg-white p-6 shadow-doodle hover:-rotate-1 transition">
          <h2 className="text-xl font-bold inline-flex items-center gap-2">✨ Choose Your Goop and Glitter</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {PACK_OPTIONS.map((o) => (
              <li key={o.key} className={`flex items-center justify-between rounded-xl p-4 transition hover:-rotate-1 shadow-doodle ${selected[o.key] ? 'border-2 border-dashed border-[rgb(var(--color-accent))] bg-[rgb(var(--color-accent))]/5' : 'border-2 border-dashed border-slate-400 bg-white'}`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden>{o.emoji}</span>
                  <div>
                    <p className="font-semibold">{o.label}</p>
                    <p className="text-xs text-slate-500">Chaos {o.chaos}/10 · Stickiness {o.stick}/10</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">${'{'}o.price.toFixed(2){'}'}</span>
                  <button
                    onClick={() => toggle(o.key)}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold ${selected[o.key] ? 'bg-[rgb(var(--color-accent))] text-white pop' : 'border-2 border-dashed border-slate-400 text-slate-800 hover:-rotate-1 transition'}`}
                  >
                    {selected[o.key] ? 'Added' : 'Add'}
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <label className="block text-sm font-medium text-slate-700">Gift Note (optional but chaotic)</label>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} className="mt-2 w-full rounded-lg border-2 border-dashed border-slate-400 p-3 shadow-doodle" rows={3} />
          </div>
        </section>

        <aside className="rounded-2xl border-2 border-dashed border-slate-400 bg-white p-6 shadow-doodle hover:-rotate-1 transition">
          <h3 className="text-lg font-bold inline-flex items-center gap-2">🧾 Summary</h3>
          <p className="mt-1 text-slate-600">{summary.chosen.length} fillers selected</p>
          <div className="mt-3 space-y-1 text-sm">
            <p>Estimated Total: <span className="font-semibold">${'{'}summary.total.toFixed(2){'}'}</span></p>
            <p>Total Chaos: <span className="font-semibold">{summary.chaos}</span></p>
            <p>Total Stickiness: <span className="font-semibold">{summary.stick}</span></p>
          </div>

          <button className="mt-4 w-full rounded-xl bg-[rgb(var(--color-accent))] px-4 py-2 font-semibold text-white pop">Ship This Disaster</button>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-slate-600">Live Preview</span>
            <button onClick={() => setPreviewOn(v => !v)} className="rounded-lg border-2 border-dashed border-slate-400 px-3 py-1 text-sm hover:-rotate-1 transition">{previewOn ? 'Hide' : 'Show'}</button>
          </div>
          {previewOn && (
            <div className="mt-3 rounded-lg border-2 border-dashed border-slate-400 p-4 text-sm text-slate-700">
              <p><span className="font-semibold">Box Mood:</span> {summary.chaos >= 18 ? 'Absolutely Unhinged' : summary.chaos >= 10 ? 'Delightfully Chaotic' : 'Tastefully Troubling'}</p>
              <p className="mt-1"><span className="font-semibold">Cleanup Difficulty:</span> {summary.stick >= 15 ? 'Bring a power washer' : summary.stick >= 8 ? 'Several paper towels' : 'A single sigh'}</p>
              <p className="mt-1"><span className="font-semibold">Note Preview:</span> “{note || '…'}”</p>
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}
