'use client'

import React, { useState, useEffect } from 'react'
import { X, Check, Bell, Smartphone } from 'lucide-react'
import { Mark } from '../ui/Mark'

interface IosWaitlistModalProps {
  isOpen: boolean
  onClose: () => void
}

export function IosWaitlistModal({ isOpen, onClose }: IosWaitlistModalProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 600)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ios-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[min(90dvh,600px)] overflow-y-auto p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-[var(--card)] border border-[var(--border)] shadow-2xl text-[var(--foreground)] no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border)] transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <Mark size="sm" />
          <span className="text-xs uppercase tracking-widest text-[var(--moss)] font-semibold flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5" /> iOS TestFlight
          </span>
        </div>

        <h3 id="ios-modal-title" className="text-2xl font-serif font-normal tracking-tight mb-2">
          {submitted ? 'You’re on the list.' : 'Be first when Ocularis lands on iOS.'}
        </h3>

        <p className="text-xs text-[var(--muted)] leading-relaxed mb-6">
          {submitted
            ? 'Thank you for your interest. We will notify you as soon as our TestFlight beta opens.'
            : 'We are engineering Ocularis with Apple’s native Screen Time API for zero battery impact and total on-device privacy. Enter your email for early beta access.'}
        </p>

        {submitted ? (
          <div className="p-4 rounded-2xl bg-[var(--background)] border border-[var(--moss)]/30 flex items-center gap-3 text-xs text-[var(--moss)]">
            <Check className="w-5 h-5 text-[var(--moss)] shrink-0" />
            <span>We saved your spot for the TestFlight invitation. No spam, ever.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="waitlist-email" className="sr-only">
                Email address
              </label>
              <input
                id="waitlist-email"
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--moss)] transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-5 rounded-xl bg-[var(--moss)] text-[#0b0d0e] font-semibold text-xs tracking-wider uppercase hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              {loading ? (
                'Reserving...'
              ) : (
                <>
                  <Bell className="w-3.5 h-3.5" /> Get Early Access
                </>
              )}
            </button>
          </form>
        )}

        <p className="text-[11px] text-[var(--muted)] text-center mt-5">
          Already on Android? Available now on Google Play.
        </p>
      </div>
    </div>
  )
}
