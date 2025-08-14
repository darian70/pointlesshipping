import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const apiKey = process.env.SHIPPO_API_TOKEN || process.env.EASYPOST_API_KEY
  if (!apiKey) return NextResponse.json({ error: 'Shipping provider not configured' }, { status: 500 })

  // TODO: call provider API; for now mock a label
  return NextResponse.json({
    provider: process.env.SHIPPO_API_TOKEN ? 'shippo' : 'easypost',
    rateId: 'rate_test_123',
    labelUrl: 'https://via.placeholder.com/600x800.png?text=Label',
    trackingNumber: 'TEST123456789',
    trackingUrl: 'https://tracking.test/TEST123456789'
  })
}
