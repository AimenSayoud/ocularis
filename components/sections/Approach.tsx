import React from 'react'
import { HeartHandshake, EyeOff, ShieldCheck } from 'lucide-react'

export function Approach() {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto" id="approach">
      <div className="space-y-8 text-center md:text-left">
        <p className="eyebrow">The Ocularis approach</p>
        
        <h2 className="text-fluid-h2 font-serif font-normal tracking-tight text-[var(--foreground)]">
          No scores. No shame.<br />
          <span className="text-[var(--moss)]">Just enough space to choose.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 items-start">
          <div className="md:col-span-7 text-base sm:text-lg text-[var(--ink-soft)] leading-relaxed space-y-4">
            <p>
              We believe your attention is not a metric to optimize, nor an enemy to conquer. It is a place to live.
            </p>
            <p>
              Most productivity tools treat you like an unruly child — locking screens, issuing demerits, or guilt-tripping you over broken streaks. When life gets complicated, that pressure leads to resentment and uninstalling the app.
            </p>
            <p className="text-sm text-[var(--muted)]">
              Ocularis gives you quiet tools to notice the moment, interrupt the reflex, and come back to what matters — on your own terms.
            </p>
          </div>

          <div className="md:col-span-5 space-y-3">
            <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-left">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--moss)] uppercase tracking-wider mb-1">
                <HeartHandshake className="w-4 h-4" />
                <span>The Anti-Streak Rule</span>
              </div>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                No red badges when life happens. Ocularis measures weekly flow and consistency, not fragile 100-day chains that induce guilt.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-left">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--moss)] uppercase tracking-wider mb-1">
                <EyeOff className="w-4 h-4" />
                <span>Zero Gamification Anxiety</span>
              </div>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                No leaderboards, no arbitrary scores, no notifications shouting at you to engage. Just quiet peace when you put the phone down.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-left">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--moss)] uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Private & Local</span>
              </div>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Your screen habits are deeply personal. Ocularis runs completely on your device with zero cloud telemetry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
