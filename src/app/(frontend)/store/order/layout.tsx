import React from 'react'
import type { Metadata } from 'next'
import { buildPageMetadata } from '@/utilities/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Order Status | Ministry Store — Ankur Narula Ministries',
  description: 'Order verification and receipt status for The Church of Signs and Wonders Store.',
  path: '/store',
  noIndex: true,
  follow: false,
})

export default function StoreOrderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
