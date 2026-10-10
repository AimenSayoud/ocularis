import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ShieldCheck, Lock, EyeOff, Smartphone, RefreshCw } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy — Ocularis',
  description: 'Ocularis is designed with a strict zero-telemetry, offline-first privacy architecture. Your screen time data never leaves your phone.',
}

function Mark() {
  return (
    <span className="signal-mark" aria-hidden="true">
      <span className="signal-arc" />
      <span className="signal-bar signal-bar-wide" />
      <span className="signal-bar signal-bar-medium" />
      <span className="signal-bar signal-bar-short" />
      <span className="signal-bar signal-bar-tiny" />
    </span>
  )
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--moss)] selection:text-[var(--background)]">
      {/* Header */}
      <header className="site-header border-b border-[var(--border)]">
        <Link href="/" className="brand" aria-label="Ocularis home">
          <Mark />
          <span>ocularis</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>
      </header>

      {/* Main Content */}
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <div className="mb-12">
          <p className="eyebrow mb-3">Privacy & Trust</p>
          <h1 className="text-4xl md:text-5xl font-serif font-normal tracking-tight mb-4">
            Your attention is personal.<br />
            <em className="text-[var(--moss)] not-italic italic">Your data should stay that way.</em>
          </h1>
          <p className="text-sm text-[var(--muted)]">
            Effective Date: January 1, 2026 · Last updated: September 2026
          </p>
        </div>

        {/* Core Guarantees Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <Lock className="w-5 h-5 text-[var(--moss)] mb-3" />
            <h2 className="text-sm font-semibold mb-1 text-[var(--foreground)]">100% On-Device</h2>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              All rules, limits, and usage analytics are processed and stored strictly within your phone's secure local sandbox.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <EyeOff className="w-5 h-5 text-[var(--moss)] mb-3" />
            <h2 className="text-sm font-semibold mb-1 text-[var(--foreground)]">Zero Telemetry</h2>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              No tracking SDKs, no behavioral analytics, no ad networks, and no third-party data brokers. We do not know who you are.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <ShieldCheck className="w-5 h-5 text-[var(--moss)] mb-3" />
            <h2 className="text-sm font-semibold mb-1 text-[var(--foreground)]">No Account Needed</h2>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Start using Ocularis instantly. We never ask for your email, phone number, contacts, or social logins.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-12 text-sm leading-relaxed text-[var(--ink-soft)]">
          <section className="space-y-3">
            <h2 className="text-xl font-serif text-[var(--foreground)]">1. Introduction</h2>
            <p>
              Ocularis (“we”, “us”, or “our”) creates calm, mindful tools to help individuals use their devices deliberately. Unlike conventional blockers and engagement-driven apps, Ocularis is architected from the ground up on an <strong>offline-first, zero-knowledge privacy model</strong>.
            </p>
            <p>
              This Privacy Policy explains what happens when you use the Ocularis mobile application for Android. The short answer: your data belongs to you, stays on your device, and is never transmitted to us or any third party.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif text-[var(--foreground)]">2. Android Permissions & How They Are Used</h2>
            <p>
              To provide gentle mindful pauses, app delays, and wellbeing rest reminders, Ocularis utilizes specific standard Android system APIs. Google Play policies require clear and prominent disclosure regarding how these permissions function:
            </p>
            
            <div className="space-y-4 my-4 p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
              <div>
                <h3 className="font-semibold text-[var(--foreground)] flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[var(--moss)]" />
                  AccessibilityService API
                </h3>
                <p className="text-xs text-[var(--muted)] mt-1.5 leading-relaxed">
                  Ocularis uses the Android AccessibilityService API exclusively to detect when a target application that you have placed under an intentional rule (such as social media feeds) is launched in the foreground. This allows Ocularis to present your chosen 3-second breathing pause or intention prompt before the app opens.
                </p>
                <p className="text-xs text-[var(--foreground)] mt-2 font-medium">
                  We NEVER use the AccessibilityService API to log keystrokes, read screen contents, capture passwords, monitor chats, or inspect personal communications.
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-4">
                <h3 className="font-semibold text-[var(--foreground)] flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-[var(--moss)]" />
                  Usage Access Permission (PACKAGE_USAGE_STATS)
                </h3>
                <p className="text-xs text-[var(--muted)] mt-1.5 leading-relaxed">
                  Allows Ocularis to calculate your daily time-spent totals for specific categories and trigger eye-rest reminders after continuous screen sessions. This data is computed strictly in real-time in local device memory and never leaves your phone.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif text-[var(--foreground)]">3. Data We Do NOT Collect</h2>
            <ul className="list-disc pl-5 space-y-2 text-[var(--muted)]">
              <li>No personal identification (names, email addresses, phone numbers, avatars).</li>
              <li>No location data or GPS coordinates.</li>
              <li>No keystrokes, messages, clipboard content, or photos.</li>
              <li>No financial or payment details (all transactions are securely handled directly by Google Play Billing).</li>
              <li>No persistent device identifiers (IMEI, MAC address, Advertising ID).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif text-[var(--foreground)]">4. Third-Party Services & Analytics</h2>
            <p>
              Ocularis contains <strong>no third-party advertising SDKs</strong>, no behavioral trackers (such as Google Analytics or Meta Pixel), and no data aggregators. Crash logs (if generated by the Android OS) are anonymized by Google Play Console in accordance with standard Android developer telemetry.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif text-[var(--foreground)]">5. Data Retention & Deletion</h2>
            <p>
              Because all your rules, preferences, and session logs reside solely on your local smartphone storage, you retain total control over your data at all times. If you uninstall Ocularis or clear its storage via your Android Settings app, all associated data is permanently erased immediately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif text-[var(--foreground)]">6. Children&apos;s Privacy</h2>
            <p>
              Ocularis does not knowingly collect or solicit any personal information from children under the age of 13. Given our zero-telemetry architecture, no information from any user is ever stored or transmitted.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif text-[var(--foreground)]">7. Contact Us</h2>
            <p>
              If you have any questions or require clarification regarding our privacy practices or Android permission usage, please reach out directly:
            </p>
            <p className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] font-mono text-xs text-[var(--moss)]">
              Email: <a href="mailto:aimennsayoud@gmail.com" className="hover:underline">aimennsayoud@gmail.com</a>
            </p>
          </section>
        </div>

        {/* Footer Link */}
        <div className="mt-16 pt-8 border-t border-[var(--border)] flex justify-between items-center text-xs text-[var(--muted)]">
          <span>&copy; {new Date().getFullYear()} Ocularis · All rights reserved</span>
          <Link href="/" className="hover:text-[var(--foreground)] transition-colors">
            Return to Ocularis.app &rarr;
          </Link>
        </div>
      </article>
    </main>
  )
}
