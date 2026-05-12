import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const steps = [
  'ServiceNow',
  'Sync',
  'Process',
  'Chunk',
  'Embed',
  'Vector DB',
  'Retrieve',
  'Rerank',
  'Prompt',
  'LLM',
  'Answer',
]

export function PipelineFlow({ dense = false }: { dense?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1 md:gap-2 py-4">
      {steps.map((label, i) => (
        <div key={label} className="flex items-center gap-1 md:gap-2">
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: dense ? i * 0.04 : i * 0.08, type: 'spring', stiffness: 380, damping: 28 }}
            className="relative"
          >
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-2 md:px-3 md:py-2.5 text-[10px] md:text-xs font-semibold tracking-wide text-[var(--text)] shadow-sm whitespace-nowrap">
              {label}
            </div>
            <motion.span
              className="pointer-events-none absolute -inset-px rounded-xl opacity-0"
              animate={{ opacity: [0, 0.45, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.15 }}
              style={{
                background: `linear-gradient(90deg, transparent, var(--glow), transparent)`,
              }}
            />
          </motion.div>
          {i < steps.length - 1 && (
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] hidden sm:block" />
          )}
        </div>
      ))}
    </div>
  )
}
