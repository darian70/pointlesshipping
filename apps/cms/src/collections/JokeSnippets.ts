import type { CollectionConfig } from 'payload'

export const JokeSnippets: CollectionConfig = {
  slug: 'joke-snippets',
  admin: { useAsTitle: 'key' },
  access: { read: () => true },
  fields: [
    { name: 'key', type: 'text', required: true, unique: true },
    { name: 'safeText', type: 'textarea', required: true },
    { name: 'spicyText', type: 'textarea' },
    { name: 'safeModeOnly', type: 'checkbox', defaultValue: true },
  ],
}
