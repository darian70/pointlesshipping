import { getPayload } from 'payload'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.resolve(__dirname, '../.env') })

async function run() {
  const serverURL = process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:4000'
  if (!process.env.PAYLOAD_SECRET) {
    // Provide a safe local default to unblock local dev seeding
    process.env.PAYLOAD_SECRET = 'dev-secret'
    console.warn('PAYLOAD_SECRET was not set. Using a local default for seeding.')
  }
  // Database can be Postgres or SQLite; require at least one connection URL if not using defaults
  const hasPG = !!(process.env.POSTGRES_URL || process.env.DATABASE_URL)
  const hasSQLite = !!process.env.SQLITE_URL
  if (!hasPG && !hasSQLite) {
    // Default to SQLite file if nothing provided
    process.env.SQLITE_URL = 'file:./payload.sqlite'
  }

  const { default: config } = await import('../payload.config')
  const payload = await getPayload({ config })

  // Create admin user
  const adminEmail = 'admin@pointlesshipping.com'
  const adminPassword = 'admin123'
  try {
    const existing = await payload.find({ collection: 'users', where: { email: { equals: adminEmail } }, limit: 1 })
    if (existing.docs.length === 0) {
      await payload.create({ collection: 'users', data: { email: adminEmail, password: adminPassword, role: 'admin', displayName: 'Admin' } })
      payload.logger.info(`Created admin user: ${adminEmail}`)
    } else {
      payload.logger.info('Admin user already exists')
    }
  } catch (e) {
    payload.logger.error(`Failed creating admin: ${(e as Error).message}`)
  }

  // Categories
  const categoryTitles = ['Pranks', 'Gag Gifts', 'Mystery Boxes']
  const categoryIDs: Record<string, string | number> = {}
  for (const name of categoryTitles) {
    let cat = await payload.find({ collection: 'categories', where: { slug: { equals: name.toLowerCase().replace(/\s+/g, '-') } }, limit: 1 })
    if (cat.docs.length === 0) {
      cat = await payload.create({ collection: 'categories', data: { name, slug: name.toLowerCase().replace(/\s+/g, '-'), description: `${name} that spark joy.` } }) as any
    }
    categoryIDs[name] = cat.docs?.[0]?.id || (cat as any).id
  }

  // Joke Snippets
  const jokes = [
    { key: 'hero-tagline', safeText: 'Ship chaos responsibly.', spicyText: 'Ship chaos irresponsibly (but, like, legally).' },
    { key: 'checkout-cta', safeText: 'Proceed to giggles.', spicyText: 'Proceed to utter nonsense.' },
  ]
  for (const j of jokes) {
    const existing = await payload.find({ collection: 'joke-snippets', where: { key: { equals: j.key } }, limit: 1 })
    if (existing.docs.length === 0) await payload.create({ collection: 'joke-snippets', data: j })
  }

  // AddOns
  const addonsSeed = [
    { title: 'Packing Peanuts (Biodegradable-ish)', slug: 'packing-peanuts', type: 'filler', price: 299, description: 'The sound of regret in a box.' },
    { title: 'Prank Note: Corporate Speak', slug: 'prank-note-corporate', type: 'prank_note', price: 149, description: 'All buzzwords, zero meaning.' },
  ]
  const addonIDs: Record<string, string | number> = {}
  for (const a of addonsSeed) {
    const existing = await payload.find({ collection: 'addons', where: { slug: { equals: a.slug } }, limit: 1 })
    if (existing.docs.length === 0) {
      const created = await payload.create({ collection: 'addons', data: a })
      addonIDs[a.slug] = (created as any).id
    } else {
      addonIDs[a.slug] = existing.docs[0].id
    }
  }

  // Products
  const productsSeed = [
    {
      title: 'Whoopee Cushion Deluxe',
      slug: 'whoopee-cushion-deluxe',
      category: categoryIDs['Pranks'],
      description: [{ children: [{ text: 'Our most advanced pneumatic comedy device.' }] }],
      images: [
        { url: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800', alt: 'Whoopee Cushion' },
      ],
      variants: [
        { sku: 'WCD-STD', title: 'Standard', price: 699, inventory: 200 },
      ],
      status: 'active',
    },
    {
      title: 'Desk Cowbell',
      slug: 'desk-cowbell',
      category: categoryIDs['Gag Gifts'],
      description: [{ children: [{ text: 'Because some meetings need more cowbell.' }] }],
      images: [
        { url: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800', alt: 'Desk Cowbell' },
      ],
      variants: [
        { sku: 'DCB-STD', title: 'Ringy', price: 850, inventory: 150 },
      ],
      status: 'active',
    },
  ]
  const productIDs: Record<string, string | number> = {}
  for (const p of productsSeed) {
    const existing = await payload.find({ collection: 'products', where: { slug: { equals: p.slug } }, limit: 1 })
    if (existing.docs.length === 0) {
      const created = await payload.create({ collection: 'products', data: p })
      productIDs[p.slug] = (created as any).id
    } else {
      productIDs[p.slug] = existing.docs[0].id
    }
  }

  // Bundles
  const bundle = {
    title: 'Starter Chaos Bundle',
    slug: 'starter-chaos',
    items: [
      { product: productIDs['whoopee-cushion-deluxe'], quantity: 1 },
      { addon: addonIDs['packing-peanuts'], quantity: 1 },
    ],
    randomizable: true,
    description: 'A balanced diet of nonsense.',
  }
  const existingBundle = await payload.find({ collection: 'bundles', where: { slug: { equals: bundle.slug } }, limit: 1 })
  if (existingBundle.docs.length === 0) await payload.create({ collection: 'bundles', data: bundle })

  // Pages
  const about = {
    title: 'About',
    slug: 'about',
    content: [{ children: [{ text: 'We ship pointless things with alarming efficiency.' }] }],
    jokeSlots: [{ slotKey: 'hero', joke: (await payload.find({ collection: 'joke-snippets', where: { key: { equals: 'hero-tagline' } }, limit: 1 })).docs[0]?.id }],
  }
  const existingAbout = await payload.find({ collection: 'pages', where: { slug: { equals: 'about' } }, limit: 1 })
  if (existingAbout.docs.length === 0) await payload.create({ collection: 'pages', data: about })

  // Site Settings
  const settingsExisting = await payload.findGlobal({ slug: 'site-settings' }).catch(() => null)
  const settingsData = { brandName: 'Pointlesshipping', theme: { primary: '#0F172A', accent: '#FF4D4F', bg: '#FFFFFF', font: 'Inter' }, safeMode: true, announcement: 'Welcome to the most delightfully unnecessary store online.' }
  if (!settingsExisting) {
    await payload.updateGlobal({ slug: 'site-settings', data: settingsData })
  } else {
    await payload.updateGlobal({ slug: 'site-settings', data: settingsData })
  }

  payload.logger.info(`Seed completed. Admin: ${adminEmail} / ${adminPassword}`)
  payload.logger.info(`Admin UI: ${serverURL}/admin`)
}

run()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
