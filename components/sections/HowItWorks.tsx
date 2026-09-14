import React from 'react'

export function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Choose what matters',
      desc: 'Start small. Pick one application or one specific pocket of your day (like the first 30 minutes after waking up) where you want room to think.',
    },
    {
      num: '02',
      title: 'Set a few gentle boundaries',
      desc: 'Turn your intention into a subtle rule that feels natural. Add a 3-second breathing delay, an intention prompt, or an eye-rest cue.',
    },
    {
      num: '03',
      title: 'Return to your day',
      desc: 'Let Ocularis quietly hold the line in the background with zero battery drain and zero guilt loops while you get on with real life.',
    },
  ]

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-[var(--border)]" id="how-it-works">
      {/* Heading */}
      <div className="max-w-2xl mb-16">
        <p className="eyebrow mb-2">How it works</p>
        <h2 className="text-fluid-h2 font-serif font-normal tracking-tight text-[var(--foreground)]">
          Less managing.<br />
          <em className="text-[var(--moss)] not-italic italic">More living.</em>
        </h2>
        <p className="text-sm text-[var(--muted)] mt-3">
          Setting up Ocularis takes less than two minutes. No complex dashboards to configure or maintain.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step) => (
          <article
            key={step.num}
            className="pt-8 border-t border-[var(--border)] flex flex-col justify-between group"
          >
            <div>
              <span className="font-mono text-xs font-semibold text-[var(--moss)] tracking-wider">
                {step.num}
              </span>
              <h3 className="text-xl font-serif font-normal text-[var(--foreground)] mt-6 mb-3 group-hover:text-[var(--moss)] transition-colors">
                {step.title}
              </h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                {step.desc}
              </p>
            </div>
            <div className="mt-8 text-[11px] text-[var(--muted)] opacity-60 font-mono">
              Effortless Onboarding
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
