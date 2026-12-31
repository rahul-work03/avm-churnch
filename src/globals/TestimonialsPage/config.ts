import type { GlobalConfig } from 'payload'
import { anyone } from '../../access/anyone'
import { adminsOrEditors } from '../../access/adminsOrEditors'
import { createGlobalRevalidateHook } from '@/utilities/revalidateGlobal'

export const TestimonialsPageGlobal: GlobalConfig = {
  slug: 'testimonials-page',
  access: {
    read: anyone,
    update: adminsOrEditors,
  },
  admin: {
    group: 'Website Settings',
  },
  hooks: {
    beforeRead: [
      ({ doc }) => {
        if (!doc) return doc
        return {
          ...doc,
          showDetailHeroImages: doc.showDetailHeroImages ?? true,
        }
      },
    ],
    afterChange: [
      createGlobalRevalidateHook('/testimonials', 'testimonials-page'),
      async ({ doc, req: { context } }) => {
        if (!context?.disableRevalidate) {
          const { revalidatePath } = await import('next/cache')
          revalidatePath('/testimonials/[slug]', 'page')
        }
        return doc
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Header Settings',
          fields: [
            {
              name: 'headerTitle',
              type: 'text',
              label: 'Main Page Header Title',
              defaultValue: 'Wonderful Testimonies',
            },
            {
              name: 'headerSubtitle',
              type: 'textarea',
              label: 'Header Subtitle / Tagline',
              defaultValue:
                'Jesus Christ: The Same Forever · Meet Jehovah Rapha, Our Healer · Undeniable Evidence of His Power',
            },
            {
              name: 'showDetailHeroImages',
              type: 'checkbox',
              label: 'Display Hero Image on Testimony Detail Pages',
              defaultValue: true,
              admin: {
                description:
                  'Enabled by default. Uncheck to globally hide hero images across all individual /testimonials/[slug] detail pages while keeping card images on the main Testimonials listing page.',
              },
            },
          ],
        },
        {
          label: 'CTA Banner Settings',
          fields: [
            {
              name: 'ctaTitle',
              type: 'text',
              label: 'CTA Section Title',
              defaultValue: 'Have a Testimony to Share?',
            },
            {
              name: 'ctaQuote',
              type: 'textarea',
              label: 'CTA Scripture Verse Quote',
              defaultValue:
                '“They overcame him by the blood of the Lamb and by the word of their testimony.” — Revelation 12:11',
            },
            {
              name: 'ctaButton1Label',
              type: 'text',
              label: 'Primary Button Label',
              defaultValue: 'Contact Us',
            },
            {
              name: 'ctaButton1Url',
              type: 'text',
              label: 'Primary Button Link URL',
              defaultValue: '/contact',
            },
            {
              name: 'phoneNumbersPrompt',
              type: 'text',
              label: 'Testimony Phone Numbers Prompt Header',
              defaultValue: "Send your testimonies for God's glory on these numbers",
            },
            {
              name: 'phoneNumbers',
              type: 'array',
              label: 'Testimony Contact Phone Numbers',
              defaultValue: [
                { number: '+91-76819-62482' },
                { number: '+91-78143-11838' },
                { number: '+91-78142-68623' },
                { number: '+91-77103-51888' },
              ],
              fields: [
                {
                  name: 'number',
                  type: 'text',
                  required: true,
                  label: 'Phone Number',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
