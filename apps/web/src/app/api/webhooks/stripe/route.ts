import Stripe from 'stripe'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature')
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!sig || !webhookSecret) return NextResponse.json({ ok: true })

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' })
  const body = await req.text()
  try {
    const event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
    // TODO: handle payment_intent.succeeded -> update Payload order, send email
    console.log('Stripe event', event.type)
  } catch (err: any) {
    console.error('Stripe webhook error', err.message)
    return NextResponse.json({ error: 'invalid signature' }, { status: 400 })
  }
  return NextResponse.json({ received: true })
}

export const config = { api: { bodyParser: false } } as any
