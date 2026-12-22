import React from 'react'
import Link from 'next/link'
import { Mark } from '../ui/Mark'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] text-[var(--muted)] text-xs">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-3">
            <Link href="#top" className="brand inline-flex items-center gap-2 text-[var(--foreground)] font-semibold text-base">
              <Mark size="sm" />
              <span>solbrim</span>
            </Link>
            <p className="text-xs text-[var(--muted)] leading-relaxed max-w-xs">
              A calm layer between you and the pull of your screen. Use your phone with quiet intention.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-8 flex flex-wrap gap-x-10 gap-y-6 md:justify-end">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--foreground)] block">
                Product
              </span>
              <ul className="space-y-1.5">
                <li><a href="#approach" className="hover:text-[var(--foreground)] transition-colors">Approach</a></li>
                <li><a href="#simulator" className="hover:text-[var(--foreground)] transition-colors">Interactive Demo</a></li>
                <li><a href="#levers" className="hover:text-[var(--foreground)] transition-colors">Four Levers</a></li>
                <li><a href="#boundaries" className="hover:text-[var(--foreground)] transition-colors">Rules & Commitments</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--foreground)] block">
                Philosophy
              </span>
              <ul className="space-y-1.5">
                <li><a href="#wellbeing" className="hover:text-[var(--foreground)] transition-colors">Wellbeing & 20-20-20</a></li>
                <li><a href="#comparison" className="hover:text-[var(--foreground)] transition-colors">Why Solbrim</a></li>
                <li><a href="#faq" className="hover:text-[var(--foreground)] transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--foreground)] block">
                Legal & Trust
              </span>
              <ul className="space-y-1.5">
                <li><Link href="/privacy" className="hover:text-[var(--foreground)] transition-colors">Privacy Policy</Link></li>
                <li><a href="https://github.com/AimenSayoud/solbrim-android" target="_blank" rel="noreferrer" className="hover:text-[var(--foreground)] transition-colors">Open Source (Android)</a></li>
                <li><a href="https://github.com/AimenSayoud/solbrim-android/releases/latest" target="_blank" rel="noreferrer" className="hover:text-[var(--foreground)] transition-colors">Download APK</a></li>
                <li><a href="mailto:aimennsayoud@gmail.com" className="hover:text-[var(--foreground)] transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--border)]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <span>&copy; {new Date().getFullYear()} Solbrim · Made for deliberate living</span>
          <span className="text-[var(--muted)]">Available on Google Play · iOS TestFlight coming soon</span>
        </div>
      </div>
    </footer>
  )
}
