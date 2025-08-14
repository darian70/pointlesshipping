import type { CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: { useAsTitle: 'orderNumber' },
  access: {
    read: ({ req }: any) => !!req.user,
    create: () => true,
    update: ({ req }: any) => !!req.user,
  },
  fields: [
    { name: 'orderNumber', type: 'text', unique: true },
    { name: 'status', type: 'select', required: true, options: ['pending', 'paid', 'labeled', 'shipped', 'delivered', 'refunded'], defaultValue: 'pending' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'product', type: 'relationship', relationTo: 'products' },
        { name: 'variantSKU', type: 'text' },
        { name: 'quantity', type: 'number', min: 1, required: true },
        { name: 'unitPrice', type: 'number', required: true },
      ],
    },
    {
      name: 'addons',
      type: 'array',
      fields: [
        { name: 'addon', type: 'relationship', relationTo: 'addons' },
        { name: 'quantity', type: 'number', defaultValue: 1 },
        { name: 'unitPrice', type: 'number', required: true },
      ],
    },
    {
      name: 'gift',
      type: 'group',
      fields: [
        { name: 'isGift', type: 'checkbox', defaultValue: false },
        { name: 'recipientName', type: 'text' },
        { name: 'note', type: 'textarea' },
        { name: 'deliverAt', type: 'date' },
        { name: 'moderationStatus', type: 'select', options: ['pending', 'approved', 'rejected'], defaultValue: 'pending' },
      ],
    },
    { name: 'discountCode', type: 'relationship', relationTo: 'discounts' },
    { name: 'subtotal', type: 'number', required: true },
    { name: 'discountTotal', type: 'number', required: true, defaultValue: 0 },
    { name: 'shippingTotal', type: 'number', required: true },
    { name: 'taxTotal', type: 'number', required: true },
    { name: 'grandTotal', type: 'number', required: true },
    { name: 'currency', type: 'text', defaultValue: 'usd' },
    { name: 'shippingAddress', type: 'relationship', relationTo: 'addresses', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'stripePaymentIntentId', type: 'text' },
    { name: 'stripeCheckoutSessionId', type: 'text' },
    {
      name: 'shippingLabel',
      type: 'group',
      fields: [
        { name: 'provider', type: 'text' },
        { name: 'rateId', type: 'text' },
        { name: 'labelUrl', type: 'text' },
        { name: 'trackingNumber', type: 'text' },
        { name: 'trackingUrl', type: 'text' },
      ],
    },
  ],
}
