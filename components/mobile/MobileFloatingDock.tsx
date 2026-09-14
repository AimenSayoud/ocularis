'use client'

import React, { useState, useEffect } from 'react'
import {
  Compass,
  X,
  Volume2,
  VolumeX,
  Sparkles,
  Smartphone,
  ChevronUp,
  ArrowUpRight,
} from 'lucide-react'
import { triggerHaptic } from '@/lib/haptics'
import { getSoundMuted, setSoundMuted } from '@/lib/sound'

interface MobileFloatingDockProps {
  onOpenIosModal: () => void
}

const SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'approach', label: 'Philosophy' },
  { id: 'app-tour', label: 'App Tour' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'levers', label: '4 Levers' },
  { id: 'boundaries', label: 'Strict Lock' },
  { id: 'wellbeing', label: 'Eye Care' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'faq', label: 'FAQ' },
]

export function MobileFloatingDock({ onOpenIosModal }: MobileFloatingDockProps) {
  const [activeSection, setActiveSection] = useState('Home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)

  // Initialize sound mute state
  useEffect(() => {
    setSoundEnabled(!getSoundMuted())
  }, [])

  // Scroll listener for progress & auto-hide on fast downward scroll
  useEffect(() => {
    let lastScrollY = window.scrollY
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight
          const progress = maxScroll > 0 ? Math.min(Math.max(currentScrollY / maxScroll, 0), 1) : 0
          setScrollProgress(progress)

          // Hide dock on downward scroll after 200px, show on upward scroll
          if (currentScrollY > 200) {
            if (currentScrollY > lastScrollY + 12) {
              setIsVisible(false) // scrolling down
            } else if (currentScrollY < lastScrollY - 8) {
              setIsVisible(true) // scrolling up
            }
          } else {
            setIsVisible(true)
          }

          lastScrollY = currentScrollY
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Section observer to update active label
  useEffect(() => {
    const observers: IntersectionObserver[] = []

    SECTIONS.forEach(({ id, label }) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(label)
            }
          })
        },
        { rootMargin: '-30% 0px -50% 0px' }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  const handleToggleSound = () => {
    const nextState = !soundEnabled
    setSoundEnabled(nextState)
    setSoundMuted(!nextState)
    triggerHaptic(nextState ? 'medium' : 'light')
  }

  const handleNavClick = (id: string) => {
    triggerHaptic('selection')
    setIsDrawerOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* 1. Floating Dock Pill (< md viewports only) */}
      <div
        className={`md:hidden fixed bottom-[max(14px,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 transition-all duration-300 pointer-events-auto ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
        }`}
      >
        <div className="flex items-center gap-2 p-1.5 pl-2.5 pr-1.5 rounded-full bg-[#16191a]/92 backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.06)]">
          {/* Chapter & Progress Ring Trigger */}
          <button
            onClick={() => {
              triggerHaptic('light')
              setIsDrawerOpen(true)
            }}
            className="flex items-center gap-2 text-left active:scale-95 transition-transform"
            aria-label="Open mobile navigation menu"
          >
            {/* Circular Scroll Progress */}
            <div className="relative w-5 h-5 flex items-center justify-center">
              <svg className="w-5 h-5 -rotate-90">
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-white/15"
                  fill="none"
                />
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-[var(--moss)] transition-all duration-150"
                  fill="none"
                  strokeDasharray="50.26"
                  strokeDashoffset={50.26 * (1 - scrollProgress)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute w-1.5 h-1.5 rounded-full bg-[var(--moss)]" />
            </div>

            {/* Active Section Label */}
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-mono tracking-wider text-[var(--muted)] leading-none">
                Section
              </span>
              <span className="text-xs font-medium text-[var(--foreground)] tracking-tight leading-tight flex items-center gap-1">
                {activeSection}
                <ChevronUp className="w-3 h-3 text-[var(--muted)]" />
              </span>
            </div>
          </button>

          {/* Divider */}
          <div className="w-[1px] h-6 bg-white/10 mx-0.5" />

          {/* Quick Sound Toggle Button */}
          <button
            onClick={handleToggleSound}
            className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] active:scale-90 transition-transform"
            title={soundEnabled ? 'Mute haptics' : 'Enable haptics'}
            aria-label="Toggle haptic sounds"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[var(--moss)]" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          {/* Primary Action Button */}
          <a
            href="https://play.google.com/store/apps/details?id=com.ocularis.app"
            target="_blank"
            rel="noreferrer"
            onClick={() => triggerHaptic('medium')}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--moss)] text-[#0b0d0e] font-semibold text-xs shadow-xs active:scale-95 transition-transform"
          >
            <span>Get App</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* 2. Thumb-Reachable Bottom Drawer */}
      {isDrawerOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="fixed inset-x-0 bottom-0 max-h-[85dvh] bg-[#141718] border-t border-white/10 rounded-t-[28px] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl overflow-y-auto animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle */}
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto mb-4" />

            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--moss)]" />
                <span className="font-serif text-base text-[var(--foreground)]">Ocularis Navigation</span>
              </div>
              <button
                onClick={() => {
                  triggerHaptic('light')
                  setIsDrawerOpen(false)
                }}
                className="p-1 rounded-full text-[var(--muted)] hover:text-[var(--foreground)]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Section Quick Jump Links */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => handleNavClick(sec.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    activeSection === sec.label
                      ? 'border-[var(--moss)] bg-[var(--moss)]/10 text-[var(--moss)] font-semibold'
                      : 'border-white/5 bg-white/[0.02] text-[var(--foreground)] hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="text-xs">{sec.label}</div>
                </button>
              ))}
            </div>

            {/* Bottom Actions */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <button
                onClick={() => {
                  triggerHaptic('medium')
                  setIsDrawerOpen(false)
                  onOpenIosModal()
                }}
                className="w-full py-3 rounded-xl border border-white/10 bg-white/[0.03] text-xs text-[var(--foreground)] flex items-center justify-center gap-2 font-medium"
              >
                <Smartphone className="w-4 h-4 text-[var(--moss)]" />
                <span>Join iOS TestFlight Waitlist</span>
              </button>

              <button
                onClick={handleToggleSound}
                className="w-full py-2.5 rounded-xl text-xs text-[var(--muted)] flex items-center justify-center gap-2"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-[var(--moss)]" /> : <VolumeX className="w-4 h-4" />}
                <span>{soundEnabled ? 'Haptic Feedback: Enabled' : 'Haptic Feedback: Muted'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
