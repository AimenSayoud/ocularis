import React from 'react'

interface MarkProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Mark({ className = '', size = 'md' }: MarkProps) {
  const scaleMap = {
    sm: 'scale-75',
    md: 'scale-100',
    lg: 'scale-125 origin-center',
  }

  return (
    <span
      className={`signal-mark inline-flex flex-col items-center justify-start text-[var(--moss)] select-none ${scaleMap[size]} ${className}`}
      aria-hidden="true"
    >
      <span className="signal-arc" />
      <span className="signal-bar signal-bar-wide" />
      <span className="signal-bar signal-bar-medium" />
      <span className="signal-bar signal-bar-short" />
      <span className="signal-bar signal-bar-tiny" />
    </span>
  )
}
