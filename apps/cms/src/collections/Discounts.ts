import type { CollectionConfig } from 'payload'

export const Discounts: CollectionConfig = {
  slug: 'discounts',
  admin: { useAsTitle: 'code' },
  access: { read: () => true },
  fields: [
    { name: 'code', type: 'text', required: true, unique: true },
    { name: 'type', type: 'select', options: ['percent', 'amount'], required: true },
    { name: 'value', type: 'number', required: true, min: 0 },
    { name: 'minSpend', type: 'number', min: 0 },
    { name: 'startsAt', type: 'date' },
    { name: 'endsAt', type: 'date' },
    { name: 'active', type: 'checkbox', defaultValue: true },
  ],
}
