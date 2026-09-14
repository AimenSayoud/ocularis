import React from 'react'
import { Check, X, Minus, Sparkles } from 'lucide-react'

export function ComparisonSection() {
  const comparisonData = [
    {
      feature: 'Core Philosophy',
      blockers: 'Punishment & brick walls',
      lifestyle: 'Gamified "Focus Scores"',
      ocularis: 'Mindful pause & conscious choice',
    },
    {
      feature: 'When you need to open an app',
      blockers: 'Hard lockout (panic in emergencies)',
      lifestyle: 'Delayed shields & guilt-tripping',
      ocularis: 'Gentle 3s breath + conscious confirmation',
    },
    {
      feature: 'Handling slips & interruptions',
      blockers: 'Demerits & locked profiles',
      lifestyle: 'Broken streaks & score drops',
      ocularis: 'Anti-streak forgiveness & weekly flow',
    },
    {
      feature: 'Privacy & Data Storage',
      blockers: 'VPN loopbacks & local admin access',
      lifestyle: 'Cloud sync & community leaderboards',
      ocularis: '100% on-device & zero telemetry',
    },
    {
      feature: 'Wellbeing & Physical Strain',
      blockers: 'Ignored completely',
      lifestyle: 'Software-only focus tracking',
      ocularis: '20-20-20 eye rest & circadian dimming',
    },
    {
      feature: 'Pricing Model',
      blockers: 'Freemium with strict limits',
      lifestyle: 'Expensive $99.99/year subscriptions',
      ocularis: 'Fair, transparent, no dark patterns',
    },
  ]

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-[var(--border)]" id="comparison">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="eyebrow mb-2">Honest Comparison</p>
        <h2 className="text-fluid-h2 font-serif font-normal tracking-tight mb-4 text-[var(--foreground)]">
          Why Ocularis feels<br />
          <em className="text-[var(--moss)] not-italic italic">completely different.</em>
        </h2>
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          Most apps treat you as someone who needs to be disciplined. Ocularis is designed for thoughtful adults seeking quiet sovereignty over their own time.
        </p>
      </div>

      {/* Desktop Comparison Table (md+) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-[var(--border)]">
              <th className="py-4 px-4 text-xs uppercase tracking-wider text-[var(--muted)] font-mono w-1/4">
                Dimension
              </th>
              <th className="py-4 px-4 text-xs font-semibold text-[var(--muted)] w-1/4">
                Conventional Blockers
              </th>
              <th className="py-4 px-4 text-xs font-semibold text-[var(--muted)] w-1/4">
                $100/yr "Score" Apps
              </th>
              <th className="py-4 px-4 text-xs font-semibold text-[var(--moss)] bg-[var(--card)] rounded-t-2xl w-1/4 border-t border-x border-[var(--border)]">
                <span className="flex items-center gap-1.5 font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--moss)]" />
                  Ocularis
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] text-xs">
            {comparisonData.map((row, i) => (
              <tr key={row.feature} className="hover:bg-[var(--card)]/30 transition-colors">
                <td className="py-4 px-4 font-medium text-[var(--foreground)]">
                  {row.feature}
                </td>
                <td className="py-4 px-4 text-[var(--muted)] leading-relaxed">
                  <div className="flex items-start gap-1.5">
                    <X className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span>{row.blockers}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-[var(--muted)] leading-relaxed">
                  <div className="flex items-start gap-1.5">
                    <Minus className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{row.lifestyle}</span>
                  </div>
                </td>
                <td className={`py-4 px-4 text-[var(--foreground)] font-medium bg-[var(--card)] border-x border-[var(--border)] leading-relaxed ${
                  i === comparisonData.length - 1 ? 'rounded-b-2xl border-b' : ''
                }`}>
                  <div className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[var(--moss)] shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{row.ocularis}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards (< md) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {comparisonData.map((item) => (
          <div
            key={item.feature}
            className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-3.5 shadow-md"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)]/60 pb-2.5">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">
                {item.feature}
              </span>
            </div>

            {/* Ocularis Highlight */}
            <div className="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--moss)]/30 flex items-start gap-2.5 shadow-inner">
              <Sparkles className="w-4 h-4 text-[var(--moss)] shrink-0 mt-0.5" />
              <div>
                <span className="text-[11px] font-bold font-mono uppercase tracking-wider text-[var(--moss)] block mb-0.5">
                  Ocularis
                </span>
                <span className="text-xs text-[var(--foreground)] font-medium leading-relaxed">
                  {item.ocularis}
                </span>
              </div>
            </div>

            {/* Other Apps Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 text-xs pt-1">
              <div className="p-2.5 rounded-lg bg-[var(--background)]/40 border border-[var(--border)]/50">
                <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono text-rose-400 font-medium mb-1">
                  <X className="w-3 h-3" />
                  <span>Blockers</span>
                </div>
                <span className="text-[11px] text-[var(--muted)] leading-snug block">
                  {item.blockers}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-[var(--background)]/40 border border-[var(--border)]/50">
                <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono text-amber-400 font-medium mb-1">
                  <Minus className="w-3 h-3" />
                  <span>$100/yr Apps</span>
                </div>
                <span className="text-[11px] text-[var(--muted)] leading-snug block">
                  {item.lifestyle}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
