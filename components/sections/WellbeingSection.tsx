'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { Eye, Clock, CheckCircle2, Play, RotateCcw, Vibrate, Sparkles } from 'lucide-react'
import { triggerHaptic } from '@/lib/haptics'

export function WellbeingSection() {
  const [activeView, setActiveView] = useState<'simulator' | 'real-app'>('real-app')
  const [isBreakActive, setIsBreakActive] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(20)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isBreakActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((s) => {
          const next = s - 1
          if (next === 0) {
            triggerHaptic('success')
            setIsBreakActive(false)
          } else if (next % 5 === 0) {
            triggerHaptic('light')
          }
          return next
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isBreakActive, secondsLeft])

  const startBreak = () => {
    triggerHaptic('medium')
    setSecondsLeft(20)
    setIsBreakActive(true)
  }

  const resetBreak = () => {
    triggerHaptic('light')
    setIsBreakActive(false)
    setSecondsLeft(20)
  }

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-[var(--border)]" id="wellbeing">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Copy */}
        <div className="md:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-[11px] font-semibold text-[var(--moss)] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>A Kinder Screen</span>
          </div>

          <h2 className="text-fluid-h2 font-serif font-normal tracking-tight text-[var(--foreground)]">
            Your eyes<br />
            <em className="text-[var(--moss)] not-italic italic">deserve a say.</em>
          </h2>

          <p className="text-base text-[var(--ink-soft)] leading-relaxed">
            Digital strain isn’t just psychological — it’s physical. Prolonged screen glare freezes your blink rate, locks your ocular muscles, and causes insidious mental fatigue.
          </p>

          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Solbrim treats rest as an essential biological rhythm. Based on the 20-20-20 rule, it tracks break adherence, delivers haptic vibration cues, and audits which apps cause the highest visual fatigue.
          </p>

          {/* Eye Care Highlights from real app settings */}
          <div className="space-y-3 pt-2">
            <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex items-start gap-3.5">
              <Eye className="w-5 h-5 text-[var(--moss)] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-semibold text-[var(--foreground)]">The 20-20-20 Rule & 1m Reset Threshold</h3>
                <p className="text-[11px] text-[var(--muted)] mt-0.5 leading-relaxed">
                  Twenty minutes of screen use, twenty seconds of distance rest. Turning your screen off for 1 minute resets the counter; shorter pauses only freeze it.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex items-start gap-3.5">
              <Vibrate className="w-5 h-5 text-[var(--moss)] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-semibold text-[var(--foreground)]">Haptic Vibration at Start & End</h3>
                <p className="text-[11px] text-[var(--muted)] mt-0.5 leading-relaxed">
                  Feel a gentle buzz so you can look out the window across the room without having to stare at a countdown timer.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[var(--moss)] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-semibold text-[var(--foreground)]">Mindful Eye Habits Audit</h3>
                <p className="text-[11px] text-[var(--muted)] mt-0.5 leading-relaxed">
                  Reveals your compliance rate per app (e.g. Chrome 42% Most Mindful vs Google 20% Needs Care) so you can fix problem habits.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Switcher between Real App Screenshot & Interactive Simulator */}
        <div className="md:col-span-6 flex flex-col items-center">
          {/* Toggle Button */}
          <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--card)] border border-[var(--border)] mb-6 text-xs">
            <button
              onClick={() => {
                triggerHaptic('selection')
                setActiveView('real-app')
              }}
              className={`px-4 py-1.5 rounded-full font-medium transition-colors ${
                activeView === 'real-app'
                  ? 'bg-[var(--moss)] text-[#0b0d0e]'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              Real App Screen
            </button>
            <button
              onClick={() => {
                triggerHaptic('selection')
                setActiveView('simulator')
              }}
              className={`px-4 py-1.5 rounded-full font-medium transition-colors ${
                activeView === 'simulator'
                  ? 'bg-[var(--moss)] text-[#0b0d0e]'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              Try 20s Break Live
            </button>
          </div>

          {activeView === 'real-app' ? (
            /* Real App Screenshot in Hardware Frame (Constrained to fit viewport) */
            <div className="relative h-[min(480px,58svh)] w-auto aspect-[9/19.5] max-w-[260px] mx-auto rounded-[40px] p-2 bg-gradient-to-b from-[#3a3e40] via-[#1a1c1d] to-[#0e1011] border border-[#484e51] shadow-2xl select-none">
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-black border border-[#2a2e30] z-20 shadow-inner" />
              <div className="w-full h-full rounded-[32px] bg-[#0b0d0e] overflow-hidden relative shadow-inner">
                <Image
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/screenshots/app-eye-rest.png`}
                  alt="Solbrim 20-20-20 Eye Rest and Compliance tracking screen"
                  fill
                  sizes="(max-width: 768px) 240px, 260px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          ) : (
            /* Live 20s Eye Break Simulator */
            <div className="w-full max-w-sm sm:max-w-md p-6 sm:p-8 rounded-3xl bg-[var(--card)] border border-[var(--border)] shadow-2xl flex flex-col justify-between min-h-[380px] sm:min-h-[410px] text-[var(--foreground)] relative overflow-hidden">
              <div className="flex justify-between items-center text-[10px] tracking-widest uppercase text-[var(--moss)] font-mono pb-4 border-b border-[var(--border)]">
                <span>ocularis / wellbeing</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--moss)] animate-pulse" />
                  Live Rest Cue
                </span>
              </div>

              <div className="my-auto py-8 flex flex-col items-center justify-center text-center">
                <div className="relative w-44 h-44 rounded-full border border-[var(--moss)]/30 flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(239,187,101,0.08)]">
                  <div
                    className={`absolute inset-0 rounded-full border-2 border-dashed border-[var(--moss)] transition-all ${
                      isBreakActive ? 'animate-spin [animation-duration:12s]' : 'opacity-40'
                    }`}
                  />
                  <div
                    className={`w-32 h-32 rounded-full bg-[var(--background)] border border-[var(--border)] flex flex-col items-center justify-center transition-all ${
                      isBreakActive ? 'scale-105 shadow-inner' : 'scale-100'
                    }`}
                  >
                    <strong className="font-serif text-3xl text-[var(--moss)] font-normal italic">
                      {isBreakActive ? `${secondsLeft}s` : 'look up'}
                    </strong>
                    <span className="text-[10px] text-[var(--muted)] tracking-wider uppercase mt-1">
                      {isBreakActive ? 'relax your eyes' : '20-20-20 cue'}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-serif font-normal text-[var(--foreground)] mb-1">
                  {isBreakActive ? 'Gaze toward the distance...' : 'You’ve been here a while.'}
                </h3>
                <p className="text-xs text-[var(--muted)] max-w-xs mb-5">
                  {isBreakActive
                    ? 'Soften your eye focus. Blink gently and let your optical muscles release tension.'
                    : 'Take a 20-second break to refocus your eye lenses and reset your posture.'}
                </p>

                {isBreakActive ? (
                  <button
                    onClick={resetBreak}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Stop Eye Break
                  </button>
                ) : (
                  <button
                    onClick={startBreak}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--moss)] text-[#0b0d0e] font-semibold text-xs tracking-wider uppercase hover:opacity-90 transition-opacity shadow-md"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Start 20s Eye Break
                  </button>
                )}
              </div>

              <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center text-xs text-[var(--muted)]">
                <span>Rest is productive.</span>
                <span className="flex items-center gap-1.5 text-[var(--moss)] text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> 20-20-20 Rule
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
