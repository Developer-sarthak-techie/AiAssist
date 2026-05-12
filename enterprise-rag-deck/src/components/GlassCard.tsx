import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  glow?: boolean
}

export function GlassCard({ children, className = '', glow }: Props) {
  return (
    <div
      className={`glass rounded-2xl p-5 md:p-6 ${glow ? 'glow-ring' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
