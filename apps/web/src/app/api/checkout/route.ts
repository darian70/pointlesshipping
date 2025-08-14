import Stripe from 'stripe'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const stripeSecret = process.env.STRIPE_SECRET_KEY
    if (!stripeSecret) return NextResponse.json({ error: 'Stripe not configured' }, { status: 500 })

    const stripe = new Stripe(stripeSecret, { apiVersion: '2024-06-20' })
    const origin = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

    const contentType = req.headers.get('content-type') || ''
    let items: Array<{ name: string; amount: number; quantity?: number }> | undefined

    if (contentType.includes('application/json')) {
      const body = await req.json().catch(() => ({})) as any
      items = body.items
    } else if (contentType.includes('application/x-www-form-urlencoded') || contentType.includes('multipart/form-data')) {
      const form = await req.formData()
      const sku = String(form.get('sku') || '')
      items = mapSkuToItems(sku)
    }

    if (!items || !items.length) {
      items = [{ name: 'Mystery Bundle', amount: 2500, quantity: 1 }]
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: (items || []).map((i: any) => ({
        price_data: { currency: 'usd', product_data: { name: i.name }, unit_amount: Math.round(i.amount) },
        quantity: i.quantity || 1,
      })),
      success_url: `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    })

    return NextResponse.json({ url: session.url })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'unknown' }, { status: 500 })
  }
}

function mapSkuToItems(sku: string) {
  const MAP: Record<string, { name: string; amount: number }> = {
    'whoopee-cushion-deluxe': { name: 'Whoopee Cushion Deluxe', amount: 699 },
    'desk-cowbell': { name: 'Desk Cowbell', amount: 850 },
    'golden-participation-trophy': { name: 'Participation Trophy', amount: 1200 },
  }
  const m = MAP[sku]
  return m ? [{ name: m.name, amount: m.amount, quantity: 1 }] : undefined
}
