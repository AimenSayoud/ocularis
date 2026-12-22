'use client'

import React, { useState } from 'react'
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Approach } from '@/components/sections/Approach'
import { AppShowcase } from '@/components/sections/AppShowcase'
import { InteractiveDemo } from '@/components/sections/InteractiveDemo'
import { RulesAndCommitments } from '@/components/sections/RulesAndCommitments'
import { LeversSection } from '@/components/sections/LeversSection'
import { WellbeingSection } from '@/components/sections/WellbeingSection'
import { ComparisonSection } from '@/components/sections/ComparisonSection'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { FaqSection } from '@/components/sections/FaqSection'
import { DownloadCta } from '@/components/sections/DownloadCta'
import { Footer } from '@/components/sections/Footer'
import { IosWaitlistModal } from '@/components/sections/IosWaitlistModal'
import { MobileFloatingDock } from '@/components/mobile/MobileFloatingDock'

const androidHref = 'https://play.google.com/store/apps/details?id=dev.ocularis.app'
const apkHref = 'https://github.com/AimenSayoud/solbrim-android/releases/latest'

export default function Page() {
  const [isIosModalOpen, setIsIosModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col justify-between w-full max-w-full overflow-x-clip">
      {/* Accessible Skip to Main Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--moss)] focus:text-[#0b0d0e] focus:font-semibold focus:rounded-lg shadow-lg"
      >
        Skip to main content
      </a>

      {/* Navigation with Sliding Pill Scroll-Spy */}
      <Navbar
        androidHref={androidHref}
        onOpenIosModal={() => setIsIosModalOpen(true)}
      />

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="w-full max-w-full overflow-x-clip">
        {/* Hero Section with Real App Screenshot in Hardware Frame */}
        <Hero
          androidHref={androidHref}
          apkHref={apkHref}
          onOpenIosModal={() => setIsIosModalOpen(true)}
        />

        {/* Philosophy & Anti-Streak Manifesto */}
        <Approach />

        {/* Apple/Linear-Style Sticky Hardware Scrubber & Real App Showcase */}
        <AppShowcase />

        {/* Interactive 4 Levers In-Browser Simulator with Web Audio & SpotlightCards */}
        <InteractiveDemo />

        {/* Rules vs Commitments & Asymmetric Strict Lock */}
        <RulesAndCommitments />

        {/* The 4 Levers Detailed Behavioral Breakdown */}
        <LeversSection />

        {/* Wellbeing, 20-20-20 Eye Rest & Real App Compliance */}
        <WellbeingSection />

        {/* Competitive Comparison Grid vs Opal / Freedom */}
        <ComparisonSection />

        {/* 3-Step Setup */}
        <HowItWorks />

        {/* FAQ Accordion */}
        <FaqSection />

        {/* Bottom CTA */}
        <DownloadCta
          androidHref={androidHref}
          apkHref={apkHref}
          onOpenIosModal={() => setIsIosModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* iOS Beta Waitlist Modal */}
      <IosWaitlistModal
        isOpen={isIosModalOpen}
        onClose={() => setIsIosModalOpen(false)}
      />

      {/* Mobile Floating Island Command Dock (Thumb Zone Ergonomics) */}
      <MobileFloatingDock
        onOpenIosModal={() => setIsIosModalOpen(true)}
      />
    </div>
  )
}
