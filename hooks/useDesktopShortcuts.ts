'use client'

import { useEffect } from 'react'

export interface DesktopShortcutHandlers {
  onPrevScreen?: () => void
  onNextScreen?: () => void
  onSelectLever?: (leverNumber: 1 | 2 | 3 | 4) => void
  onReplay?: () => void
  onToggleMute?: () => void
}

/**
 * Desktop keyboard navigation hook.
 * Adds tactile hotkeys inspired by Linear / Raycast:
 * - ArrowLeft / ArrowRight to navigate screens
 * - 1, 2, 3, 4 to switch intercepting levers
 * - Space to replay countdowns
 * - M to mute/unmute audio
 */
export function useDesktopShortcuts(
  handlers: DesktopShortcutHandlers,
  deps: unknown[] = []
) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger when user is typing in form inputs
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.getAttribute('contenteditable') === 'true'
      ) {
        return
      }

      if (e.key === 'ArrowRight' || e.key === 'KeyL') {
        if (handlers.onNextScreen) {
          e.preventDefault()
          handlers.onNextScreen()
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'KeyH') {
        if (handlers.onPrevScreen) {
          e.preventDefault()
          handlers.onPrevScreen()
        }
      } else if (e.key === '1') {
        if (handlers.onSelectLever) {
          e.preventDefault()
          handlers.onSelectLever(1)
        }
      } else if (e.key === '2') {
        if (handlers.onSelectLever) {
          e.preventDefault()
          handlers.onSelectLever(2)
        }
      } else if (e.key === '3') {
        if (handlers.onSelectLever) {
          e.preventDefault()
          handlers.onSelectLever(3)
        }
      } else if (e.key === '4') {
        if (handlers.onSelectLever) {
          e.preventDefault()
          handlers.onSelectLever(4)
        }
      } else if (e.code === 'Space') {
        if (handlers.onReplay) {
          e.preventDefault()
          handlers.onReplay()
        }
      } else if (e.key === 'm' || e.key === 'M') {
        if (handlers.onToggleMute) {
          e.preventDefault()
          handlers.onToggleMute()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, deps)
}
