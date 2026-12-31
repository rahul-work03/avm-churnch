'use client'

import React, { useState, useMemo } from 'react'
import Image from 'next/image'
import { RevealOnScroll } from '@/components/ui/reveal'
import { EditorialSectionHeader } from '@/components/ui/editorial-section-header'
import { SacredCanvas } from '@/components/ui/sacred-canvas'
import {
  SacredLightboxModal,
  MarqueeMagnifierBadge,
  type SacredLightboxItem,
} from '@/components/ui/sacred-lightbox'
import { getMediaUrl } from '@/utilities/getMediaUrl'

export interface ScenePhotoItem {
  id?: string | null
  image?: any
  imageFallback?: string | null
  src?: string | null
  alt?: string | null
}

export interface ScenesSectionProps {
  headerTitle?: string | null
  row1Photos?: ScenePhotoItem[] | null
  row2Photos?: ScenePhotoItem[] | null
}

interface IndexedScenePhotoItem extends ScenePhotoItem {
  resolvedUrl: string
  lightboxIndex: number
}

const DEFAULT_ROW1_PHOTOS: ScenePhotoItem[] = [
  {
    id: 'sc-1',
    src: '/scenes_of_prayer_mountain/image_1.png',
    imageFallback: '/scenes_of_prayer_mountain/image_1.png',
    alt: 'Prayer Mountain Scenic View 1',
  },
  {
    id: 'sc-2',
    src: '/scenes_of_prayer_mountain/image_2.png',
    imageFallback: '/scenes_of_prayer_mountain/image_2.png',
    alt: 'Prayer Mountain Scenic View 2',
  },
  {
    id: 'sc-3',
    src: '/scenes_of_prayer_mountain/image_3.png',
    imageFallback: '/scenes_of_prayer_mountain/image_3.png',
    alt: 'Prayer Mountain Scenic View 3',
  },
  {
    id: 'sc-4',
    src: '/scenes_of_prayer_mountain/image_4.png',
    imageFallback: '/scenes_of_prayer_mountain/image_4.png',
    alt: 'Prayer Mountain Scenic View 4',
  },
  {
    id: 'sc-5',
    src: '/scenes_of_prayer_mountain/image_5.png',
    imageFallback: '/scenes_of_prayer_mountain/image_5.png',
    alt: 'Prayer Mountain Scenic View 5',
  },
  {
    id: 'sc-6',
    src: '/scenes_of_prayer_mountain/image_6.png',
    imageFallback: '/scenes_of_prayer_mountain/image_6.png',
    alt: 'Prayer Mountain Scenic View 6',
  },
  {
    id: 'sc-7',
    src: '/scenes_of_prayer_mountain/image_7.png',
    imageFallback: '/scenes_of_prayer_mountain/image_7.png',
    alt: 'Prayer Mountain Scenic View 7',
  },
  {
    id: 'sc-8',
    src: '/scenes_of_prayer_mountain/image_8.png',
    imageFallback: '/scenes_of_prayer_mountain/image_8.png',
    alt: 'Prayer Mountain Scenic View 8',
  },
]

const DEFAULT_ROW2_PHOTOS: ScenePhotoItem[] = [
  {
    id: 'sc-9',
    src: '/scenes_of_prayer_mountain/image_9.png',
    imageFallback: '/scenes_of_prayer_mountain/image_9.png',
    alt: 'Prayer Mountain Scenic View 9',
  },
  {
    id: 'sc-10',
    src: '/scenes_of_prayer_mountain/image_10.png',
    imageFallback: '/scenes_of_prayer_mountain/image_10.png',
    alt: 'Prayer Mountain Scenic View 10',
  },
  {
    id: 'sc-11',
    src: '/scenes_of_prayer_mountain/image_11.png',
    imageFallback: '/scenes_of_prayer_mountain/image_11.png',
    alt: 'Prayer Mountain Scenic View 11',
  },
  {
    id: 'sc-12',
    src: '/scenes_of_prayer_mountain/image_12.png',
    imageFallback: '/scenes_of_prayer_mountain/image_12.png',
    alt: 'Prayer Mountain Scenic View 12',
  },
  {
    id: 'sc-13',
    src: '/scenes_of_prayer_mountain/image_13.png',
    imageFallback: '/scenes_of_prayer_mountain/image_13.png',
    alt: 'Prayer Mountain Scenic View 13',
  },
  {
    id: 'sc-14',
    src: '/scenes_of_prayer_mountain/image_14.png',
    imageFallback: '/scenes_of_prayer_mountain/image_14.png',
    alt: 'Prayer Mountain Scenic View 14',
  },
  {
    id: 'sc-15',
    src: '/scenes_of_prayer_mountain/image_15.png',
    imageFallback: '/scenes_of_prayer_mountain/image_15.png',
    alt: 'Prayer Mountain Scenic View 15',
  },
  {
    id: 'sc-16',
    src: '/scenes_of_prayer_mountain/image_16.png',
    imageFallback: '/scenes_of_prayer_mountain/image_16.png',
    alt: 'Prayer Mountain Scenic View 16',
  },
]

const buildSeamlessMarquee = (items: IndexedScenePhotoItem[], minHalfCount = 8) => {
  if (!items || items.length === 0) return []
  let oneHalf: IndexedScenePhotoItem[] = []
  while (oneHalf.length < minHalfCount) {
    oneHalf = [...oneHalf, ...items]
  }
  return [...oneHalf, ...oneHalf]
}

export const ScenesSection: React.FC<ScenesSectionProps> = ({
  headerTitle = 'SCENES OF PRAYER MOUNTAIN',
  row1Photos,
  row2Photos,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const displayTitle = headerTitle || 'SCENES OF PRAYER MOUNTAIN'
  const activeRow1 = row1Photos && row1Photos.length > 0 ? row1Photos : DEFAULT_ROW1_PHOTOS
  const activeRow2 = row2Photos && row2Photos.length > 0 ? row2Photos : DEFAULT_ROW2_PHOTOS

  const { row1Duplicated, row2Duplicated, lightboxItems } = useMemo(() => {
    const indexedRow1: IndexedScenePhotoItem[] = activeRow1.map((photo, idx) => ({
      ...photo,
      resolvedUrl: getMediaUrl(
        photo.image,
        photo.imageFallback || photo.src || '/figma-assets/36eda1c5a6d082acb6e73e8881c8595815a11a60.png'
      ),
      lightboxIndex: idx,
    }))

    const indexedRow2: IndexedScenePhotoItem[] = activeRow2.map((photo, idx) => ({
      ...photo,
      resolvedUrl: getMediaUrl(
        photo.image,
        photo.imageFallback || photo.src || '/figma-assets/38c0e2d311bde0d312937a97c60e92a2e2d34116.png'
      ),
      lightboxIndex: indexedRow1.length + idx,
    }))

    const items: SacredLightboxItem[] = [...indexedRow1, ...indexedRow2].map((photo) => ({
      src: photo.resolvedUrl,
      alt: photo.alt || 'Prayer Mountain Scene',
      caption: photo.alt || displayTitle,
      category: displayTitle,
    }))

    return {
      row1Duplicated: buildSeamlessMarquee(indexedRow1),
      row2Duplicated: buildSeamlessMarquee(indexedRow2),
      lightboxItems: items,
    }
  }, [activeRow1, activeRow2, displayTitle])

  const pausedStyle = lightboxIndex !== null ? { animationPlayState: 'paused' as const } : undefined

  return (
    <section className="relative overflow-hidden select-none" data-node-id="279:2081">
      {/* Luminous Sapphire Header Bar */}
      <EditorialSectionHeader
        title={displayTitle}
        variant="atmospheric"
      />

      <SacredCanvas tone="pure-light" className="pt-6 sm:pt-8 md:pt-10 pb-10 sm:pb-14 md:pb-16">
        {/* 2-Row Opposite Direction Marquee Gallery */}
        <RevealOnScroll direction="up" distance={20} duration={0.7} delay={0.1} className="flex flex-col gap-4 sm:gap-6">
          {/* Row 1: Leftward slider */}
          <div className="relative w-full overflow-hidden">
            <div className="animate-marquee-left flex gap-4 sm:gap-6 py-1" style={pausedStyle}>
              {row1Duplicated.map((photo, index) => (
                <div
                  key={`r1-${photo.id || index}-${index}`}
                  role="button"
                  tabIndex={0}
                  data-cursor="View"
                  aria-label={`View ${photo.alt || 'Prayer Mountain Scene'}`}
                  onClick={() => setLightboxIndex(photo.lightboxIndex)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setLightboxIndex(photo.lightboxIndex)
                    }
                  }}
                  className="relative flex-shrink-0 w-[220px] sm:w-[300px] md:w-[367px] h-[140px] sm:h-[180px] md:h-[220px] rounded-[14px] sm:rounded-[18px] md:rounded-[20px] overflow-hidden shadow-md border border-slate-200 hover:border-[#efbf04] bg-slate-900 group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                >
                  <Image
                    src={photo.resolvedUrl}
                    alt={photo.alt || 'Prayer Mountain Scene'}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <MarqueeMagnifierBadge />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Rightward slider */}
          <div className="relative w-full overflow-hidden">
            <div className="animate-marquee-right flex gap-4 sm:gap-6 py-1" style={pausedStyle}>
              {row2Duplicated.map((photo, index) => (
                <div
                  key={`r2-${photo.id || index}-${index}`}
                  role="button"
                  tabIndex={0}
                  data-cursor="View"
                  aria-label={`View ${photo.alt || 'Prayer Mountain Scene'}`}
                  onClick={() => setLightboxIndex(photo.lightboxIndex)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setLightboxIndex(photo.lightboxIndex)
                    }
                  }}
                  className="relative flex-shrink-0 w-[220px] sm:w-[300px] md:w-[367px] h-[140px] sm:h-[180px] md:h-[220px] rounded-[14px] sm:rounded-[18px] md:rounded-[20px] overflow-hidden shadow-md border border-slate-200 hover:border-[#efbf04] bg-slate-900 group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                >
                  <Image
                    src={photo.resolvedUrl}
                    alt={photo.alt || 'Prayer Mountain Scene'}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <MarqueeMagnifierBadge />
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </SacredCanvas>

      <SacredLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  )
}
