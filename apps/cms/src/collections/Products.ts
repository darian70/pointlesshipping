import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: { useAsTitle: 'title' },
  versions: { drafts: true },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
    },
    {
      name: 'tags',
      type: 'text',
      hasMany: true,
    },
    {
      name: 'ageRestricted',
      type: 'checkbox',
      label: 'Requires age gate',
      defaultValue: false,
    },
    {
      name: 'images',
      type: 'array',
      fields: [
        { name: 'url', type: 'text', required: true },
        { name: 'alt', type: 'text' },
      ],
    },
    { name: 'description', type: 'richText', editor: lexicalEditor() },
    { name: 'jokeSlot', type: 'relationship', relationTo: 'joke-snippets' },
    {
      name: 'variants',
      type: 'array',
      required: true,
      labels: { singular: 'Variant', plural: 'Variants' },
      fields: [
        { name: 'sku', type: 'text', required: true, unique: true },
        { name: 'title', type: 'text', required: true },
        { name: 'price', type: 'number', required: true, min: 0 },
        { name: 'inventory', type: 'number', required: true, min: 0, defaultValue: 100 },
      ],
    },
    { name: 'status', type: 'select', defaultValue: 'active', options: ['active', 'draft', 'archived'] },
  ],
}
