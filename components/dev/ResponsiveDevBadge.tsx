'use client'

import React, { useState, useEffect } from 'react'

export function ResponsiveDevBadge() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const update = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight })
    }
    update()
    window.addEventListener('resize', update, { passive: true })
    return () => window.removeEventListener('resize', update)
  }, [])

  if (!mounted || process.env.NODE_ENV === 'production') return null

  return (
    <aside
      aria-label="Responsive viewport debugger"
      className="fixed bottom-3 left-3 z-[9999] flex items-center gap-2 rounded-full bg-black/90 px-3 py-1.5 font-mono text-[11px] font-bold text-[var(--moss)] border border-[var(--border)] shadow-2xl backdrop-blur-md pointer-events-none select-none"
    >
      <span className="sm:hidden text-amber-400">Mobile (&lt;640)</span>
      <span className="hidden sm:inline md:hidden text-yellow-400">sm (640-768)</span>
      <span className="hidden md:inline lg:hidden text-blue-400">md (768-1024)</span>
      <span className="hidden lg:inline xl:hidden text-teal-400">lg (1024-1280)</span>
      <span className="hidden xl:inline 2xl:hidden text-emerald-400">xl (1280-1536)</span>
      <span className="hidden 2xl:inline text-purple-400">2xl (&gt;1536)</span>
      <span className="text-white/40">|</span>
      <span className="text-white/80">
        {dimensions.width}×{dimensions.height}
      </span>
    </aside>
  )
}
