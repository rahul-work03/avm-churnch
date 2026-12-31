import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ContactPage } from '@/components/ContactPage'
import { buildPageMetadata } from '@/utilities/seo'

export const dynamic = 'force-static'
export const revalidate = 600

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us | Ankur Narula Ministries',
  description:
    'Contact Ankur Narula Ministries (The Church of Signs and Wonders). Send your prayer requests, general inquiries, hospital prayer line requests, emergency prayers, or locate our church in Jalandhar, Punjab.',
  path: '/contact',
  image: '/contact_us_hero.png',
})

export default async function Page() {
  let data = null

  try {
    const payload = await getPayload({ config: configPromise })
    data = (await payload.findGlobal({
      slug: 'contact-page' as any,
      depth: 2,
    })) as any

    if (!data?.form || typeof data.form !== 'object' || !data.form.fields) {
      const formQuery = await payload.find({
        collection: 'forms',
        where: {
          or: [
            { title: { equals: 'Contact Us Form' } },
            ...(data?.form ? [{ id: { equals: data.form } }] : []),
          ],
        },
        limit: 1,
      })
      if (formQuery.docs.length > 0) {
        if (!data) data = {}
        data.form = formQuery.docs[0]
      }
    }
  } catch {
    // Database empty or uninitialized during build
  }

  return <ContactPage data={data} />
}
