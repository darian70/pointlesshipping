import type { CollectionConfig } from 'payload'

export const Bundles: CollectionConfig = {
  slug: 'bundles',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'theme', type: 'text' },
    { name: 'maxSpend', type: 'number', min: 0 },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'product', type: 'relationship', relationTo: 'products' },
        { name: 'addon', type: 'relationship', relationTo: 'addons' },
        { name: 'quantity', type: 'number', defaultValue: 1, min: 1 },
      ],
    },
    { name: 'randomizable', type: 'checkbox', defaultValue: true },
    { name: 'description', type: 'textarea' },
    { name: 'imageUrl', type: 'text' },
  ],
}
