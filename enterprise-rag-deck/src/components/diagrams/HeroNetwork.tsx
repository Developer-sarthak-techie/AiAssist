import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'

export function HeroNetwork() {
  const root = useRef<SVGSVGElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const nodes = el.querySelectorAll('[data-node]')
    const lines = el.querySelectorAll('[data-line]')
    gsap.fromTo(
      lines,
      { strokeDashoffset: 80 },
      { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out', stagger: 0.08 },
    )
    gsap.fromTo(
      nodes,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.6)', stagger: 0.1, delay: 0.2 },
    )
    const tl = gsap.timeline({ repeat: -1, yoyo: true })
    tl.to(nodes, { opacity: 0.85, duration: 1.8, ease: 'sine.inOut' })
    return () => {
      tl.kill()
      gsap.killTweensOf(nodes)
      gsap.killTweensOf(lines)
    }
  }, [])

  return (
    <svg
      ref={root}
      viewBox="0 0 400 220"
      className="h-full w-full max-h-[280px] text-cyan-500/90 dark:text-cyan-400/80"
      aria-hidden
    >
      <defs>
        <linearGradient id="ln" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={80 + i * 120} cy={40 + i * 18} r={3} fill="currentColor" opacity={0.35} />
      ))}
      <path
        data-line
        d="M 40 120 C 100 60, 160 180, 220 100 S 320 40, 360 120"
        fill="none"
        stroke="url(#ln)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="80"
        strokeDashoffset="80"
      />
      <path
        data-line
        d="M 50 160 C 130 120, 200 200, 280 140 S 340 80, 370 150"
        fill="none"
        stroke="url(#ln)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="80"
        strokeDashoffset="80"
        opacity={0.6}
      />
      <g data-node transform="translate(55,105)">
        <rect x={-28} y={-16} rx={8} width={56} height={32} fill="var(--bg-elevated)" stroke="currentColor" strokeWidth={1.2} />
        <text x={0} y={5} textAnchor="middle" className="fill-[var(--text)] text-[9px] font-bold" style={{ fontFamily: 'Inter, sans-serif' }}>
          SN
        </text>
      </g>
      <g data-node transform="translate(200,88)">
        <rect x={-34} y={-18} rx={10} width={68} height={36} fill="var(--bg-elevated)" stroke="currentColor" strokeWidth={1.2} />
        <text x={0} y={6} textAnchor="middle" className="fill-[var(--text)] text-[9px] font-bold" style={{ fontFamily: 'Inter, sans-serif' }}>
          RAG
        </text>
      </g>
      <g data-node transform="translate(330,125)">
        <rect x={-36} y={-18} rx={10} width={72} height={36} fill="var(--bg-elevated)" stroke="currentColor" strokeWidth={1.2} />
        <text x={0} y={6} textAnchor="middle" className="fill-[var(--text)] text-[9px] font-bold" style={{ fontFamily: 'Inter, sans-serif' }}>
          AI
        </text>
      </g>
    </svg>
  )
}
