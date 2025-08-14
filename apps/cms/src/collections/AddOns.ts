import { CollectionConfig } from 'payload'

export const AddOns: CollectionConfig = {
  slug: 'addons',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Packing Filler', value: 'filler' },
        { label: 'Prank Note', value: 'prank_note' },
      ],
    },
    { name: 'price', type: 'number', required: true, min: 0 },
    { name: 'imageUrl', type: 'text' },
    { name: 'description', type: 'textarea' },
    { name: 'jokeSlot', type: 'relationship', relationTo: 'joke-snippets' },
    { name: 'inventory', type: 'number', defaultValue: 100 },
  ],
}
