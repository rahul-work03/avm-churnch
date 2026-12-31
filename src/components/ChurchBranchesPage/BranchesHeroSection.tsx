'use client'

import React, { useEffect, useMemo, useRef } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EditorialSectionHeader } from '@/components/ui/editorial-section-header'
import { SacredCanvas } from '@/components/ui/sacred-canvas'
import { resolveBranchGlobeMarkers, type BranchItem } from './branchCoordinates'

const FlagGlobe = dynamic(() => import('@/components/ui/flag-globe'), {
  ssr: false,
})

export interface BranchesHeroSectionProps {
  heroHeaderTitle?: string | null
  heroSubtitle?: string | null
  heroDescription?: string | null
  heroVideo?: unknown
  heroVideoFallback?: string | null
  bannerVideoUrl?: string | null
  heroBannerImage?: unknown
  heroBannerFallback?: string | null
  heroBannerAlt?: string | null
  headBranchTitle?: string | null
  headBranchMapIframe?: string | null
  nationalBranches?: BranchItem[] | null
  internationalBranches?: BranchItem[] | null
}

export const BranchesHeroSection: React.FC<BranchesHeroSectionProps> = ({
  heroHeaderTitle = 'OUR CHURCH BRANCHES',
  heroDescription = 'Connecting believers worldwide in worship, faith, and apostolic power. Locate our Apostolic Headquarters or find a church branch near you.',
  headBranchTitle,
  headBranchMapIframe,
  nationalBranches,
  internationalBranches,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null)
  const globeStageRef = useRef<HTMLDivElement | null>(null)

  const markers = useMemo(
    () =>
      resolveBranchGlobeMarkers({
        nationalBranches,
        internationalBranches,
        headBranchTitle,
        headBranchMapIframe,
      }),
    [nationalBranches, internationalBranches, headBranchTitle, headBranchMapIframe],
  )

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const sectionEl = sectionRef.current
    const globeEl = globeStageRef.current
    if (!sectionEl || !globeEl) return

    const mm = gsap.matchMedia()

    // Desktop & Tablet: starts large & close right below the header, pulling back smoothly into full view on scroll
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        globeEl,
        {
          scale: 1.38,
          y: -8,
          transformOrigin: '50% 8%',
          force3D: true,
        },
        {
          scale: 0.9,
          y: 0,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom 60%',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        },
      )
    })

    // Mobile: full-bleed close-up horizon at the top, zooming into crisp full-sphere framing as you scroll
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        globeEl,
        {
          scale: 1.26,
          y: -4,
          transformOrigin: '50% 8%',
          force3D: true,
        },
        {
          scale: 0.95,
          y: 0,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom 65%',
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        },
      )
    })

    return () => {
      mm.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 pb-4 sm:pt-32 sm:pb-8 md:pt-36 md:pb-10 bg-white select-none overflow-x-clip"
      data-node-id="286:2994"
    >
      <SacredCanvas tone="pure-light" className="py-2">
        {/* Full-bleed Editorial Section Header */}
        <div className="relative z-20 w-full text-center pt-1 sm:pt-4 mb-2 sm:mb-4">
          <EditorialSectionHeader
            as="h1"
            title={heroHeaderTitle || 'OUR CHURCH BRANCHES'}
            subtitle={heroDescription || undefined}
            variant="editorial"
            align="center"
          />
        </div>

        {/* Responsive Globe Stage: Zero-CLS square box scaled on the GPU by GSAP ScrollTrigger */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-8 flex justify-center">
          <div
            ref={globeStageRef}
            className="w-[min(100vw,440px)] sm:w-[min(90vw,640px)] md:w-[min(86vw,760px)] aspect-square will-change-transform"
          >
            <FlagGlobe
              markers={markers}
              variant="dots"
              className="w-full h-full"
              altitude={0.005}
              autoRotate={true}
              rotationSpeed={0.16}
              stars={false}
              dark={false}
              baseColor="#eef3f8"
              glowColor="#ffffff"
            />
          </div>
        </div>
      </SacredCanvas>
    </section>
  )
}
