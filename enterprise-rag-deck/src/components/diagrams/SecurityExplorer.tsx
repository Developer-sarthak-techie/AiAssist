import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Lock, Server, Shield, UserCheck } from 'lucide-react'
import { useState } from 'react'

const layers = [
  {
    id: 'identity',
    title: 'Identity & SSO',
    icon: UserCheck,
    body: 'Federated identity maps to ServiceNow roles and assignment groups for ABAC decisions.',
  },
  {
    id: 'acl',
    title: 'ACL / RBAC before retrieval',
    icon: Lock,
    body: 'Metadata filters enforce row-level security. Unauthorized vectors never enter the candidate set.',
  },
  {
    id: 'gateway',
    title: 'Secure API gateway',
    icon: Shield,
    body: 'Rate limits, prompt-injection checks, audit IDs, and tenant isolation at the edge.',
  },
  {
    id: 'data',
    title: 'Encryption & residency',
    icon: Server,
    body: 'TLS in transit, KMS-backed storage at rest, configurable regions for data sovereignty.',
  },
]

export function SecurityExplorer() {
  const [open, setOpen] = useState<string | null>('acl')

  return (
    <div className="mx-auto grid max-w-3xl gap-3">
      {layers.map((layer, i) => {
        const Icon = layer.icon
        const isOpen = open === layer.id
        return (
          <motion.div
            key={layer.id}
            layout
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : layer.id)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-cyan-500/5"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-bold text-[var(--text)]">{layer.title}</span>
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="border-t border-[var(--border)]"
                >
                  <p className="px-4 py-3 text-sm leading-relaxed text-[var(--text-muted)]">{layer.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </div>
  )
}
