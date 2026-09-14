'use client'

import React, { useState, useEffect } from 'react'
import {
  Clock,
  ShieldAlert,
  Sparkles,
  Compass,
  Play,
  RotateCcw,
  Check,
  ArrowRight,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { SpotlightCard } from '../ui/SpotlightCard'
import { playTactileClick, setSoundMuted, getSoundMuted } from '@/lib/sound'
import { triggerHaptic } from '@/lib/haptics'

type LeverType = 'delay' | 'friction' | 'salience' | 'substitution'

interface AppOption {
  name: string
  iconColor: string
  tagline: string
}

const APPS: AppOption[] = [
  { name: 'Instagram', iconColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30', tagline: 'Endless visual feed' },
  { name: 'TikTok', iconColor: 'bg-teal-500/20 text-teal-300 border-teal-500/30', tagline: 'Short-form dopamine loop' },
  { name: 'Reddit', iconColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30', tagline: 'Infinite scroll threads' },
  { name: 'X / Twitter', iconColor: 'bg-neutral-500/20 text-neutral-300 border-neutral-500/30', tagline: 'Rapid breaking news' },
]

export function InteractiveDemo() {
  const [activeLever, setActiveLever] = useState<LeverType>('delay')
  const [selectedApp, setSelectedApp] = useState<AppOption>(APPS[0])
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true)

  // Delay lever state
  const [countdown, setCountdown] = useState<number>(3)
  const [delayCompleted, setDelayCompleted] = useState<boolean>(false)
  const [isCounting, setIsCounting] = useState<boolean>(true)

  // Friction lever state
  const [selectedIntention, setSelectedIntention] = useState<string | null>(null)

  // Substitution state
  const [chosenSub, setChosenSub] = useState<string | null>(null)

  // Initialize sound mute preference
  useEffect(() => {
    setSoundEnabled(!getSoundMuted())
  }, [])

  const toggleSound = () => {
    const nextState = !soundEnabled
    setSoundEnabled(nextState)
    setSoundMuted(!nextState)
    if (nextState) {
      triggerHaptic('medium')
    }
  }

  // Reset demo when lever or app changes
  const resetDemo = () => {
    triggerHaptic('selection')
    setCountdown(3)
    setDelayCompleted(false)
    setIsCounting(true)
    setSelectedIntention(null)
    setChosenSub(null)
  }

  // Handle countdown timer for Delay lever
  useEffect(() => {
    if (activeLever !== 'delay' || !isCounting) return
    if (countdown > 0) {
      const timer = setTimeout(() => {
        triggerHaptic('light')
        setCountdown((prev) => prev - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      triggerHaptic('success')
      setDelayCompleted(true)
      setIsCounting(false)
    }
  }, [activeLever, countdown, isCounting])

  const handleSelectApp = (app: AppOption) => {
    triggerHaptic('light')
    setSelectedApp(app)
    resetDemo()
  }

  const handleSelectLever = (lever: LeverType) => {
    triggerHaptic('medium')
    setActiveLever(lever)
    resetDemo()
  }

  // Desktop keyboard shortcuts: 1-4 for levers, Space for replay, M for sound
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.getAttribute('contenteditable') === 'true'
      ) {
        return
      }

      const simulatorEl = document.getElementById('simulator')
      if (!simulatorEl) return
      const rect = simulatorEl.getBoundingClientRect()
      const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2

      if (isVisible) {
        if (e.key === '1') {
          e.preventDefault()
          handleSelectLever('delay')
        } else if (e.key === '2') {
          e.preventDefault()
          handleSelectLever('friction')
        } else if (e.key === '3') {
          e.preventDefault()
          handleSelectLever('salience')
        } else if (e.key === '4') {
          e.preventDefault()
          handleSelectLever('substitution')
        } else if (e.code === 'Space') {
          e.preventDefault()
          resetDemo()
        }
      }

      // Global 'm' to mute/unmute audio
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault()
        toggleSound()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [soundEnabled])

  return (
    <section className="py-24 px-6 border-t border-[var(--border)] relative" id="simulator">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading & Audio Toggle */}
        <div className="text-center max-w-2xl mx-auto mb-16 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-[11px] font-semibold text-[var(--moss)] uppercase tracking-wider mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Simulator</span>
          </div>

          <h2 className="text-fluid-h2 font-serif font-normal tracking-tight mb-4 text-[var(--foreground)]">
            Feel the pause<br />
            <em className="text-[var(--moss)] not-italic italic">before you download.</em>
          </h2>

          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Conventional blockers slam a brick wall into your face. Ocularis gives you four gentle mechanisms to interrupt impulse without drama or guilt.
          </p>

          {/* Sound Toggle Pill */}
          <div className="flex justify-center items-center gap-2 mt-5">
            <button
              onClick={toggleSound}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono transition-all border ${
                soundEnabled
                  ? 'border-[var(--moss)]/40 bg-[var(--moss)]/10 text-[var(--moss)]'
                  : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
              title={soundEnabled ? 'Click to mute tactile clicks (M)' : 'Click to enable tactile clicks (M)'}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{soundEnabled ? 'Tactile Clicks: On' : 'Tactile Clicks: Muted'}</span>
              <kbd className="hidden sm:inline-block px-1 py-0.2 rounded bg-white/10 text-[10px] text-[var(--foreground)] font-mono">M</kbd>
            </button>
          </div>
        </div>

        {/* Simulator Workspace Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Controls Column (Left) */}
          <div className="md:col-span-6 space-y-6">
            {/* Step 1: Select App */}
            <div>
              <label className="text-xs uppercase font-semibold tracking-wider text-[var(--muted)] block mb-3">
                1. Select an app to open:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {APPS.map((app) => (
                  <button
                    key={app.name}
                    onClick={() => handleSelectApp(app)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selectedApp.name === app.name
                        ? 'border-[var(--moss)] bg-[var(--card)] shadow-lg shadow-[var(--moss)]/10 scale-[1.02]'
                        : 'border-[var(--border)] bg-[var(--card)]/40 hover:bg-[var(--card)] hover:border-[var(--moss)]/30'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl border flex items-center justify-center font-bold text-xs mb-2 ${app.iconColor}`}>
                      {app.name[0]}
                    </div>
                    <div className="text-xs font-semibold text-[var(--foreground)] truncate">{app.name}</div>
                    <div className="text-[10px] text-[var(--muted)] truncate">{app.tagline}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Lever (Spotlight Cards) */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs uppercase font-semibold tracking-wider text-[var(--muted)]">
                  2. Select which gentle lever intercepts it:
                </label>
                <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[var(--muted)]">
                  <kbd className="font-semibold text-[var(--foreground)]">1</kbd>–<kbd className="font-semibold text-[var(--foreground)]">4</kbd> keys
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <SpotlightCard
                  onClick={() => handleSelectLever('delay')}
                  className={`p-4 text-left flex items-start gap-3 cursor-pointer transition-all ${
                    activeLever === 'delay'
                      ? 'border-[var(--moss)] bg-[var(--card)] ring-1 ring-[var(--moss)]/40 shadow-md'
                      : 'border-[var(--border)] bg-[var(--card)]/40 hover:bg-[var(--card)]'
                  }`}
                >
                  <Clock className={`w-5 h-5 shrink-0 mt-0.5 ${activeLever === 'delay' ? 'text-[var(--moss)]' : 'text-[var(--muted)]'}`} />
                  <div>
                    <div className="text-xs font-semibold text-[var(--foreground)]">01. Delay</div>
                    <div className="text-[11px] text-[var(--muted)] mt-0.5">A 3-second breath that breaks the automatic reflex.</div>
                  </div>
                </SpotlightCard>

                <SpotlightCard
                  onClick={() => handleSelectLever('friction')}
                  className={`p-4 text-left flex items-start gap-3 cursor-pointer transition-all ${
                    activeLever === 'friction'
                      ? 'border-[var(--moss)] bg-[var(--card)] ring-1 ring-[var(--moss)]/40 shadow-md'
                      : 'border-[var(--border)] bg-[var(--card)]/40 hover:bg-[var(--card)]'
                  }`}
                >
                  <ShieldAlert className={`w-5 h-5 shrink-0 mt-0.5 ${activeLever === 'friction' ? 'text-[var(--moss)]' : 'text-[var(--muted)]'}`} />
                  <div>
                    <div className="text-xs font-semibold text-[var(--foreground)]">02. Friction</div>
                    <div className="text-[11px] text-[var(--muted)] mt-0.5">Declare your real intent before crossing the boundary.</div>
                  </div>
                </SpotlightCard>

                <SpotlightCard
                  onClick={() => handleSelectLever('salience')}
                  className={`p-4 text-left flex items-start gap-3 cursor-pointer transition-all ${
                    activeLever === 'salience'
                      ? 'border-[var(--moss)] bg-[var(--card)] ring-1 ring-[var(--moss)]/40 shadow-md'
                      : 'border-[var(--border)] bg-[var(--card)]/40 hover:bg-[var(--card)]'
                  }`}
                >
                  <Sparkles className={`w-5 h-5 shrink-0 mt-0.5 ${activeLever === 'salience' ? 'text-[var(--moss)]' : 'text-[var(--muted)]'}`} />
                  <div>
                    <div className="text-xs font-semibold text-[var(--foreground)]">03. Salience</div>
                    <div className="text-[11px] text-[var(--muted)] mt-0.5">A quiet mirror reflecting what you committed to.</div>
                  </div>
                </SpotlightCard>

                <SpotlightCard
                  onClick={() => handleSelectLever('substitution')}
                  className={`p-4 text-left flex items-start gap-3 cursor-pointer transition-all ${
                    activeLever === 'substitution'
                      ? 'border-[var(--moss)] bg-[var(--card)] ring-1 ring-[var(--moss)]/40 shadow-md'
                      : 'border-[var(--border)] bg-[var(--card)]/40 hover:bg-[var(--card)]'
                  }`}
                >
                  <Compass className={`w-5 h-5 shrink-0 mt-0.5 ${activeLever === 'substitution' ? 'text-[var(--moss)]' : 'text-[var(--muted)]'}`} />
                  <div>
                    <div className="text-xs font-semibold text-[var(--foreground)]">04. Substitution</div>
                    <div className="text-[11px] text-[var(--muted)] mt-0.5">A calm doorway to what you actually crave.</div>
                  </div>
                </SpotlightCard>
              </div>
            </div>

            {/* Reset Button */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-[var(--muted)]">
                Tap different intentions or restart the countdown.
              </span>
              <button
                onClick={resetDemo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] text-xs text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
                title="Replay pause (Space)"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Pause</span>
                <kbd className="hidden sm:inline text-[10px] font-mono px-1 py-0.2 rounded bg-white/10 text-[var(--foreground)]">Space</kbd>
              </button>
            </div>
          </div>

          {/* Phone Interactive Display (Right) */}
          <div className="md:col-span-6 flex flex-col items-center justify-center">
            {/* Mobile Quick Lever Switcher (Visible on mobile <md so users don't need to scroll up to change levers) */}
            <div className="md:hidden w-full flex flex-col items-center gap-2 mb-4">
              <span className="text-[11px] font-mono text-[var(--muted)]">
                Switch intercepting lever:
              </span>
              <div className="flex items-center gap-1.5 p-1 bg-[var(--card)]/90 backdrop-blur-sm border border-[var(--border)] rounded-full shadow-sm max-w-full overflow-x-auto no-scrollbar">
                {(['delay', 'friction', 'salience', 'substitution'] as LeverType[]).map((lever, idx) => (
                  <button
                    key={lever}
                    onClick={() => handleSelectLever(lever)}
                    className={`px-3 py-1 text-[11px] font-mono rounded-full whitespace-nowrap transition-all ${
                      activeLever === lever
                        ? 'bg-[var(--moss)] text-[#0c0e0e] font-semibold shadow-xs'
                        : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                    }`}
                  >
                    0{idx + 1} {lever.charAt(0).toUpperCase() + lever.slice(1, 4)}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative h-[min(515px,66svh)] w-auto aspect-[9/19.5] max-w-[270px] mx-auto rounded-[40px] p-2 sm:p-2.5 bg-gradient-to-b from-[#3a3e40] via-[#1a1c1d] to-[#0e1011] border border-[#484e51] shadow-2xl select-none">
              {/* Phone Camera Dot */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-black border border-[#2a2e30] z-20 shadow-inner" />

              {/* Screen Container */}
              <div className="w-full h-full rounded-[32px] bg-[#0b0d0e] border border-[#1f2325] p-3.5 sm:p-4 flex flex-col justify-between items-center text-center relative overflow-hidden">
                {/* Phone Header */}
                <div className="w-full flex justify-between items-center text-[10px] text-[#788082] z-10 pt-0.5 shrink-0">
                  <span>9:41</span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--moss)]">Ocularis Guard</span>
                  <span>100%</span>
                </div>

                {/* Lever Dynamic Content */}
                <div className="w-full my-auto z-10 flex flex-col items-center overflow-y-auto no-scrollbar py-1">
                  {/* LEVER 1: DELAY */}
                  {activeLever === 'delay' && (
                    <div className="w-full flex flex-col items-center">
                      <div className="relative w-22 h-22 sm:w-24 sm:h-24 rounded-full border border-[var(--moss)]/30 flex items-center justify-center mb-3 sm:mb-4 shadow-[0_0_30px_rgba(239,187,101,0.1)]">
                        <div
                          className="absolute inset-0 rounded-full border-2 border-t-[var(--moss)] border-r-transparent border-b-transparent border-l-transparent animate-spin"
                          style={{ animationDuration: '3s' }}
                        />
                        <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[var(--moss)]/10 flex flex-col items-center justify-center">
                          <span className="font-serif text-2xl sm:text-3xl text-[var(--moss)] font-normal italic">
                            {countdown}
                          </span>
                          <span className="text-[8px] uppercase tracking-wider text-[var(--muted)]">sec</span>
                        </div>
                      </div>

                      <h3 className="font-serif text-lg sm:text-xl text-[var(--foreground)] mb-0.5">
                        {delayCompleted ? 'Space to choose.' : 'Take a breath.'}
                      </h3>
                      <p className="text-[10px] sm:text-[11px] text-[var(--muted)] max-w-[210px] leading-relaxed mb-4">
                        {delayCompleted
                          ? `The pause is complete. You may proceed to ${selectedApp.name} or return to your day.`
                          : `Opening ${selectedApp.name}. Pausing for 3 seconds to let impulse settle.`}
                      </p>

                      {delayCompleted ? (
                        <div className="w-full space-y-1.5">
                          <button
                            onClick={resetDemo}
                            className="w-full py-2 rounded-xl bg-[var(--moss)] text-[#0b0d0e] font-semibold text-xs tracking-wide shadow-md"
                          >
                            Open {selectedApp.name} &rarr;
                          </button>
                          <button
                            onClick={resetDemo}
                            className="w-full py-1.5 rounded-xl border border-[var(--border)] text-[10px] text-[var(--muted)] hover:text-[var(--foreground)]"
                          >
                            Close phone & return
                          </button>
                        </div>
                      ) : (
                        <div className="text-[10px] text-[var(--muted)] italic">
                          Breathing in... breathing out...
                        </div>
                      )}
                    </div>
                  )}

                  {/* LEVER 2: FRICTION */}
                  {activeLever === 'friction' && (
                    <div className="w-full flex flex-col items-center">
                      <div className="w-10 h-10 rounded-xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-center mb-2">
                        <ShieldAlert className="w-5 h-5 text-[var(--moss)]" />
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl text-[var(--foreground)] mb-0.5">Why now?</h3>
                      <p className="text-[10px] sm:text-[11px] text-[var(--muted)] mb-3 max-w-[210px]">
                        Declare your intention before entering {selectedApp.name}:
                      </p>

                      <div className="w-full space-y-1.5 mb-3 text-left">
                        {[
                          'Check one specific direct message',
                          'Post a pre-planned update',
                          'Habitual boredom reflex',
                        ].map((intent) => (
                          <button
                            key={intent}
                            onClick={() => {
                              triggerHaptic('selection')
                              setSelectedIntention(intent)
                            }}
                            className={`w-full p-2 rounded-xl border text-xs flex items-center justify-between transition-all ${
                              selectedIntention === intent
                                ? 'bg-[var(--moss)]/15 border-[var(--moss)] text-[var(--foreground)] font-medium shadow-sm'
                                : 'bg-[#16191a] border-[#2a2e30] text-[var(--muted)] hover:text-[var(--foreground)]'
                            }`}
                          >
                            <span className="text-[10px] sm:text-[11px]">{intent}</span>
                            {selectedIntention === intent && <Check className="w-3.5 h-3.5 text-[var(--moss)] shrink-0 ml-1" />}
                          </button>
                        ))}
                      </div>

                      {selectedIntention && (
                        <div className="w-full space-y-1.5 animate-in fade-in">
                          <button
                            onClick={resetDemo}
                            className="w-full py-2 rounded-xl bg-[var(--moss)] text-[#0b0d0e] font-semibold text-xs shadow-md"
                          >
                            Proceed with Purpose (10m cap)
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* LEVER 3: SALIENCE */}
                  {activeLever === 'salience' && (
                    <div className="w-full flex flex-col items-center">
                      <div className="w-10 h-10 rounded-xl bg-[var(--moss)]/15 border border-[var(--moss)]/30 flex items-center justify-center mb-2">
                        <Sparkles className="w-5 h-5 text-[var(--moss)]" />
                      </div>
                      <span className="text-[9px] uppercase tracking-widest text-[var(--moss)] font-semibold mb-0.5">
                        Quiet Salience
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl text-[var(--foreground)] mb-1">A Gentle Mirror</h3>
                      <p className="text-[10px] sm:text-[11px] text-[var(--muted)] mb-3 max-w-[220px]">
                        Earlier today, you made a commitment:
                      </p>

                      <div className="w-full p-3 rounded-xl bg-[#16191a] border border-[#2a2e30] text-left mb-3 shadow-inner">
                        <span className="text-[9px] uppercase tracking-wider text-[var(--moss)] font-bold block mb-1">
                          Today&apos;s Commitment
                        </span>
                        <p className="text-[11px] font-serif text-[var(--foreground)] leading-snug">
                          &ldquo;Read 1 chapter of my book and spend 30 minutes writing.&rdquo;
                        </p>
                        <span className="text-[9px] text-[#788082] block mt-1.5">
                          0 of 30 mins completed so far today
                        </span>
                      </div>

                      <div className="w-full space-y-1.5">
                        <button
                          onClick={resetDemo}
                          className="w-full py-2 rounded-xl bg-[var(--moss)] text-[#0b0d0e] font-semibold text-xs shadow-md"
                        >
                          Honor commitment instead
                        </button>
                        <button
                          onClick={resetDemo}
                          className="w-full py-1.5 rounded-xl text-[10px] text-[var(--muted)] hover:text-[var(--foreground)]"
                        >
                          Continue to {selectedApp.name} anyway
                        </button>
                      </div>
                    </div>
                  )}

                  {/* LEVER 4: SUBSTITUTION */}
                  {activeLever === 'substitution' && (
                    <div className="w-full flex flex-col items-center">
                      <div className="w-10 h-10 rounded-xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-center mb-2">
                        <Compass className="w-5 h-5 text-[var(--moss)]" />
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl text-[var(--foreground)] mb-0.5">A Kinder Choice</h3>
                      <p className="text-[10px] sm:text-[11px] text-[var(--muted)] mb-2.5 max-w-[210px]">
                        What is your mind actually looking for right now?
                      </p>

                      <div className="w-full space-y-1.5 mb-2.5 text-left">
                        {[
                          { title: 'Rest your eyes', desc: 'Look at horizon for 60s' },
                          { title: 'Drink cold water', desc: 'Hydrate before deciding' },
                          { title: 'Walk for 5 minutes', desc: 'Gentle somatic reset' },
                        ].map((sub) => (
                          <button
                            key={sub.title}
                            onClick={() => {
                              triggerHaptic('selection')
                              setChosenSub(sub.title)
                            }}
                            className={`w-full p-2 rounded-xl border text-xs flex items-center justify-between transition-all ${
                              chosenSub === sub.title
                                ? 'bg-[var(--moss)]/15 border-[var(--moss)] text-[var(--foreground)] font-medium shadow-sm'
                                : 'bg-[#16191a] border-[#2a2e30] text-[var(--muted)] hover:text-[var(--foreground)]'
                            }`}
                          >
                            <div>
                              <div className="text-[10px] sm:text-[11px] font-semibold text-[var(--foreground)]">{sub.title}</div>
                              <div className="text-[8px] sm:text-[9px] text-[var(--muted)]">{sub.desc}</div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[var(--moss)] shrink-0 ml-1" />
                          </button>
                        ))}
                      </div>

                      {chosenSub && (
                        <div className="text-[10px] text-[var(--moss)] font-medium">
                          Great choice. Step away and return to your day.
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Phone Bottom Footer */}
                <div className="w-full z-10 border-t border-[#1f2325] pt-1.5 text-[9px] text-[#788082] shrink-0">
                  Ocularis 100% On-Device · Zero Lockout Panic
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
