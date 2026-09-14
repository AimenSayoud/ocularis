'use client'

import React from 'react'
import { Hourglass, Shield, BellRing, Shuffle } from 'lucide-react'
import { SpotlightCard } from '../ui/SpotlightCard'
import { playTactileClick } from '@/lib/sound'

export function LeversSection() {
  const levers = [
    {
      num: '01',
      title: 'Delay',
      subtitle: 'The Stimulus-Response Gap',
      desc: 'A brief 3-second breath between the thumb’s automatic reflex and the screen opening. Neurologically proven to break compulsive habit loops.',
      icon: Hourglass,
    },
    {
      num: '02',
      title: 'Friction',
      subtitle: 'Interrupting Autopilot',
      desc: 'Small, intentional checkpoints. A quick intention question or a deliberate swipe that forces you to acknowledge why you are opening the app.',
      icon: Shield,
    },
    {
      num: '03',
      title: 'Salience',
      subtitle: 'A Quiet Mirror',
      desc: 'Gentle contextual reminders of what you said was important today. Not an angry pop-up, but a peaceful reflection of your real priorities.',
      icon: BellRing,
    },
    {
      num: '04',
      title: 'Substitution',
      subtitle: 'Kinder Alternatives',
      desc: 'Impulse is often thirst, fatigue, or boredom in disguise. Ocularis gives you instant one-tap alternatives: read, step outside, drink water, or rest your eyes.',
      icon: Shuffle,
    },
  ]

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-[var(--border)]" id="levers">
      {/* Section Header */}
      <div className="max-w-2xl mb-16">
        <p className="eyebrow mb-2">Gentle by design</p>
        <h2 className="text-fluid-h2 font-serif font-normal tracking-tight text-[var(--foreground)]">
          Four ways to make<br />
          <em className="text-[var(--moss)] not-italic italic">the pause possible.</em>
        </h2>
        <p className="text-sm text-[var(--muted)] mt-3 leading-relaxed">
          Behavioral scientists know that brute-force deprivation backfires. Ocularis uses subtle behavioral levers to return agency back into your hands.
        </p>
      </div>

      {/* 4 Levers Spotlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {levers.map((lever) => {
          const Icon = lever.icon
          return (
            <SpotlightCard
              key={lever.num}
              onClick={() => playTactileClick('soft')}
              className="p-6 flex flex-col justify-between transition-all duration-300 hover:translate-y-[-4px] group cursor-pointer shadow-lg hover:shadow-[var(--moss)]/5"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs font-semibold text-[var(--moss)] tracking-wider">
                    {lever.num}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-center text-[var(--muted)] group-hover:text-[var(--moss)] group-hover:border-[var(--moss)]/40 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-2xl font-serif font-normal text-[var(--foreground)] mb-1">
                  {lever.title}
                </h3>
                <span className="text-[11px] uppercase tracking-wider text-[var(--moss)] font-medium block mb-3">
                  {lever.subtitle}
                </span>

                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  {lever.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--border)]/60 text-[10px] text-[var(--muted)] font-mono flex items-center justify-between">
                <span>Gentle Intervention</span>
                <span className="text-[var(--moss)] opacity-0 group-hover:opacity-100 transition-opacity">&rarr;</span>
              </div>
            </SpotlightCard>
          )
        })}
      </div>
    </section>
  )
}
