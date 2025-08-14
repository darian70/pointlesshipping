import path from 'path'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { fileURLToPath } from 'url'
import { Users } from './src/collections/Users'
import { Categories } from './src/collections/Categories'
import { Products } from './src/collections/Products'
import { AddOns } from './src/collections/AddOns'
import { Bundles } from './src/collections/Bundles'
import { Discounts } from './src/collections/Discounts'
import { Addresses } from './src/collections/Addresses'
import { Orders } from './src/collections/Orders'
import { JokeSnippets } from './src/collections/JokeSnippets'
import { Pages } from './src/collections/Pages'
import { SiteSettings } from './src/globals/SiteSettings'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const rawDBUrl = process.env.POSTGRES_URL || process.env.DATABASE_URL || ''
const usePostgres = rawDBUrl.startsWith('postgres://') || rawDBUrl.startsWith('postgresql://')
const dbAdapter = usePostgres
  ? postgresAdapter({
      pool: { connectionString: rawDBUrl },
    })
  : sqliteAdapter({
      client: {
        // Local dev default; can override with SQLITE_URL env like 'file:./data/payload.sqlite'
        url: process.env.SQLITE_URL || 'file:./payload.sqlite',
      },
    })

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET as string,
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL,
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Pointlesshipping CMS' },
  },
  collections: [
    Users,
    Categories,
    Products,
    AddOns,
    Bundles,
    Discounts,
    Addresses,
    Orders,
    JokeSnippets,
    Pages,
  ],
  globals: [SiteSettings],
  typescript: { outputFile: path.resolve(__dirname, 'payload-types.ts') },
  db: dbAdapter,
})
