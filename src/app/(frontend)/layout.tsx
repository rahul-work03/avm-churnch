import type { Metadata, Viewport } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import { Poppins, Philosopher, Lato } from 'next/font/google'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { ScrollToTop } from '@/components/ui/scroll-to-top'
import { SacredCursor } from '@/components/ui/sacred-cursor'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { OrganizationJsonLd } from '@/components/SEO/JsonLd'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_OG_IMAGE,
  FAVICON_VERSION,
  FULL_SITE_TITLE,
  resolveAbsoluteUrl,
  SITE_NAME,
  TWITTER_HANDLE,
} from '@/utilities/seo'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const philosopher = Philosopher({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-philosopher',
  display: 'swap',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: '#0b0c1c',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html
      className={cn(
        GeistSans.variable,
        GeistMono.variable,
        poppins.variable,
        philosopher.variable,
        lato.variable,
      )}
      lang="en"
      suppressHydrationWarning
      data-theme="light"
    >
      <head>
        <InitTheme />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#fdfbf3] text-[#0b0c1c] min-h-[100vh] flex flex-col antialiased overflow-x-clip w-full max-w-[100vw]"
      >
        <OrganizationJsonLd />
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header />
          <div className="flex-1 w-full overflow-x-clip">
            {children}
          </div>
          <Footer />
          <ScrollToTop />
          <SacredCursor />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  applicationName: SITE_NAME,
  title: {
    default: FULL_SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: 'Apostle Dr. Ankur Yoseph Narula' }, { name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: resolveAbsoluteUrl('/'),
  },
  icons: {
    icon: [
      { url: `/favicon.ico?v=${FAVICON_VERSION}`, sizes: '48x48', type: 'image/x-icon' },
      { url: `/favicon-32x32.png?v=${FAVICON_VERSION}`, sizes: '32x32', type: 'image/png' },
      { url: `/favicon-16x16.png?v=${FAVICON_VERSION}`, sizes: '16x16', type: 'image/png' },
      { url: `/favicon.svg?v=${FAVICON_VERSION}`, type: 'image/svg+xml' },
    ],
    shortcut: [`/favicon.ico?v=${FAVICON_VERSION}`],
    apple: [
      {
        url: `/apple-touch-icon.png?v=${FAVICON_VERSION}`,
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  manifest: '/manifest.webmanifest',
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: FULL_SITE_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [resolveAbsoluteUrl(DEFAULT_OG_IMAGE)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

