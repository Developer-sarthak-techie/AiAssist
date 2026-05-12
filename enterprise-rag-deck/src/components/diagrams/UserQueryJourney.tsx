import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Brain,
  FileText,
  Filter,
  Layers,
  MessageSquare,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const STEPS = [
  {
    icon: MessageSquare,
    title: '1 · User input',
    short: 'Query',
    body: 'Analyst asks a question in natural language (Virtual Agent, portal widget, or REST API).',
  },
  {
    icon: ShieldCheck,
    title: '2 · Identity & scope',
    short: 'ACL',
    body: 'SSO / SN session resolves roles, groups, region. Allowed sources are fixed before any search.',
  },
  {
    icon: Brain,
    title: '3 · Query understanding',
    short: 'NLU',
    body: 'Intent, entities, and filters are inferred so retrieval targets the right record types.',
  },
  {
    icon: Filter,
    title: '4 · Metadata filter',
    short: 'RBAC',
    body: 'Vector / keyword queries run only on chunks whose tags match the user’s access boundary.',
  },
  {
    icon: Layers,
    title: '5 · Hybrid retrieval',
    short: 'HNSW+BM25',
    body: 'Dense vectors + lexical signals are fused so both meaning and exact IDs (INC, KB) surface.',
  },
  {
    icon: Scale,
    title: '6 · Reranking',
    short: 'Rerank',
    body: 'A cross-encoder re-orders the top candidates so the best passages win before the LLM.',
  },
  {
    icon: FileText,
    title: '7 · Prompt + LLM',
    short: 'Gen',
    body: 'Grounded template: context bundle + rules → model produces answer with citations.',
  },
  {
    icon: BadgeCheck,
    title: '8 · Fruitful result',
    short: 'Out',
    body: 'Cited answer, confidence, and links back to ServiceNow records the user can act on.',
  },
] as const

export function UserQueryJourney() {
  return (
    <div className="relative mx-auto max-w-6xl">
      <p className="mb-6 text-center text-sm text-[var(--text-muted)]">
        One question → governed retrieval → grounded, actionable response
      </p>

      {/* Desktop: horizontal snake with connecting line */}
      <div className="relative hidden md:block">
        <svg className="absolute left-[4%] right-[4%] top-[52%] h-24 w-[92%] text-[var(--accent)]/35" preserveAspectRatio="none" aria-hidden>
          <path
            d="M 0 12 Q 120 40 240 12 T 480 12 T 720 12 T 960 12 T 1200 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="relative z-10 grid grid-cols-4 gap-y-14 gap-x-4">
          {STEPS.slice(0, 4).map((step, i) => (
            <StepCard key={step.title} step={step} delay={i * 0.07} />
          ))}
          {STEPS.slice(4, 8).map((step, i) => (
            <StepCard key={step.title} step={step} delay={(i + 4) * 0.07} row2 />
          ))}
        </div>
      </div>

      {/* Mobile: vertical timeline */}
      <div className="relative space-y-3 md:hidden">
        <div className="absolute left-[22px] top-3 bottom-3 w-px bg-gradient-to-b from-[var(--accent)]/50 via-[var(--accent)]/25 to-[var(--accent)]/50" />
        {STEPS.map((step, i) => (
          <StepCard key={step.title} step={step} delay={i * 0.06} vertical />
        ))}
      </div>

      {/* Outcome callout */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] px-4 py-4 text-center"
      >
        <Sparkles className="h-6 w-6 shrink-0 text-[var(--accent)]" />
        <p className="max-w-2xl text-sm font-medium text-[var(--text)]">
          <strong>Result:</strong> fewer dead ends, less hallucination risk, and every claim traceable to an allowed
          ServiceNow artifact — the opposite of a generic chat reply.
        </p>
      </motion.div>
    </div>
  )
}

function StepCard({
  step,
  delay,
  row2,
  vertical,
}: {
  step: (typeof STEPS)[number]
  delay: number
  row2?: boolean
  vertical?: boolean
}) {
  const Icon = step.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: vertical ? 16 : row2 ? 20 : -12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay, type: 'spring', stiffness: 420, damping: 28 }}
      className={`glass relative rounded-2xl p-4 ${vertical ? 'ml-12' : ''} ${row2 ? 'translate-y-2' : '-translate-y-1'}`}
    >
      {!vertical && (
        <span className="absolute -top-2 left-3 rounded-md bg-[var(--accent)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
          {step.short}
        </span>
      )}
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 text-left">
          <h4 className="text-sm font-bold leading-tight text-[var(--text)]">{step.title}</h4>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">{step.body}</p>
        </div>
      </div>
    </motion.div>
  )
}
