import { motion } from 'framer-motion'

const points = [
  { x: 18, y: 55, label: 'INC' },
  { x: 42, y: 28, label: 'KB' },
  { x: 68, y: 62, label: 'CHG' },
  { x: 88, y: 38, label: 'Q' },
  { x: 55, y: 78, label: 'CMDB' },
]

export function EmbeddingViz() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3">
      <p className="text-center text-xs text-[var(--text-muted)]">Semantic proximity in embedding space (schematic)</p>
      <svg viewBox="0 0 100 100" className="h-48 w-full max-w-sm overflow-visible rounded-2xl border border-[var(--border)] bg-gradient-to-br from-cyan-500/5 to-blue-500/10">
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="52" r="38" fill="url(#glow)" />
        {points.map((p, i) => (
          <motion.g key={p.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.08 * i }}>
            <circle cx={p.x} cy={p.y} r="5" fill="#0e7490" opacity={0.85} />
            <text x={p.x} y={p.y + 14} textAnchor="middle" className="fill-[var(--text-muted)] text-[5px] font-semibold">
              {p.label}
            </text>
          </motion.g>
        ))}
        <motion.line
          x1="42"
          y1="28"
          x2="88"
          y2="38"
          stroke="#38bdf8"
          strokeWidth="0.8"
          strokeDasharray="2 2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, repeat: Infinity, repeatType: 'reverse' }}
        />
      </svg>
      <p className="text-center text-[11px] text-[var(--text-muted)]">Keyword search matches tokens; vectors match meaning.</p>
    </div>
  )
}
