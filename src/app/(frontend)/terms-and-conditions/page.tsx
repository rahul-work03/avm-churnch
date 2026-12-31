import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { TermsAndConditionsPage } from '@/components/TermsAndConditionsPage'
import { buildPageMetadata } from '@/utilities/seo'

export const dynamic = 'force-static'
export const revalidate = 600

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions | The Church of Signs and Wonders',
  description:
    'Terms and Conditions for Ankur Narula Ministries (The Church of Signs and Wonders).',
  path: '/terms-and-conditions',
})

export default async function Page() {
  let termsData = null

  try {
    const payload = await getPayload({ config })
    termsData = await payload.findGlobal({
      slug: 'terms-page' as any,
    })
  } catch {
    // Database empty or uninitialized during build
  }

  return <TermsAndConditionsPage data={termsData as any} />
}

