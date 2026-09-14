'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X, Smartphone } from 'lucide-react'
import { Mark } from '../ui/Mark'
import { playTactileClick } from '@/lib/sound'

interface NavbarProps {
  onOpenIosModal: () => void
  androidHref: string
}

const NAV_LINKS = [
  { href: '#approach', label: 'Approach' },
  { href: '#app-tour', label: 'App Tour' },
  { href: '#simulator', label: 'Try Levers' },
  { href: '#levers', label: 'Design' },
  { href: '#wellbeing', label: 'Wellbeing' },
  { href: '#comparison', label: 'Comparison' },
  { href: '#faq', label: 'FAQ' },
]

export function Navbar({ onOpenIosModal, androidHref }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  // Track scroll for subtle border elevation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Bidirectional Scroll-Spy Observer
  useEffect(() => {
    const sectionIds = ['approach', 'app-tour', 'simulator', 'levers', 'wellbeing', 'comparison', 'faq']
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`)
            }
          })
        },
        { rootMargin: '-25% 0px -55% 0px' }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNavClick = (href: string) => {
    playTactileClick('soft')
    setActiveSection(href)
    setMenuOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--background)]/92 backdrop-blur-md border-b border-[var(--border)]/70 py-3 shadow-lg shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="#top"
          onClick={() => playTactileClick('soft')}
          className="brand flex items-center gap-2.5 font-semibold text-lg tracking-tight hover:opacity-90 transition-opacity"
          aria-label="Ocularis home"
        >
          <Mark size="sm" />
          <span>ocularis</span>
        </Link>

        {/* Desktop Navigation with Sliding Pill Scroll-Spy */}
        <nav
          className="hidden md:flex items-center gap-0.5 lg:gap-1 p-1 rounded-full bg-[var(--card)]/60 border border-[var(--border)]/60 text-[11px] lg:text-xs font-medium text-[var(--muted)]"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative px-2.5 lg:px-3 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-[var(--foreground)] font-semibold'
                    : 'hover:text-[var(--foreground)] hover:bg-white/[0.04]'
                }`}
              >
                {/* Active Pill Background */}
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-[var(--moss)]/15 border border-[var(--moss)]/30 -z-10 shadow-sm" />
                )}
                <span>{link.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => {
              playTactileClick('sharp')
              onOpenIosModal()
            }}
            className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-full border border-transparent hover:border-[var(--border)]"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">iOS Beta</span>
            <span className="lg:hidden">iOS</span>
          </button>
          <a
            className="button button-accent inline-flex items-center gap-1.5 lg:gap-2 rounded-full px-3.5 lg:px-4 py-2 text-xs font-semibold shadow-md"
            href={androidHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => playTactileClick('sharp')}
          >
            <span>Get on Google Play</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="md:hidden p-2 rounded-full border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close menu' : 'Open navigation menu'}
          onClick={() => {
            playTactileClick('toggle')
            setMenuOpen(!menuOpen)
          }}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-[max(60px,env(safe-area-inset-top))] bottom-0 z-50 bg-[var(--background)]/98 backdrop-blur-xl border-t border-[var(--border)] px-6 py-6 pb-[max(2rem,env(safe-area-inset-bottom))] flex flex-col justify-between md:hidden overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <nav className="flex flex-col gap-5 text-base font-medium" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="py-2 border-b border-[var(--border)]/40 text-[var(--foreground)] flex items-center justify-between"
              >
                <span>{link.label}</span>
                {link.href === '#app-tour' && (
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[var(--moss)]/15 text-[var(--moss)]">
                    Scrubber
                  </span>
                )}
              </a>
            ))}
            <Link
              href="/privacy"
              onClick={() => {
                playTactileClick('soft')
                setMenuOpen(false)
              }}
              className="py-2 border-b border-[var(--border)]/40 text-[var(--muted)] text-sm"
            >
              Privacy Policy
            </Link>
          </nav>

          <div className="space-y-3 pt-6 border-t border-[var(--border)]">
            <a
              className="button button-accent w-full justify-center py-3.5 text-sm font-semibold rounded-2xl flex items-center gap-2"
              href={androidHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => playTactileClick('sharp')}
            >
              <span>Get on Google Play</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => {
                setMenuOpen(false)
                onOpenIosModal()
              }}
              className="w-full py-3 text-xs text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)] rounded-2xl flex items-center justify-center gap-2 transition-colors"
            >
              <Smartphone className="w-4 h-4" />
              <span>Join iOS TestFlight Waitlist</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
