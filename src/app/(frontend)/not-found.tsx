import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, BookOpen, Compass, HeartHandshake, Home, MapPin, Phone } from 'lucide-react'
import { buildPageMetadata } from '@/utilities/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Page Not Found (404) | Ankur Narula Ministries',
  description:
    'The page you are looking for may have moved or no longer exists. Explore Ankur Narula Ministries (The Church of Signs and Wonders).',
  path: '/404',
  noIndex: true,
  follow: true,
})

const QUICK_DESTINATIONS = [
  {
    title: 'Our Ministries',
    description: 'Explore Prayer Mountain, Prayer House, Bible College, and more.',
    href: '/ministries',
    icon: Compass,
  },
  {
    title: 'Church Branches',
    description: 'Locate Khambra Head Church and fellowships across India & worldwide.',
    href: '/branches',
    icon: MapPin,
  },
  {
    title: 'Ministry Store',
    description: 'Browse anointed spiritual books and worship hymnals.',
    href: '/store',
    icon: BookOpen,
  },
  {
    title: 'Contact Us',
    description: 'Reach our pastoral team or call the 24/7 prayer helpline.',
    href: '/contact',
    icon: Phone,
  },
]

export default function NotFound() {
  return (
    <main className="relative min-h-[82vh] w-full bg-[#fdfbf3] text-[#0b0c1c] pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 overflow-hidden">
      {/* Subtle Sacred Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[620px] h-[320px] rounded-full bg-[#efbf04]/10 blur-[110px]"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Royal Sapphire & Gold Main Plaque */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0b0c1c] via-[#102644] to-[#0b0c1c] text-white border border-[#efbf04]/35 shadow-2xl overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#b8860b] via-[#fbd249] to-[#b8860b]" />

          <div className="px-6 py-10 sm:px-12 sm:py-14 text-center">
            <div className="mx-auto mb-5 w-20 h-20 sm:w-24 sm:h-24 relative flex items-center justify-center">
              <Image
                src="/avm_church_logo.webp"
                alt="Ankur Narula Ministries Crest"
                width={96}
                height={96}
                className="w-full h-full object-contain drop-shadow-[0_4px_16px_rgba(239,191,4,0.28)]"
                priority
              />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#efbf04]/15 border border-[#efbf04]/45 text-[#fbd249] text-xs font-poppins font-semibold uppercase tracking-[0.22em] mb-4">
              <span>Error 404</span>
              <span aria-hidden="true">•</span>
              <span>Page Not Found</span>
            </div>

            <h1 className="font-philosopher font-bold text-2xl sm:text-4xl md:text-[42px] text-white tracking-tight leading-tight max-w-2xl mx-auto">
              The Page You Requested Could Not Be Found
            </h1>

            <p className="font-poppins text-sm sm:text-base text-slate-200/90 max-w-xl mx-auto mt-4 leading-relaxed">
              The link you followed may have been updated, renamed, or moved. You are always welcome
              at <strong className="text-white font-semibold">Ankur Narula Ministries</strong>—use
              the options below to continue your journey.
            </p>

            {/* Comforting Scripture Callout */}
            <blockquote className="mt-6 max-w-lg mx-auto px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm font-philosopher italic text-[#fde68a]">
              “Your word is a lamp for my feet, a light on my path.” — Psalm 119:105
            </blockquote>

            {/* Primary Recovery Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#efbf04] to-[#d4af37] text-[#0b0c1c] font-poppins font-bold text-sm shadow-lg hover:brightness-105 transition"
              >
                <Home className="w-4 h-4" />
                <span>Return to Homepage</span>
              </Link>

              <Link
                href="/prayer-request"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/25 font-poppins font-semibold text-sm transition"
              >
                <HeartHandshake className="w-4 h-4 text-[#fbd249]" />
                <span>Submit Prayer Request</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Helpful Quick Destinations Grid */}
        <div className="mt-10">
          <h2 className="text-center font-poppins text-xs font-bold uppercase tracking-[0.22em] text-[#003471] mb-5">
            Explore Key Ministry Destinations
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {QUICK_DESTINATIONS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#d4af37] hover:shadow-md transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#003471]/8 text-[#003471] group-hover:bg-[#003471] group-hover:text-[#fbd249] flex items-center justify-center shrink-0 transition">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-philosopher font-bold text-lg text-[#0b0c1c] group-hover:text-[#003471] transition">
                        {item.title}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#003471] group-hover:translate-x-0.5 transition" />
                    </div>
                    <p className="font-poppins text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
