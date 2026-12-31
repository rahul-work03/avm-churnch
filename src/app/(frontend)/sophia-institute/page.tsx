import React from 'react'
import type { Metadata } from 'next'
import { SophiaInstitutePage } from '@/components/SophiaInstitutePage'
import { buildPageMetadata } from '@/utilities/seo'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

export const dynamic = 'force-static'
export const revalidate = 600

export const metadata: Metadata = buildPageMetadata({
  title: 'Sophia Institute | Ankur Narula Ministries',
  description:
    'Nurturing faith, wisdom, and purpose through the truth of God’s Word at Sophia Institute, The Church of Signs and Wonders (Ankur Narula Ministries).',
  path: '/sophia-institute',
  image: '/sophia_institute_hero.png',
})

export default async function Page() {
  let sophiaData = null

  try {
    const payload = await getPayload({ config: configPromise })

    sophiaData = await payload.findGlobal({
      slug: 'sophia-institute-page' as any,
      depth: 1,
    })
  } catch {
    // Database empty or uninitialized during build
  }

  return <SophiaInstitutePage data={sophiaData} />
}
