import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    cookies: { secure: true, sameSite: 'Lax' },
  },
  admin: { useAsTitle: 'email' },
  access: {
    read: ({ req }: any) => !!req.user,
    update: ({ req }: any) => req.user?.role === 'admin',
    delete: ({ req }: any) => req.user?.role === 'admin',
    create: ({ req }: any) => req.user?.role === 'admin',
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      required: true,
    },
    {
      name: 'displayName',
      type: 'text',
    },
  ],
}
