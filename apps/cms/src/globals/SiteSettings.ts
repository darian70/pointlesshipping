import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: () => true, update: ({ req }: any) => req.user?.role === 'admin' },
  fields: [
    { name: 'brandName', type: 'text', defaultValue: 'Pointlesshipping' },
    { name: 'logoUrl', type: 'text' },
    {
      name: 'theme',
      type: 'group',
      fields: [
        { name: 'primary', type: 'text', defaultValue: '#0F172A' },
        { name: 'accent', type: 'text', defaultValue: '#FF4D4F' },
        { name: 'bg', type: 'text', defaultValue: '#FFFFFF' },
        { name: 'font', type: 'text', defaultValue: 'Inter' },
      ],
    },
    { name: 'safeMode', type: 'checkbox', defaultValue: true },
    { name: 'announcement', type: 'text' },
  ],
}
