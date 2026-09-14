'use client'

import React, { useState, useEffect } from 'react'
import { Mark } from '../ui/Mark'
import { Sparkles, ArrowDown, ChevronRight, X } from 'lucide-react'
import { playTactileClick } from '@/lib/sound'

export function FloatingIslandHud() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  // Show after scrolling past 200px
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 240 && !dismissed) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [dismissed])

  if (!visible || dismissed) return null

  const handleJumpToSimulator = () => {
    playTactileClick('sharp')
    const el = document.getElementById('simulator')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <aside
      aria-label="Interactive demo quick-dock"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300 pointer-events-auto"
    >
      <div
        className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#16191a]/92 backdrop-blur-xl border border-white/[0.08] shadow-[0_15px_45px_-5px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.15)] text-xs text-[var(--foreground)] transition-all hover:border-[var(--moss)]/40 hover:shadow-[0_20px_50px_rgba(239,187,101,0.12)] group"
      >
        {/* Signal Brand Capsule */}
        <div className="flex items-center gap-2 pr-2 border-r border-white/10">
          <Mark size="sm" />
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-[var(--moss)] font-semibold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--moss)] animate-pulse" />
            Live Guard
          </span>
        </div>

        {/* Status Copy */}
        <div className="flex items-center gap-2 text-[11px] text-[var(--ink-soft)]">
          <span className="hidden md:inline text-[var(--muted)]">4 Gentle Levers</span>
          <span className="hidden md:inline text-[var(--border)]">·</span>
          <span>100% On-Device</span>
        </div>

        {/* Action Button */}
        <button
          onClick={handleJumpToSimulator}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--moss)] text-[#0b0d0e] font-semibold text-[11px] hover:opacity-90 transition-opacity shadow-sm ml-1"
        >
          <span>Try Simulator</span>
          <ArrowDown className="w-3 h-3 stroke-[2.5]" />
        </button>

        {/* Dismiss Button */}
        <button
          onClick={() => {
            playTactileClick('toggle')
            setDismissed(true)
          }}
          aria-label="Dismiss floating dock"
          className="p-1 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-white/5 transition-colors -mr-1 ml-0.5"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  )
}
