import React from 'react'
import { ArrowUpRight, Download, Smartphone, ShieldCheck } from 'lucide-react'
import { Mark } from '../ui/Mark'

interface DownloadCtaProps {
  androidHref: string
  apkHref: string
  onOpenIosModal: () => void
}

export function DownloadCta({ androidHref, apkHref, onOpenIosModal }: DownloadCtaProps) {
  return (
    <section className="py-28 px-6 border-t border-[var(--border)] relative overflow-hidden" id="download">
      {/* Subtle Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--moss)]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* Brand Mark */}
        <div className="mb-8">
          <Mark size="lg" />
        </div>

        <p className="eyebrow mb-3">Your attention is yours</p>

        <h2 className="text-fluid-h2 font-serif font-normal tracking-tight text-[var(--foreground)] mb-6">
          Make room<br />
          <em className="text-[var(--moss)] not-italic italic">for more.</em>
        </h2>

        <p className="text-base text-[var(--ink-soft)] max-w-xl leading-relaxed mb-10">
          Solbrim is available now for Android. Start with one small intention, quiet the noise, and let the rest of your day stay yours.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-8">
          <a
            className="button button-accent inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-xl hover:shadow-[var(--moss)]/20 transition-all w-full sm:w-auto"
            href={androidHref}
            target="_blank"
            rel="noreferrer"
          >
            <span>Get it on Google Play</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-[var(--border)] bg-[var(--card)]/60 hover:bg-[var(--card)] text-xs font-semibold text-[var(--foreground)] transition-colors w-full sm:w-auto"
            href={apkHref}
            target="_blank"
            rel="noreferrer"
          >
            <Download className="w-3.5 h-3.5 text-[var(--moss)]" />
            <span>Download APK (GitHub)</span>
          </a>

          <button
            onClick={onOpenIosModal}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-[var(--border)] bg-[var(--card)]/60 hover:bg-[var(--card)] text-xs font-semibold text-[var(--foreground)] transition-colors w-full sm:w-auto"
          >
            <Smartphone className="w-3.5 h-3.5 text-[var(--moss)]" />
            <span>Notify me for iOS</span>
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--muted)]">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--moss)]" /> Android 10+ Compatible
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--moss)]" /> 100% Offline & Private
          </span>
          <span>No Account Required</span>
        </div>
      </div>
    </section>
  )
}
