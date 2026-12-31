'use client'

import React from 'react'
import { BranchesHeroSection } from './BranchesHeroSection'
// import { BranchesStatsSection } from './BranchesStatsSection'
import { HeadBranchSection } from './HeadBranchSection'
import { BranchesDirectorySection } from './BranchesDirectorySection'

interface ChurchBranchesPageProps {
  data?: any
}

export const ChurchBranchesPage: React.FC<ChurchBranchesPageProps> = ({ data }) => {
  return (
    <main className="min-h-screen bg-white text-[#0b0c1c] antialiased selection:bg-[#efbf04]/30 selection:text-[#0b0c1c] pb-16 sm:pb-24">
      {/* 1. Hero / Overview (Interactive 3D Globe with Golden Branch Dots & GSAP Scroll Zoom) */}
      <BranchesHeroSection
        heroHeaderTitle={data?.heroHeaderTitle}
        heroSubtitle={data?.heroSubtitle}
        heroDescription={data?.heroDescription}
        heroVideo={data?.heroVideo}
        heroVideoFallback={data?.heroVideoFallback}
        bannerVideoUrl={data?.bannerVideoUrl}
        heroBannerImage={data?.heroBannerImage}
        heroBannerFallback={data?.heroBannerFallback}
        heroBannerAlt={data?.heroBannerAlt}
        headBranchTitle={data?.headBranchTitle}
        headBranchMapIframe={data?.headBranchMapIframe}
        nationalBranches={data?.nationalBranches}
        internationalBranches={data?.internationalBranches}
      />

      {/* 2. Global Branch Reach Stats Section (Right after Hero) */}
      {/* <BranchesStatsSection
        nationalBranches={data?.nationalBranches}
        internationalBranches={data?.internationalBranches}
      /> */}

      {/* 3. Head Branch Punjab Khambra (Atmospheric header with edge-to-edge Gold Bars + Luxury Framed Map) */}
      <HeadBranchSection
        headBranchTitle={data?.headBranchTitle}
        headBranchSubtitle={data?.headBranchSubtitle}
        headBranchMapIframe={data?.headBranchMapIframe}
        headBranchMapImage={data?.headBranchMapImage}
        headBranchMapFallback={data?.headBranchMapFallback}
        headBranchHelperText={data?.headBranchHelperText}
      />

      {/* 4. National & International Church Branches Directory (Search + Pill Switcher + Luxury Cards Grid) */}
      <BranchesDirectorySection
        directoryHeaderTitle={data?.directoryHeaderTitle}
        nationalBranches={data?.nationalBranches}
        internationalBranches={data?.internationalBranches}
      />
    </main>
  )
}
