'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { Home, Mail, Phone, RotateCcw } from 'lucide-react'

export default function FrontendError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[Frontend Error Boundary]:', error)
  }, [error])

  return (
    <main className="relative min-h-[80vh] w-full bg-[#fdfbf3] text-[#0b0c1c] pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 flex items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-[#efbf04]/10 blur-[110px]"
      />

      <div className="relative z-10 max-w-2xl w-full rounded-3xl bg-gradient-to-br from-[#0b0c1c] via-[#102644] to-[#0b0c1c] text-white border border-[#efbf04]/35 shadow-2xl overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#b8860b] via-[#fbd249] to-[#b8860b]" />

        <div className="px-6 py-10 sm:px-12 sm:py-14 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/avm_church_logo.webp"
            alt="Ankur Narula Ministries Crest"
            width={88}
            height={88}
            className="w-20 h-20 sm:w-22 sm:h-22 mx-auto mb-5 object-contain"
          />

          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#efbf04]/15 border border-[#efbf04]/45 text-[#fbd249] text-xs font-poppins font-semibold uppercase tracking-[0.22em] mb-4">
            <span>Temporary Interruption</span>
          </div>

          <h1 className="font-philosopher font-bold text-2xl sm:text-4xl text-white tracking-tight leading-tight">
            We Encountered an Unexpected Error
          </h1>

          <p className="font-poppins text-sm sm:text-base text-slate-200/90 max-w-lg mx-auto mt-4 leading-relaxed">
            We apologize for the brief interruption while loading this page. Please try refreshing
            the view, or return to the homepage while our team looks into it.
          </p>

          {error?.digest && (
            <p className="mt-3 font-mono text-[11px] text-slate-400">
              Reference ID: {error.digest}
            </p>
          )}

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => reset()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#efbf04] to-[#d4af37] text-[#0b0c1c] font-poppins font-bold text-sm shadow-lg hover:brightness-105 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Try Again</span>
            </button>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/25 font-poppins font-semibold text-sm transition"
            >
              <Home className="w-4 h-4 text-[#fbd249]" />
              <span>Return to Homepage</span>
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-poppins text-slate-300">
            <a
              href="tel:+911815207777"
              className="inline-flex items-center gap-1.5 hover:text-[#fbd249] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#efbf04]" />
              <span>Helpline: 0181-520-7777</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-white/25">
              •
            </span>
            <a
              href="mailto:info@ankurnarula.org"
              className="inline-flex items-center gap-1.5 hover:text-[#fbd249] transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#efbf04]" />
              <span>info@ankurnarula.org</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
