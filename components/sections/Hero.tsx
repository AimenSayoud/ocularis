'use client'

import React from 'react'
import Image from 'next/image'
import { ArrowUpRight, Download, ShieldCheck, Sparkles, Smartphone, Sun, Headphones } from 'lucide-react'

interface HeroProps {
  androidHref: string
  apkHref: string
  onOpenIosModal: () => void
}

export function Hero({ androidHref, apkHref, onOpenIosModal }: HeroProps) {
  return (
    <section className="relative max-w-6xl mx-auto px-6 pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden" id="top">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Copy & Actions */}
        <div className="md:col-span-7 flex flex-col items-start z-10">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-[11px] font-semibold text-[var(--moss)] uppercase tracking-wider mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[var(--moss)]" />
            <span>Digital wellbeing, without the drama</span>
          </div>

          <h1 className="text-fluid-hero font-serif font-normal tracking-tight mb-6 text-[var(--foreground)]">
            Be present<br />
            <em className="text-[var(--moss)] not-italic italic">on purpose.</em>
          </h1>

          <p className="text-base sm:text-lg text-[var(--ink-soft)] max-w-xl leading-relaxed mb-8">
            Solbrim helps you use your phone deliberately — with gentle boundaries, positive commitments, built-in soundscapes, and physical eye care that protect your attention without guilt or shame.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-10">
            <a
              className="button button-accent inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold shadow-lg shadow-[var(--moss)]/10"
              href={androidHref}
              target="_blank"
              rel="noreferrer"
            >
              <span>Get on Google Play</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm font-semibold text-[var(--foreground)] hover:border-[var(--moss)]/50 transition-colors shadow-sm"
              href={apkHref}
              target="_blank"
              rel="noreferrer"
            >
              <Download className="w-4 h-4 text-[var(--moss)]" />
              <span>Download APK</span>
            </a>
            <button
              onClick={onOpenIosModal}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm font-semibold text-[var(--foreground)] hover:border-[var(--moss)]/50 transition-colors shadow-sm"
            >
              <Smartphone className="w-4 h-4 text-[var(--moss)]" />
              <span>Join iOS Waitlist</span>
            </button>
          </div>

          {/* Social Proof & Guarantees */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-[var(--muted)] pt-2 border-t border-[var(--border)]/60 w-full">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              <span>Available now on Android</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--moss)]" />
              <span>100% on-device privacy</span>
            </div>
            <span className="hidden sm:inline text-[var(--border)]">|</span>
            <span className="text-[11px] text-[var(--ink-soft)] font-mono">
              Designed for intentional living
            </span>
          </div>
        </div>

        {/* Right Column: Real High-Res App Screenshot in Phone Frame */}
        <div className="md:col-span-5 flex flex-col justify-center items-center relative">
          {/* Ambient Glow */}
          <div className="absolute w-80 h-80 rounded-full bg-[var(--moss)]/15 blur-3xl pointer-events-none -z-10" />

          {/* Floating Feature Badges (Desktop & Tablet md:flex) */}
          <div className="hidden md:flex absolute -left-2 lg:-left-6 top-16 z-20 items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[var(--card)]/90 backdrop-blur-md border border-[var(--border)] shadow-xl animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="w-7 h-7 rounded-xl bg-[var(--moss)]/15 flex items-center justify-center text-[var(--moss)]">
              <Headphones className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[var(--foreground)]">Brown Noise Focus</div>
              <div className="text-[9px] text-[var(--muted)]">Built-in deep work soundscape</div>
            </div>
          </div>

          <div className="hidden md:flex absolute right-0 lg:-right-4 bottom-20 z-20 items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[var(--card)]/90 backdrop-blur-md border border-[var(--border)] shadow-xl animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="w-7 h-7 rounded-xl bg-teal-500/15 flex items-center justify-center text-teal-400">
              <Sun className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[var(--foreground)]">20-20-20 Eye Care</div>
              <div className="text-[9px] text-teal-400/80">4/12 breaks completed today</div>
            </div>
          </div>

          {/* Realistic Phone Hardware Frame (Constrained to fit completely in viewport) */}
          <div className="relative h-[min(500px,58svh)] w-auto aspect-[9/19.5] max-w-[260px] rounded-[40px] p-2 bg-gradient-to-b from-[#3a3e40] via-[#1a1c1d] to-[#0e1011] border border-[#484e51] shadow-2xl select-none">
            {/* Speaker & Camera Dot */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-black border border-[#2a2e30] z-30 shadow-inner" />

            {/* Screen Viewport with Real App Screenshot */}
            <div className="w-full h-full rounded-[32px] bg-[#0b0d0e] border border-[#1f2325] overflow-hidden relative shadow-inner">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/screenshots/app-today.png`}
                alt="Solbrim Android App Home Screen showing screen time ring, positive commitments, and eye care toggle"
                fill
                sizes="(max-width: 768px) 240px, 260px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Mobile Status Pills (Shown below phone frame on mobile <md without overflow) */}
          <div className="md:hidden flex flex-wrap justify-center gap-2 mt-4 z-20 w-full max-w-[320px]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--card)]/90 backdrop-blur-md border border-[var(--border)] shadow-xs">
              <div className="w-5 h-5 rounded-lg bg-[var(--moss)]/15 flex items-center justify-center text-[var(--moss)] shrink-0">
                <Headphones className="w-3 h-3" />
              </div>
              <div className="text-[11px] font-medium text-[var(--foreground)]">Brown Noise Focus</div>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--card)]/90 backdrop-blur-md border border-[var(--border)] shadow-xs">
              <div className="w-5 h-5 rounded-lg bg-teal-500/15 flex items-center justify-center text-teal-400 shrink-0">
                <Eye className="w-3 h-3" />
              </div>
              <div className="text-[11px] font-medium text-[var(--foreground)]">20-20-20 Eye Care</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
