import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'content', type: 'richText', editor: lexicalEditor() },
    {
      name: 'jokeSlots',
      type: 'array',
      fields: [
        { name: 'slotKey', type: 'text' },
        { name: 'joke', type: 'relationship', relationTo: 'joke-snippets' },
      ],
    },
  ],
}
