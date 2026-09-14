'use client'

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FaqItem {
  q: string
  a: string
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs: FaqItem[] = [
    {
      q: 'Will Ocularis ever lock me out in an emergency?',
      a: 'Never. Unlike aggressive blockers with un-cancellable "Strict Modes", Ocularis never locks your phone or denies access to emergency calls, navigation, or critical communications. Ocularis introduces mindful delay and conscious intention, not hostage situations.',
    },
    {
      q: 'How does Ocularis differ from built-in Android or Apple Screen Time?',
      a: 'Built-in OS screen time tools are passive: they show charts after you’ve already lost hours, and their basic limits are easily bypassed with a single reflex tap ("Ignore limit for today"). Ocularis operates at the exact neurological trigger point — intercepting the impulse with a 3-second breathing delay or intention check before your attention is hijacked.',
    },
    {
      q: 'Does Ocularis track my data or require an account?',
      a: 'No. Ocularis has an uncompromising offline-first, zero-telemetry architecture. All rules, limits, and usage analytics reside exclusively in your phone’s secure local storage. We have no user accounts, no analytics tracking, and no external servers.',
    },
    {
      q: 'What happens if I break a rule or slip up?',
      a: 'Nothing punitive. Ocularis rejects the toxic guilt cycle and fragile "streak" mechanics of conventional habit trackers. When life happens, your progress isn’t wiped out. We measure weekly rhythm and rolling consistency, not fragile perfection.',
    },
    {
      q: 'Does running Ocularis drain my phone’s battery?',
      a: 'Virtually zero impact. Unlike blockers that run local VPNs or heavy background location scans, Ocularis uses event-driven system triggers that wake only for milliseconds when a designated app is opened in the foreground, then immediately return to sleep.',
    },
    {
      q: 'Is an iOS / iPhone version coming?',
      a: 'Yes! We are building the iOS version using Apple’s native Screen Time API (Family Controls framework) to ensure the exact same buttery-smooth performance and zero-battery footprint. You can join our iOS TestFlight Beta waitlist right above.',
    },
  ]

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto border-t border-[var(--border)]" id="faq">
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="eyebrow mb-2">Answers & Clarity</p>
        <h2 className="text-fluid-h2 font-serif font-normal tracking-tight mb-4 text-[var(--foreground)]">
          Frequently asked<br />
          <em className="text-[var(--moss)] not-italic italic">questions.</em>
        </h2>
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          Everything you need to know about our philosophy, privacy model, and how Ocularis works.
        </p>
      </div>

      {/* Accordion */}
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          return (
            <div
              key={faq.q}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 transition-colors overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(index)}
                aria-expanded={isOpen}
                className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--moss)]"
              >
                <span className="text-sm sm:text-base font-medium text-[var(--foreground)]">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--moss)] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[var(--muted)] leading-relaxed border-t border-[var(--border)]/40 animate-in fade-in duration-150">
                  {faq.a}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
