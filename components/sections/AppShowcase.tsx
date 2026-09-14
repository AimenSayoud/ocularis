'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import {
  Shield,
  Flag,
  Clock,
  Headphones,
  Eye,
  BarChart3,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react'
import { playTactileClick } from '@/lib/sound'
import { triggerHaptic } from '@/lib/haptics'

interface ShowcaseStep {
  id: string
  label: string
  icon: React.ElementType
  title: string
  subtitle: string
  quote: string
  image: string
  alt: string
  badge: string
  highlights: { title: string; desc: string }[]
}

const STEPS: ShowcaseStep[] = [
  {
    id: 'today',
    label: 'Today Dashboard',
    icon: Shield,
    title: 'Your daily center of gravity.',
    subtitle: 'Everything at a calm glance: screen time distribution, positive commitments, and eye care status.',
    quote: '5h 41m screen time today · Tap to cycle top apps',
    image: '/screenshots/app-today.png',
    alt: 'Ocularis Today Dashboard with circular screen time gauge and DO commitments',
    badge: 'Multi-Segment Ring',
    highlights: [
      {
        title: 'Multi-Segment Time Ring',
        desc: 'Visualizes hours across top applications (Chrome, Google, Gmail) without shame-inducing red alerts.',
      },
      {
        title: 'DO Commitments on Home Screen',
        desc: 'Direct visibility into what you actually planned to do today (Reading, Spanish) with hours remaining.',
      },
      {
        title: 'Instant Eye Care Toggle',
        desc: 'Track completed 20-20-20 eye breaks in real-time with an unobtrusive toggle switch.',
      },
    ],
  },
  {
    id: 'commitments',
    label: 'The "Do" Philosophy',
    icon: Flag,
    title: 'What you are choosing to pursue.',
    subtitle: 'App blockers only preach restraint. Ocularis champions positive intent with direct app launching.',
    quote: 'What you meant to do, as opposed to what you meant not to.',
    image: '/screenshots/app-commitments.png',
    alt: 'Ocularis Commitments screen showing positive daily goals and direct app launch buttons',
    badge: 'Intentional Launchers',
    highlights: [
      {
        title: 'Direct App Launcher (▶ Open app)',
        desc: 'Launch your reading app or language learning tool directly from your commitment card.',
      },
      {
        title: 'Rolling 7-Day Consistency',
        desc: 'Replaces fragile 100-day streaks with compassionate weekly circle markers that never punish life interruptions.',
      },
      {
        title: 'Target Time Deficits',
        desc: 'Shows exactly how many minutes are needed today to meet your deliberate personal goals.',
      },
    ],
  },
  {
    id: 'island',
    label: 'Island Timer & Rules',
    icon: Clock,
    title: 'Gentle friction, right in the flow.',
    subtitle: 'A discreet floating capsule keeps you aware while inside apps, with customizable pause buffers.',
    quote: 'Island timer: Test 5s, 10s, 15s, 30s, or 60s friction delays',
    image: '/screenshots/app-island-focus-modes.png',
    alt: 'Ocularis Island Timer and Focus Modes screen with floating HUD capsule',
    badge: '5s–60s Delay Buffer',
    highlights: [
      {
        title: 'Floating Island HUD Capsule',
        desc: 'A soft ambient pill remains visible in the status bar (e.g. "Google · 51m 11s") to prevent unconscious trance scrolling.',
      },
      {
        title: '5s–60s Interactive Friction Buffer',
        desc: 'Fine-tune the pause duration on apps to watch, with an interactive test trigger right in the settings.',
      },
      {
        title: 'Contextual Quick Modes',
        desc: 'One-tap protection profiles tailored for meetings or resting sore eyes.',
      },
    ],
  },
  {
    id: 'focus',
    label: 'Focus & Soundscapes',
    icon: Headphones,
    title: 'Deep work with acoustic calm.',
    subtitle: 'Built-in audio environments engineered to anchor your attention during timed focus blocks.',
    quote: 'Focus Mode · 1h 29m remaining · 🎧 Brown Noise & 40 Hz Beats',
    image: '/screenshots/app-focus-mode.png',
    alt: 'Ocularis Focus Mode with integrated audio soundscape player',
    badge: 'Brown Noise Audio',
    highlights: [
      {
        title: 'Brown Noise & 40 Hz Binaural Beats',
        desc: 'Integrated soundscapes silence room distraction and enhance cognitive flow without switching to YouTube.',
      },
      {
        title: 'Active Focus Flight Banner',
        desc: 'Displays remaining time, category rules, and quick audio controls directly atop the dashboard.',
      },
      {
        title: 'Automatic Block Durations',
        desc: 'Choose from structured 90-minute Focus or 120-minute Deep Work blocks with custom app allowances.',
      },
    ],
  },
  {
    id: 'eye-care',
    label: '20-20-20 Eye Care',
    icon: Eye,
    title: 'Physical relief for screen strain.',
    subtitle: 'Comprehensive eye rest tracking based on the ophthalmologist-recommended 20-20-20 rule.',
    quote: 'Twenty minutes of use, twenty seconds of rest. Both are yours to change.',
    image: '/screenshots/app-eye-rest.png',
    alt: 'Ocularis Eye Rest and Compliance screen showing 20-20-20 adherence timeline',
    badge: 'Haptic Buzz Alerts',
    highlights: [
      {
        title: 'Daily Break Compliance Timeline',
        desc: 'Chronological timeline dot-strip showing breaks taken (teal), skipped (amber), and blocked (coral) over 24 hours.',
      },
      {
        title: 'Mindful Eye Habits per App',
        desc: 'Audits which apps induce the most eye fatigue (e.g. Chrome 42% most mindful, Google 20% needs care).',
      },
      {
        title: 'Haptic Buzz Alerts',
        desc: 'Vibration feedback at break start and end so you can look out the window without staring at a countdown timer.',
      },
    ],
  },
  {
    id: 'stats',
    label: 'Humanized Stats',
    icon: BarChart3,
    title: 'Metrics that measure what counts.',
    subtitle: 'Replaces vanity statistics with device pick-ups and concrete reclaimed hours.',
    quote: 'Ranked by minutes moved, not by percentage — a 300% rise on four minutes is noise.',
    image: '/screenshots/app-stats-what-changed.png',
    alt: 'Ocularis What Changed screen showing hours reclaimed from specific apps',
    badge: 'Pick-ups Counter',
    highlights: [
      {
        title: 'Concrete Reclaimed Time',
        desc: 'Calculates exact hours freed up: -18h 15m on Chrome, -6h 33m on Google, -5h 58m on Telegram.',
      },
      {
        title: 'Device Pick-ups Counter',
        desc: 'Tracks compulsive phone checking reflexes (e.g. 150 pickups/day) alongside total screen time.',
      },
      {
        title: 'Hourly Activity Histogram',
        desc: 'Maps usage against your personal baseline curve to reveal your peak vulnerability windows.',
      },
    ],
  },
]

export function AppShowcase() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isHoveringPhone, setIsHoveringPhone] = useState(false)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 })
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [touchStartY, setTouchStartY] = useState<number | null>(null)

  // Touch swipe gesture handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX)
    setTouchStartY(e.touches[0].clientY)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || touchStartY === null) return
    const diffX = e.changedTouches[0].clientX - touchStartX
    const diffY = e.changedTouches[0].clientY - touchStartY
    // Check if horizontal swipe with at least 35px threshold
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 35) {
      if (diffX < 0) {
        goToNext()
      } else {
        goToPrev()
      }
    }
    setTouchStartX(null)
    setTouchStartY(null)
  }

  const selectTab = (index: number) => {
    triggerHaptic('selection')
    setActiveIndex(index)
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      const totalHeight = containerRef.current.offsetHeight - window.innerHeight
      if (totalHeight > 0) {
        const targetProgress = (index + 0.3) / STEPS.length
        const currentScrollY = window.scrollY || window.pageYOffset
        const containerTop = currentScrollY + rect.top
        const targetScroll = containerTop + targetProgress * totalHeight
        window.scrollTo({ top: targetScroll, behavior: 'smooth' })
      }
    }
  }

  const goToNext = () => {
    triggerHaptic('selection')
    const next = activeIndex < STEPS.length - 1 ? activeIndex + 1 : 0
    selectTab(next)
  }

  const goToPrev = () => {
    triggerHaptic('selection')
    const prev = activeIndex > 0 ? activeIndex - 1 : STEPS.length - 1
    selectTab(prev)
  }

  // Interactive Scroll-Scrubbing Listener
  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!containerRef.current) {
            ticking = false
            return
          }
          const rect = containerRef.current.getBoundingClientRect()
          const totalHeight = containerRef.current.offsetHeight - window.innerHeight
          if (totalHeight <= 0) {
            ticking = false
            return
          }

          // Calculate normalized progress within this runway
          const scrollDistance = -rect.top
          const progress = Math.min(Math.max(scrollDistance / totalHeight, 0), 1)
          setScrollProgress(progress)

          // Auto-step when user is scrolling through this runway
          if (rect.top <= 80 && rect.bottom >= window.innerHeight - 80) {
            const stepIndex = Math.min(
              Math.floor(progress * STEPS.length),
              STEPS.length - 1
            )
            setActiveIndex((prev) => {
              if (prev !== stepIndex) {
                triggerHaptic('selection')
                return stepIndex
              }
              return prev
            })
          }

          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Desktop Keyboard Shortcuts (ArrowLeft / ArrowRight) when section is active in viewport
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.getAttribute('contenteditable') === 'true'
      ) {
        return
      }

      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const isVisible = rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25

      if (isVisible) {
        if (e.key === 'ArrowRight') {
          e.preventDefault()
          goToNext()
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault()
          goToPrev()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex])

  // Mouse tilt on phone frame (Desktop)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5 // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setMouseOffset({ x, y })
  }

  const currentStep = STEPS[activeIndex] || STEPS[0]

  // Calculate 3D subtle rotation
  const tiltX = isHoveringPhone
    ? mouseOffset.y * -10
    : (scrollProgress - 0.5) * -6
  const tiltY = isHoveringPhone
    ? mouseOffset.x * 12
    : Math.sin(scrollProgress * Math.PI) * 5

  return (
    <section
      ref={containerRef}
      className="relative bg-[var(--background)] border-t border-[var(--border)] min-h-[250vh] md:min-h-[300vh]"
      id="app-tour"
    >
      {/* 
        Sticky stage locked to 100svh across both Mobile and Desktop.
        - On mobile: A focused, thumb-friendly vertical showcase where scroll scrubs smoothly through the 6 screens.
        - On desktop: A 2-column layout with 3D tilt, narrative cards, and bullet points.
      */}
      <div className="sticky top-0 h-svh w-full flex items-center justify-center overflow-hidden px-4 sm:px-6">
        {/* Ambient Radial Spotlight */}
        <div
          className="absolute w-[min(600px,90vw)] h-[min(600px,90vw)] rounded-full bg-[var(--moss)]/10 blur-[130px] pointer-events-none transition-transform duration-700 -z-10"
          style={{
            transform: `translate(${(activeIndex - 2.5) * 80}px, ${(scrollProgress - 0.5) * 60}px)`,
          }}
        />

        {/* ============================================================ */}
        {/* 1. MOBILE VIEW (< md): Pinned, compact, 100% visible stage */}
        {/* ============================================================ */}
        <div className="md:hidden w-full h-full max-h-svh flex flex-col justify-between items-center py-3 select-none max-w-sm mx-auto">
          {/* Top Header: Badge, Title & Micro Tabs */}
          <div className="w-full text-center shrink-0 space-y-1 pt-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-[10px] font-mono text-[var(--moss)] uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3 h-3" />
              <span>0{activeIndex + 1} / 0{STEPS.length} · {currentStep.badge}</span>
            </div>

            <h2 className="text-base sm:text-lg font-serif font-normal text-[var(--foreground)] tracking-tight leading-tight line-clamp-1">
              {currentStep.title}
            </h2>

            <p className="text-[11px] text-[var(--muted)] line-clamp-1 max-w-xs mx-auto leading-normal">
              {currentStep.subtitle}
            </p>

            {/* Micro Tab Chips */}
            <div className="flex items-center justify-center gap-1 overflow-x-auto py-1 no-scrollbar max-w-full">
              {STEPS.map((step, idx) => (
                <button
                  key={step.id}
                  onClick={() => selectTab(idx)}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-all whitespace-nowrap ${
                    activeIndex === idx
                      ? 'bg-[var(--moss)] text-[#0b0d0e] font-bold shadow-xs'
                      : 'bg-[var(--card)]/60 text-[var(--muted)] border border-[var(--border)]'
                  }`}
                >
                  {step.label.split('·')[1]?.trim() || step.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Center: Hardware Phone Frame with Cross-Fade & Touch-Swipe */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative my-auto shrink-0 h-[min(370px,46svh)] w-auto aspect-[9/19.5] max-w-[210px] rounded-[36px] p-2 bg-gradient-to-b from-[#3a3f42] via-[#1a1d1e] to-[#0f1112] border border-[#484e51] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.95)] select-none"
          >
            {/* Speaker / Camera Notch */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-black border border-[#2a2e30] z-40 shadow-inner" />

            {/* Screen Stack with Cross-Fade */}
            <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-black border border-[#1f2325]">
              {STEPS.map((step, idx) => (
                <div
                  key={step.id}
                  className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                    activeIndex === idx
                      ? 'opacity-100 pointer-events-auto'
                      : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="210px"
                    className="object-cover object-top"
                    priority={idx === 0}
                  />
                </div>
              ))}
            </div>

            {/* Specular Glare Reflection */}
            <div className="absolute inset-0 rounded-[36px] pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent" />
          </div>

          {/* Bottom Area: Highlight Capsule & Navigation Controls */}
          <div className="w-full shrink-0 pb-2 space-y-2 max-w-xs mx-auto">
            {/* Highlight Capsule */}
            <div className="px-2.5 py-1 rounded-xl bg-[var(--card)]/90 border border-[var(--border)] text-center shadow-xs">
              <div className="text-[10px] font-mono text-[var(--moss)] uppercase tracking-wider truncate font-semibold">
                {currentStep.highlights[0]?.title}
              </div>
              <div className="text-[10px] text-[var(--muted)] truncate">
                {currentStep.highlights[0]?.desc}
              </div>
            </div>

            {/* Prev / Next & Dots Controller */}
            <div className="flex items-center justify-between px-1">
              <button
                onClick={goToPrev}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-[11px] font-semibold text-[var(--foreground)] active:scale-95 transition-all shadow-xs hover:border-[var(--moss)]/40"
                aria-label="Previous app screen"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-[var(--moss)]" />
                <span>Prev</span>
              </button>

              {/* 6 Step Dots */}
              <div className="flex items-center gap-1.5">
                {STEPS.map((step, idx) => (
                  <button
                    key={step.id}
                    onClick={() => selectTab(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === idx
                        ? 'w-5 bg-[var(--moss)] shadow-[0_0_8px_rgba(239,187,101,0.5)]'
                        : 'w-1.5 bg-[var(--border)]'
                    }`}
                    aria-label={`Go to ${step.label}`}
                  />
                ))}
              </div>

              <button
                onClick={goToNext}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-[11px] font-semibold text-[var(--foreground)] active:scale-95 transition-all shadow-xs hover:border-[var(--moss)]/40"
                aria-label="Next app screen"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5 text-[var(--moss)]" />
              </button>
            </div>

            {/* Scroll or Swipe to scrub hint */}
            <div className="text-center text-[9px] font-mono uppercase tracking-widest text-[var(--muted)]/60">
              ↕ Scroll page or ↔ swipe phone to scrub
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. DESKTOP VIEW (>= md): 2-Column Grid with 3D Tilt & Cards */}
        {/* ============================================================ */}
        <div className="hidden md:grid max-w-6xl 2xl:max-w-7xl w-full mx-auto grid-cols-12 gap-6 lg:gap-10 items-center z-10 py-4">
          {/* Left Narrative Stepper (7 Cols) */}
          <div className="col-span-7 flex flex-col justify-center space-y-3.5 lg:space-y-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-[11px] font-semibold text-[var(--moss)] uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Interactive Hardware Scrubber</span>
              </div>
              <h2 className="text-fluid-h2 font-serif font-normal text-[var(--foreground)] tracking-tight leading-tight">
                Scroll to scrub through<br />
                <em className="text-[var(--moss)] not-italic italic">the Ocularis experience.</em>
              </h2>
            </div>

            {/* Micro Tab Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {STEPS.map((step, idx) => {
                const isSelected = activeIndex === idx
                return (
                  <button
                    key={step.id}
                    onClick={() => selectTab(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                      isSelected
                        ? 'bg-[var(--moss)] text-[#0b0d0e] shadow-md font-semibold'
                        : 'bg-[var(--card)]/60 text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)]'
                    }`}
                  >
                    {step.label.split('·')[1]?.trim() || step.label}
                  </button>
                )
              })}
            </div>

            {/* Active Narrative Card */}
            <div className="p-5 md:p-6 rounded-2xl sm:rounded-3xl bg-[var(--card)] border border-[var(--border)] shadow-2xl relative overflow-hidden transition-all duration-300 select-none">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-[11px] uppercase font-mono tracking-widest text-[var(--moss)] font-semibold">
                  {currentStep.label}
                </span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[var(--moss)]/15 text-[var(--moss)] border border-[var(--moss)]/30">
                  {currentStep.badge}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif font-normal text-[var(--foreground)] tracking-tight mb-1.5">
                {currentStep.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed mb-3">
                {currentStep.subtitle}
              </p>

              {/* Quote box (hidden on short laptop screens < 740px to fit comfortably) */}
              <div className="hidden min-[740px]:block p-2.5 rounded-xl bg-[var(--background)] border border-[var(--moss)]/30 text-xs text-[var(--moss)] font-serif italic mb-3">
                &ldquo;{currentStep.quote}&rdquo;
              </div>

              {/* Bullet highlights */}
              <div className="space-y-2">
                {currentStep.highlights.map((item) => (
                  <div key={item.title} className="flex items-start gap-2.5 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--moss)] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[var(--foreground)] mr-1.5">{item.title}:</span>
                      <span className="text-[var(--muted)]">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress Scrub Bar & Desktop Navigation Controls */}
              <div className="flex pt-3 mt-3 sm:pt-4 sm:mt-4 border-t border-[var(--border)]/60 items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={goToPrev}
                    className="p-1.5 rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--moss)]/40 transition-colors active:scale-95"
                    aria-label="Previous screen"
                    title="Previous screen (←)"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={goToNext}
                    className="p-1.5 rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--moss)]/40 transition-colors active:scale-95"
                    aria-label="Next screen"
                    title="Next screen (→)"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[var(--muted)]">
                    <kbd className="font-semibold text-[var(--foreground)]">←</kbd>
                    <kbd className="font-semibold text-[var(--foreground)]">→</kbd>
                  </span>
                </div>

                <div className="flex-1 max-w-xs bg-[var(--border)] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[var(--moss)] h-full transition-all duration-200 ease-out"
                    style={{
                      width: `${((activeIndex + 1) / STEPS.length) * 100}%`,
                    }}
                  />
                </div>

                <span className="font-mono text-[11px] text-[var(--muted)] shrink-0">
                  {activeIndex + 1} of {STEPS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Pinned 3D Hardware Phone Frame (5 Cols) */}
          <div
            className="col-span-5 flex flex-col justify-center items-center relative [perspective:1400px]"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHoveringPhone(true)}
            onMouseLeave={() => {
              setIsHoveringPhone(false)
              setMouseOffset({ x: 0, y: 0 })
            }}
          >
            <div
              className="relative h-[min(440px,52svh)] w-auto aspect-[9/19.5] max-w-[235px] mx-auto rounded-[38px] p-2 bg-gradient-to-b from-[#3a3f42] via-[#1a1d1e] to-[#0f1112] border border-[#484e51] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08)] transition-transform duration-300 ease-out select-none cursor-grab active:cursor-grabbing"
              style={{
                transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(20px)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Speaker / Camera Notch */}
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-black border border-[#2a2e30] z-40 shadow-inner" />

              {/* Internal Screen Stack with Cross-Fade */}
              <div className="relative w-full h-full rounded-[30px] overflow-hidden bg-black border border-[#1f2325]">
                {STEPS.map((step, idx) => {
                  const isCurrent = activeIndex === idx
                  return (
                    <div
                      key={step.id}
                      className={`absolute inset-0 transition-all duration-500 ease-out ${
                        isCurrent
                          ? 'opacity-100 scale-100 pointer-events-auto'
                          : 'opacity-0 scale-95 pointer-events-none'
                      }`}
                    >
                      <Image
                        src={step.image}
                        alt={step.alt}
                        fill
                        sizes="250px"
                        className="object-cover object-top"
                        priority={idx === 0}
                      />
                    </div>
                  )
                })}
              </div>

              {/* Specular Glare Reflection */}
              <div
                className="absolute inset-0 rounded-[38px] pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent"
                style={{
                  transform: `translateX(${(scrollProgress - 0.5) * 40}px)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
