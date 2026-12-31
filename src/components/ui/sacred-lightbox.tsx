'use client'

import React, { useEffect, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

export interface SacredLightboxItem {
  src: string
  alt?: string
  caption?: string
  category?: string
}

export interface SacredLightboxModalProps {
  items: SacredLightboxItem[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}

export interface MarqueeMagnifierBadgeProps {
  position?: 'center' | 'top-right'
}

export const MarqueeMagnifierBadge: React.FC<MarqueeMagnifierBadgeProps> = ({
  position = 'center',
}) => {
  if (position === 'top-right') {
    return (
      <div className="pointer-events-none absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#122f4a]/85 backdrop-blur-md text-[#efbf04] border border-[#efbf04]/45 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg">
          <ZoomIn className="w-4 h-4" />
        </div>
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#122f4a]/85 backdrop-blur-md text-[#efbf04] border border-[#efbf04]/45 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg">
        <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" />
      </div>
    </div>
  )
}

export const SacredLightboxModal: React.FC<SacredLightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handlePrev = useCallback(() => {
    if (activeIndex === null || items.length === 0) return
    onNavigate(activeIndex > 0 ? activeIndex - 1 : items.length - 1)
  }, [activeIndex, items.length, onNavigate])

  const handleNext = useCallback(() => {
    if (activeIndex === null || items.length === 0) return
    onNavigate(activeIndex < items.length - 1 ? activeIndex + 1 : 0)
  }, [activeIndex, items.length, onNavigate])

  useEffect(() => {
    if (activeIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, onClose, handlePrev, handleNext])

  if (!mounted) return null

  const currentItem =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
      ? items[activeIndex]
      : null

  return createPortal(
    <AnimatePresence>
      {activeIndex !== null && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6 select-none"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.caption || currentItem.alt || 'Photo preview'}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 z-50 p-2.5 rounded-full bg-white/10 hover:bg-[#efbf04] hover:text-black text-white transition-all duration-300 cursor-pointer shadow-lg"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Prev Arrow */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handlePrev()
              }}
              className="absolute left-2.5 sm:left-8 z-50 p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-[#efbf04] hover:text-black text-white transition-all duration-300 cursor-pointer shadow-lg flex items-center justify-center"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Right Next Arrow */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleNext()
              }}
              className="absolute right-2.5 sm:right-8 z-50 p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-[#efbf04] hover:text-black text-white transition-all duration-300 cursor-pointer shadow-lg flex items-center justify-center"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Lightbox Content Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] flex flex-col items-center justify-center bg-[#0e141c] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#efbf04]/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)]"
          >
            <div className="relative w-full max-w-4xl h-[52vh] sm:h-[65vh] bg-black">
              <Image
                key={currentItem.src}
                src={currentItem.src}
                alt={currentItem.alt || 'High resolution gallery photo'}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-contain"
                priority
              />
            </div>

            {/* Lightbox Metadata Bar */}
            <div className="w-full p-4 sm:p-6 bg-[#090e15] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="text-left">
                {currentItem.category && (
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#efbf04]/15 text-[#efbf04] text-[11px] font-semibold uppercase tracking-wider mb-1">
                    {currentItem.category}
                  </span>
                )}
                <h3 className="text-white font-medium text-sm sm:text-base font-lato">
                  {currentItem.caption || currentItem.alt}
                </h3>
              </div>

              <div className="text-white/50 text-xs sm:text-sm font-sans flex-shrink-0">
                {activeIndex + 1} / {items.length}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
