import { motion } from 'framer-motion'
import { Database, Filter, Layers, Search, Sparkles, Wand2 } from 'lucide-react'

const nodes = [
  { icon: Search, label: 'Query understanding' },
  { icon: Filter, label: 'Metadata filter' },
  { icon: Layers, label: 'Hybrid search' },
  { icon: Database, label: 'Vector + BM25' },
  { icon: Wand2, label: 'Reranker' },
  { icon: Sparkles, label: 'LLM + citations' },
]

export function RetrievalVisualizer() {
  return (
    <div className="relative mx-auto max-w-4xl py-6">
      <div className="absolute left-[8%] right-[8%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
        {nodes.map(({ icon: Icon, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass relative z-10 flex flex-col items-center gap-2 rounded-2xl p-4 text-center"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/15 text-cyan-600 dark:text-cyan-400">
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-[11px] font-semibold leading-tight text-[var(--text)]">{label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
