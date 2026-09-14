'use client'

import { useEffect } from 'react'

interface SectionTheme {
  id: string
  color: string
}

const SECTION_THEMES: SectionTheme[] = [
  { id: 'top', color: '#0b0d0e' },
  { id: 'approach', color: '#0f1213' },
  { id: 'app-tour', color: '#0b0d0e' },
  { id: 'simulator', color: '#16191a' },
  { id: 'levers', color: '#181510' }, // Warm amber tint
  { id: 'boundaries', color: '#141516' },
  { id: 'wellbeing', color: '#0e1816' }, // Subtle emerald eye-care tint
  { id: 'how-it-works', color: '#0f1213' },
  { id: 'download', color: '#0b0d0e' },
]

export function DynamicThemeColor() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Ensure meta[name="theme-color"] exists
    let metaTag = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement | null
    if (!metaTag) {
      metaTag = document.createElement('meta')
      metaTag.name = 'theme-color'
      metaTag.content = '#0b0d0e'
      document.head.appendChild(metaTag)
    }

    const observers: IntersectionObserver[] = []

    SECTION_THEMES.forEach(({ id, color }) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && metaTag) {
              metaTag.setAttribute('content', color)
            }
          })
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0.1 }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [])

  return null
}
