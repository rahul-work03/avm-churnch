'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { RevealOnScroll } from '@/components/ui/reveal'
import { BlurTextReveal } from '@/components/ui/text-reveal'
import { EditorialSectionHeader } from '@/components/ui/editorial-section-header'
import { SacredCanvas } from '@/components/ui/sacred-canvas'
import { getMediaUrl, getMediaAlt } from '@/utilities/getMediaUrl'

export interface BibleCollegeHeroSectionProps {
  headerTitle?: string | null
  description?: string | null
  heroVideo?: any
  heroVideoFallback?: string | null
  bannerVideoUrl?: string | null
  bannerImage?: any
  bannerImageFallback?: string | null
  bannerAlt?: string | null
  subtitle?: string | null
}

export const BibleCollegeHeroSection: React.FC<BibleCollegeHeroSectionProps> = ({
  headerTitle = 'BIBLE COLLEGE',
  description = "Welcome to a place where the Word of God comes alive and transforms lives from within. Here, you will be abided in truth, strengthened in faith, and equipped with spiritual wisdom to walk in God's purpose. Through dedicated teaching, revelation, and guidance, you will grow deeper in your relationship with Christ and discover the power of His Word working in your life. This is more than learning—it is a journey of becoming who God has called you to be.",
  heroVideo,
  heroVideoFallback,
  bannerVideoUrl,
  bannerImage,
  bannerImageFallback = '/bible_college_hero.png',
  bannerAlt = 'Bible College - Ankur Narula Ministries',
  subtitle = 'Equipping believers with the Word of God to walk in truth, power, and purpose.',
}) => {
  const displayTitle = headerTitle || 'BIBLE COLLEGE'
  const displayDescription =
    description ||
    "Welcome to a place where the Word of God comes alive and transforms lives from within. Here, you will be abided in truth, strengthened in faith, and equipped with spiritual wisdom to walk in God's purpose. Through dedicated teaching, revelation, and guidance, you will grow deeper in your relationship with Christ and discover the power of His Word working in your life. This is more than learning—it is a journey of becoming who God has called you to be."
  const displaySubtitle =
    subtitle || 'Equipping believers with the Word of God to walk in truth, power, and purpose.'

  const uploadedVideoUrl = getMediaUrl(heroVideo, '')
  const resolvedVideoUrl =
    uploadedVideoUrl ||
    bannerVideoUrl?.trim() ||
    heroVideoFallback?.trim() ||
    null

  const resolvedBannerUrl = getMediaUrl(
    bannerImage,
    bannerImageFallback || '/bible_college_hero.png'
  )
  const resolvedBannerAlt = getMediaAlt(
    bannerImage,
    bannerAlt || 'Bible College - Ankur Narula Ministries'
  )

  const [videoError, setVideoError] = useState(false)

  useEffect(() => {
    setVideoError(false)
  }, [resolvedVideoUrl])

  const shouldRenderVideo = Boolean(resolvedVideoUrl && !videoError)

  return (
    <section className="relative pt-28 pb-8 sm:pt-32 sm:pb-12 md:pt-36 md:pb-14 bg-transparent select-none" data-node-id="284:2612">
      <SacredCanvas tone="warm-alabaster" className="py-2">
        {/* Full-bleed Editorial Section Header */}
        <div className="w-full text-center pt-2 sm:pt-4 mb-4 sm:mb-6">
          <EditorialSectionHeader
            as="h1"
            title={displayTitle}
            subtitle={displayDescription}
            variant="editorial"
            align="center"
          />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Large Hero Video with Fallback Image */}
          <RevealOnScroll direction="up" distance={24} duration={0.8} delay={0.15} className="mt-4 sm:mt-8 md:mt-10 max-w-[1140px] mx-auto">
            <div className="relative w-full aspect-[16/9] rounded-[18px] sm:rounded-[24px] overflow-hidden shadow-2xl border border-slate-200/90 bg-slate-950 group">
              {shouldRenderVideo ? (
                <video
                  key={resolvedVideoUrl!}
                  src={resolvedVideoUrl!}
                  poster={resolvedBannerUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  onError={() => setVideoError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <Image
                  src={resolvedBannerUrl}
                  alt={resolvedBannerAlt}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-103"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1140px"
                />
              )}
              {/* Subtle ambient gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Subtitle Below Hero */}
            {displaySubtitle && (
              <div className="mt-5 sm:mt-7 text-center">
                <BlurTextReveal
                  as="p"
                  delay={0.25}
                  duration={0.6}
                  className="font-poppins font-semibold text-[#1f3a5f] text-xs sm:text-base md:text-lg lg:text-[20px] tracking-wide max-w-3xl mx-auto"
                >
                  {displaySubtitle}
                </BlurTextReveal>
              </div>
            )}
          </RevealOnScroll>
        </div>
      </SacredCanvas>
    </section>
  )
}
