import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, X } from 'lucide-react'
import { useState } from 'react'

const STAGES = [
  {
    id: 'sn',
    title: 'ServiceNow',
    detail: 'Incidents, KB, CMDB, changes — emitted as events or polled deltas.',
  },
  {
    id: 'sync',
    title: 'Data sync',
    detail: 'Webhooks → durable queue (Kafka/SQS). Back-pressure aware consumers.',
  },
  {
    id: 'proc',
    title: 'Processing',
    detail: 'Normalize, dedupe, PII mask, extract metadata for RBAC filters.',
  },
  {
    id: 'chunk',
    title: 'Semantic chunking',
    detail: 'Preserve issue/resolution/RCA; hierarchical parents for citations.',
  },
  {
    id: 'emb',
    title: 'Embeddings',
    detail: 'Batch + incremental upserts; model choice aligned to policy & cost.',
  },
  {
    id: 'vec',
    title: 'Vector DB',
    detail: 'Filtered ANN + payload indexes; tenant-isolated namespaces.',
  },
  {
    id: 'ret',
    title: 'Hybrid retrieval',
    detail: 'BM25 + dense fusion; metadata ACL applied before scoring.',
  },
  {
    id: 'rerank',
    title: 'Reranker',
    detail: 'Cross-encoder narrows context; reduces tokens to the LLM.',
  },
  {
    id: 'llm',
    title: 'LLM + API',
    detail: 'Grounded prompt template; citations; confidence; audit logging.',
  },
]

type Props = { open: boolean; onClose: () => void }

export function ArchitectureExplorer({ open, onClose }: Props) {
  const [expanded, setExpanded] = useState<string | null>('ret')

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center md:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            aria-label="Close explorer"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="relative z-10 m-4 max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Interactive</p>
                <h3 className="text-lg font-bold text-[var(--text)]">Architecture explorer</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl p-2 text-[var(--text-muted)] transition hover:bg-cyan-500/10"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[calc(85vh-5rem)] overflow-y-auto p-4">
              {STAGES.map((st) => {
                const isOpen = expanded === st.id
                return (
                  <div key={st.id} className="mb-2 overflow-hidden rounded-2xl border border-[var(--border)] bg-white/50 dark:bg-slate-900/40">
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : st.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-cyan-500/5"
                    >
                      <span className="text-sm font-bold text-[var(--text)]">{st.title}</span>
                      <ChevronRight className={`h-4 w-4 shrink-0 transition ${isOpen ? 'rotate-90' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="border-t border-[var(--border)]"
                        >
                          <p className="px-4 py-3 text-sm leading-relaxed text-[var(--text-muted)]">{st.detail}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
