import React from 'react'
import type { Metadata } from 'next'
import { ChurchHomepage } from '@/components/ChurchHomepage'
import { buildPageMetadata } from '@/utilities/seo'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

export const dynamic = 'force-static'
export const revalidate = 600

export const metadata: Metadata = buildPageMetadata({
  title: 'Ankur Narula Ministries | The Church of Signs and Wonders',
  description:
    'Experience the power of Jesus Christ through signs, wonders, and faith. Welcome to Ankur Narula Ministries, Founder & Senior Pastor Apostle Dr. Ankur Yoseph Narula.',
  path: '/',
})

export default async function HomePage() {
  let homepageData = null
  let sermonsData: any[] = []

  try {
    const payload = await getPayload({ config: configPromise })

    homepageData = await payload.findGlobal({
      slug: 'homepage' as any,
      depth: 1,
    })

    const sermonsResult = await payload.find({
      collection: 'sermons' as any,
      depth: 1,
      limit: 50,
      sort: 'order',
    })

    sermonsData = sermonsResult?.docs || []
  } catch {
    // Database empty or uninitialized during build
  }

  return <ChurchHomepage homepageData={homepageData} sermonsData={sermonsData} />
}
