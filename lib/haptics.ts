// Unified Dual-Layer Mobile Haptics & Sound Generator
// Blends Navigator Vibration API (Android physical motor) with Web Audio synthesized clicks (iOS/Desktop phantom click)
// Zero KB bundle footprint.

import { playTactileClick, getSoundMuted } from './sound'

export type HapticPattern = 'selection' | 'light' | 'medium' | 'heavy' | 'success' | 'warning'

export function triggerHaptic(pattern: HapticPattern = 'light') {
  if (typeof window === 'undefined') return

  // 1. Physical Motor Vibration (Android Chrome / Edge / Firefox)
  if ('vibrate' in navigator && typeof navigator.vibrate === 'function') {
    try {
      switch (pattern) {
        case 'selection':
          navigator.vibrate(10) // 10ms micro tick for tab/chapter switches
          break
        case 'light':
          navigator.vibrate(14) // Subtle detent for button taps
          break
        case 'medium':
          navigator.vibrate(26) // Mechanical toggle feel
          break
        case 'heavy':
          navigator.vibrate(42) // Boundary or modal open
          break
        case 'success':
          navigator.vibrate([12, 40, 18]) // Double-pulse achievement
          break
        case 'warning':
          navigator.vibrate([25, 30, 25])
          break
      }
    } catch {
      // Graceful fallback if device policy or battery saver limits vibration
    }
  }

  // 2. Synthesized Web Audio Click (Universal iOS Safari + Android + Desktop)
  if (!getSoundMuted()) {
    const soundVariantMap: Record<HapticPattern, 'soft' | 'sharp' | 'toggle'> = {
      selection: 'soft',
      light: 'soft',
      medium: 'sharp',
      heavy: 'sharp',
      success: 'toggle',
      warning: 'sharp',
    }
    playTactileClick(soundVariantMap[pattern])
  }
}
