import express from 'express'
import payload from 'payload'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.resolve(__dirname, '../.env') })

const app = express()
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000

async function start() {
  if (!process.env.PAYLOAD_SECRET) {
    process.env.PAYLOAD_SECRET = 'dev-secret'
    console.warn('PAYLOAD_SECRET was not set. Using a local default for dev server.')
  }

  const { default: config } = await import('../payload.config')
  await payload.init({
    express: app,
    config,
    secret: process.env.PAYLOAD_SECRET as string,
  } as any)

  // Debug: see what payload exposes at runtime
  const payloadKeys = Object.keys(payload as any)
  console.log('Payload keys:', payloadKeys.join(', '))

  // If the package exposes an Express router, mount it defensively
  const anyPayload = payload as any
  if (anyPayload.expressRouter) {
    app.use(anyPayload.expressRouter)
  } else if (anyPayload.router) {
    app.use(anyPayload.router)
  }

  app.get('/_debug/payload', (_req, res) => {
    const entries = Object.entries(anyPayload).map(([k, v]) => [k, typeof v])
    res.json({ entries })
  })

  // Convenience: redirect exact /admin to /admin/ (avoid matching /admin/)
  app.get(/^\/admin$/, (_req, res) => res.redirect('/admin/'))

  app.get('/health', (_req, res) => res.send('ok'))

  app.listen(PORT, () => {
    payload.logger.info(`Payload CMS running at ${process.env.PAYLOAD_PUBLIC_SERVER_URL || `http://localhost:${PORT}`}`)
  })
}

start().catch((e) => {
  console.error(e)
  process.exit(1)
})
