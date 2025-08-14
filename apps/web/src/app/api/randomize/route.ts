import { NextResponse } from 'next/server'

const POOL = [
  // Core catalog
  'Whoopee Cushion Deluxe',
  'Desk Cowbell',
  'Participation Trophy',

  // Random Items universe
  'Single Potato Sock',
  'Left‑Handed Mug',
  'Pocket Sand (Ethically Sourced)',
  'Emotional Support Brick',
  'Tiny Traffic Cone',
  'Mystery Noise Button',

  // Packaging fillers (absolutely necessary)
  'Sprinkles (rainbow, edible‑ish)',
  'Premium Dirt (hand‑scooped)',
  'Honey Drizzle (locally sticky)',
  'Chaos Glitter (lifetime warranty)',
  'Screaming Bubble Wrap',
  'Fake Grass Confetti',

  // Bonus curiosities
  'Rubber Duck',
  'Cryptic Instructions Slip',
  'Invisibly Ink Pen',
  'Left-Handed Spatula',
  'Desk Gong',
]

export async function POST(req: Request) {
  const { cap = 25 } = await req.json().catch(() => ({ cap: 25 }))
  const picks = [] as string[]
  let total = 0
  while (total < cap && picks.length < 6) {
    const item = POOL[Math.floor(Math.random() * POOL.length)]
    if (!picks.includes(item)) picks.push(item)
    total += 5 + Math.round(Math.random() * 7)
  }
  return NextResponse.json({ cap, items: picks })
}
