'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Check, Plus, Minus, Lock, Sparkles, ShieldAlert, ArrowRight } from 'lucide-react'

interface RuleItem {
  id: string
  text: string
  checked: boolean
}

export function RulesAndCommitments() {
  const [rules, setRules] = useState<RuleItem[]>([
    { id: 'r1', text: 'No feeds before breakfast', checked: true },
    { id: 'r2', text: 'Messages after 8pm can wait', checked: true },
    { id: 'r3', text: 'Keep the bedroom screen-free', checked: true },
    { id: 'r4', text: '3-second delay on infinite scrolls', checked: false },
  ])

  const [commitments, setCommitments] = useState<RuleItem[]>([
    { id: 'c1', text: 'Read a physical book for 20 minutes', checked: true },
    { id: 'c2', text: 'Call someone you care about', checked: true },
    { id: 'c3', text: 'Make space for an unhurried idea', checked: true },
    { id: 'c4', text: 'Drink water and look out the window', checked: false },
  ])

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, checked: !r.checked } : r))
    )
  }

  const toggleCommitment = (id: string) => {
    setCommitments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, checked: !c.checked } : c))
    )
  }

  const activeRulesCount = rules.filter((r) => r.checked).length
  const activeCommitmentsCount = commitments.filter((c) => c.checked).length

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-[var(--border)]" id="boundaries">
      {/* Heading */}
      <div className="max-w-2xl mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-[11px] font-semibold text-[var(--moss)] uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Heart of It</span>
        </div>
        <h2 className="text-fluid-h2 font-serif font-normal tracking-tight text-[var(--foreground)]">
          Boundaries are easier<br />
          <em className="text-[var(--moss)] not-italic italic">when they point somewhere.</em>
        </h2>
        <p className="text-sm text-[var(--muted)] mt-3 leading-relaxed">
          Traditional app blockers only tell you what to stop. Solbrim balances restraint with the generative commitments that give your day real meaning.
        </p>
      </div>

      {/* Rules vs Commitments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {/* Rules Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[var(--foreground)] text-[var(--background)] flex flex-col justify-between shadow-xl transition-all duration-300 hover:translate-y-[-4px]">
          <div>
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs uppercase font-bold tracking-widest text-[#5a564f]">Rules</span>
              <span className="text-xs font-mono text-[#7a7469]">{activeRulesCount} active</span>
            </div>

            <div className="text-5xl font-extralight text-[#7a7469] mb-4">
              <Minus className="w-8 h-8 stroke-[1.5]" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight mb-2 text-[#0b0d0e]">
              What you choose<br />not to do.
            </h3>
            <p className="text-xs text-[#6e685f] mb-6">
              Restraints that silence artificial urgency and protect your baseline calm.
            </p>

            {/* Interactive Items */}
            <ul className="space-y-2.5">
              {rules.map((rule) => (
                <li key={rule.id}>
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`w-full text-left p-3 rounded-xl transition-colors flex items-center justify-between text-xs font-medium ${
                      rule.checked
                        ? 'bg-[#e6dfd1] text-[#0b0d0e]'
                        : 'bg-transparent text-[#8a8274] hover:bg-[#e6dfd1]/50'
                    }`}
                  >
                    <span>{rule.text}</span>
                    <span
                      className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                        rule.checked
                          ? 'border-[#0b0d0e] bg-[#0b0d0e] text-[var(--foreground)]'
                          : 'border-[#a8a192]'
                      }`}
                    >
                      {rule.checked && <Check className="w-3 h-3 stroke-[2.5]" />}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8 mt-6 border-t border-[#d8d0be] flex items-center justify-between text-xs text-[#6e685f]">
            <span>A little less noise</span>
            <span className="font-mono text-[11px]">Subtractive Living</span>
          </div>
        </div>

        {/* Commitments Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[var(--moss)] text-[#0b0d0e] flex flex-col justify-between shadow-xl transition-all duration-300 hover:translate-y-[-4px]">
          <div>
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs uppercase font-bold tracking-widest text-[#5c441c]">Commitments</span>
              <span className="text-xs font-mono text-[#5c441c]">{activeCommitmentsCount} active</span>
            </div>

            <div className="text-5xl font-extralight text-[#5c441c] mb-4">
              <Plus className="w-8 h-8 stroke-[1.5]" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight mb-2 text-[#0b0d0e]">
              What you are choosing<br />to pursue.
            </h3>
            <p className="text-xs text-[#5c441c]/80 mb-6">
              Intentions that fill the void created by stepping away from your phone.
            </p>

            {/* Interactive Items */}
            <ul className="space-y-2.5">
              {commitments.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => toggleCommitment(item.id)}
                    className={`w-full text-left p-3 rounded-xl transition-colors flex items-center justify-between text-xs font-medium ${
                      item.checked
                        ? 'bg-[#dba244] text-[#0b0d0e]'
                        : 'bg-transparent text-[#6e5326] hover:bg-[#dba244]/50'
                    }`}
                  >
                    <span>{item.text}</span>
                    <span
                      className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                        item.checked
                          ? 'border-[#0b0d0e] bg-[#0b0d0e] text-[var(--moss)]'
                          : 'border-[#7a5f33]'
                      }`}
                    >
                      {item.checked && <Check className="w-3 h-3 stroke-[2.5]" />}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8 mt-6 border-t border-[#dba244] flex items-center justify-between text-xs text-[#5c441c]">
            <span>A little more life</span>
            <span className="font-mono text-[11px]">Generative Presence</span>
          </div>
        </div>
      </div>

      {/* Real App Strict Lock & Anti-Removal Feature Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[var(--card)] border border-[var(--border)]">
        <div className="md:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--background)] border border-[var(--border)] text-[10px] font-mono uppercase text-[var(--moss)]">
            <Lock className="w-3 h-3" />
            <span>Asymmetric Strict Lock</span>
          </div>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-normal text-[var(--foreground)]">
            &ldquo;Tightening any of these is always free.<br />
            <em className="text-[var(--moss)] not-italic italic">Only the loosening direction is held.&rdquo;</em>
          </h3>

          <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed">
            Most people bypass app blockers in moments of craving because conventional tools trap them or make it too easy to quit. Solbrim introduces an ingenious asymmetric principle: you can always make your focus stricter at any moment, but loosening rules is frozen until your chosen duration expires (+1d, +3d, +1w, +1mo).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div className="text-xs font-semibold text-[var(--foreground)] mb-1">Anti-Removal Shield</div>
              <div className="text-[11px] text-[var(--muted)]">Protects Android Settings so you cannot impulsively delete the app during cravings.</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div className="text-xs font-semibold text-[var(--foreground)] mb-1">Preserves Emergency Agency</div>
              <div className="text-[11px] text-[var(--muted)]">Never locks your entire phone or blocks essential banking and emergency tools.</div>
            </div>
          </div>
        </div>

        {/* Real Screenshot Preview (Constrained to fit viewport) */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative h-[min(460px,56svh)] w-auto aspect-[9/19.5] max-w-[245px] mx-auto rounded-[36px] p-2 bg-gradient-to-b from-[#3a3e40] via-[#1a1c1d] to-[#0e1011] border border-[#484e51] shadow-2xl select-none">
            <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-black border border-[#2a2e30] z-20" />
            <div className="w-full h-full rounded-[28px] bg-[#0b0d0e] overflow-hidden relative shadow-inner">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/screenshots/app-strict-lock.png`}
                alt="Solbrim Strict Lock configuration screen"
                fill
                sizes="(max-width: 768px) 230px, 250px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
