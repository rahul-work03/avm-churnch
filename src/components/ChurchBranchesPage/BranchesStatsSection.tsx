'use client'

import React, { useMemo } from 'react'
import { StaggerContainer, StaggerItem } from '@/components/ui/reveal'
import { SacredCanvas } from '@/components/ui/sacred-canvas'
import { CountUp } from '@/components/ui/count-up'
import { computeBranchSummaryStats, type BranchItem } from './branchCoordinates'

export interface BranchesStatsSectionProps {
  nationalBranches?: BranchItem[] | null
  internationalBranches?: BranchItem[] | null
}

export const BranchesStatsSection: React.FC<BranchesStatsSectionProps> = ({
  nationalBranches,
  internationalBranches,
}) => {
  const stats = useMemo(() => {
    const summary = computeBranchSummaryStats({
      nationalBranches,
      internationalBranches,
    })
    return [
      { value: `${summary.totalCenters}+`, label: 'Worship Centers' },
      { value: `${summary.nationsCount}+`, label: 'Nations Reached' },
      { value: `${summary.nationalCount}+`, label: 'Branches in India' },
      { value: `${summary.internationalCount}+`, label: 'International Branches' },
    ]
  }, [nationalBranches, internationalBranches])

  return (
    <section className="relative overflow-hidden shadow-lg border-y border-[#efbf04]/25">
      <SacredCanvas tone="midnight-sapphire" className="py-8 sm:py-10 md:py-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer
            staggerDelay={0.1}
            className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-2 sm:gap-4 items-center"
          >
            {stats.map((stat, idx) => (
              <StaggerItem
                key={stat.label}
                direction="up"
                distance={18}
                duration={0.55}
                className={`text-center px-2 sm:px-5 ${
                  idx % 2 === 0 ? 'border-r border-amber-400/20 md:border-r' : ''
                } ${idx === 1 ? 'md:border-r md:border-amber-400/20' : ''} ${
                  idx === stats.length - 1 ? 'border-r-0 md:border-r-0' : ''
                }`}
              >
                <p className="font-philosopher font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe787] via-[#efbf04] to-[#d4a302] text-2xl sm:text-3xl md:text-4xl lg:text-[44px] tracking-tight leading-none">
                  <CountUp value={stat.value} duration={1.8} delay={0.15 + idx * 0.1} />
                </p>
                <p className="font-poppins text-slate-200 text-xs sm:text-sm md:text-base lg:text-[18px] mt-1.5 sm:mt-2 leading-tight">
                  {stat.label}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SacredCanvas>
    </section>
  )
}
