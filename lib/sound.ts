// Pure Web Audio API tactile sound generator (0KB asset overhead)

let audioCtx: AudioContext | null = null
let isMuted = false

export function setSoundMuted(muted: boolean) {
  isMuted = muted
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('ocularis_sound_muted', muted ? 'true' : 'false')
    } catch {
      // ignore
    }
  }
}

export function getSoundMuted(): boolean {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('ocularis_sound_muted')
      if (stored !== null) return stored === 'true'
    } catch {
      // ignore
    }
  }
  return isMuted
}

export function playTactileClick(variant: 'soft' | 'sharp' | 'toggle' = 'soft') {
  try {
    if (typeof window === 'undefined' || isMuted) return

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext

    if (!AudioContextClass) return

    if (!audioCtx) {
      audioCtx = new AudioContextClass()
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume()
    }

    const now = audioCtx.currentTime
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()

    if (variant === 'sharp') {
      // Crisp mechanical detent click (switch levers)
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(1400, now)
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.008)
      gain.gain.setValueAtTime(0.04, now)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.008)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start(now)
      osc.stop(now + 0.008)
    } else if (variant === 'toggle') {
      // Subtle toggle pop
      osc.type = 'sine'
      osc.frequency.setValueAtTime(950, now)
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.012)
      gain.gain.setValueAtTime(0.03, now)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start(now)
      osc.stop(now + 0.012)
    } else {
      // Soft organic tap (selecting apps / tabs)
      osc.type = 'sine'
      osc.frequency.setValueAtTime(750, now)
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.015)
      gain.gain.setValueAtTime(0.025, now)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start(now)
      osc.stop(now + 0.015)
    }
  } catch {
    // Graceful fallback for restricted audio environments
  }
}
