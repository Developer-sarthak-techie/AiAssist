import { motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  GitBranch,
  LineChart,
  Lock,
  Radar,
  Shield,
  Sparkles,
  Target,
  Telescope,
  Zap,
} from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { CostCharts } from '../components/diagrams/CostCharts'
import { EmbeddingViz } from '../components/diagrams/EmbeddingViz'
import { HeroNetwork } from '../components/diagrams/HeroNetwork'
import { PipelineFlow } from '../components/diagrams/PipelineFlow'
import { RetrievalVisualizer } from '../components/diagrams/RetrievalVisualizer'
import { SecurityExplorer } from '../components/diagrams/SecurityExplorer'
import { UserQueryJourney } from '../components/diagrams/UserQueryJourney'

function Headline({ kicker, title, subtitle }: { kicker?: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      {kicker && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">{kicker}</p>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text)] md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base text-[var(--text-muted)] md:text-lg">{subtitle}</p>}
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2 text-sm text-[var(--text-muted)] md:grid-cols-2">
      {items.map((t) => (
        <li key={t} className="flex gap-2 rounded-xl border border-[var(--border)] bg-white/40 px-3 py-2 dark:bg-slate-900/30">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

export function SlideContent({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="relative flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center text-center">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="particle left-[10%] top-[20%] h-32 w-32" />
            <span className="particle right-[15%] top-[30%] h-24 w-24" style={{ animationDelay: '2s' }} />
            <span className="particle left-[40%] bottom-[15%] h-20 w-20" style={{ animationDelay: '4s' }} />
          </div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10 w-full max-w-4xl px-4">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400">Enterprise platform</p>
            {/* Product name: draw-up stagger + continuous shimmer */}
            <div className="mb-6 flex flex-wrap items-baseline justify-center gap-x-1 md:gap-x-2">
              {(
                [
                  { text: 'Ecco', delay: 0.2 },
                  { text: ' - ', delay: 0.38 },
                  { text: 'assist', delay: 0.54 },
                ] as const
              ).map(({ text, delay }) => (
                <motion.span
                  key={text === ' - ' ? 'dash' : text}
                  initial={{ opacity: 0, y: 56 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay,
                    duration: 0.72,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="ecco-assist-shine font-black tracking-tight"
                  style={{
                    fontSize: 'clamp(2.25rem, 6vw, 4.25rem)',
                    lineHeight: 1.05,
                  }}
                >
                  {text}
                </motion.span>
              ))}
            </div>
            <h1 className="bg-gradient-to-r from-slate-900 via-cyan-800 to-blue-800 bg-clip-text text-4xl font-black tracking-tight text-transparent dark:from-white dark:via-cyan-200 dark:to-blue-200 md:text-6xl">
              Enterprise AI Knowledge Intelligence Platform
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--text-muted)] md:text-xl">Secure RAG architecture for ServiceNow</p>
            <div className="mx-auto mt-10 h-52 w-full max-w-lg">
              <HeroNetwork />
            </div>
            <div className="mt-10 grid gap-2 text-sm text-[var(--text-muted)] md:grid-cols-3">
              {/* <GlassCard className="!p-3 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Prepared for</p>
                <p className="font-semibold text-[var(--text)]">[Client Name]</p>
              </GlassCard>
              <GlassCard className="!p-3 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Prepared by</p>
                <p className="font-semibold text-[var(--text)]">[Your Organization]</p>
              </GlassCard>
              <GlassCard className="!p-3 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Date</p>
                <p className="font-semibold text-[var(--text)]">[Date]</p>
              </GlassCard> */}
            </div>
          </motion.div>
        </div>
      )
    case 1:
      return (
        <>
          <Headline kicker="Executive summary" title="From fragmented knowledge to grounded answers" subtitle="Operational reality for global enterprise service desks." />
          <div className="grid gap-6 lg:grid-cols-2">
            <GlassCard glow>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-rose-600 dark:text-rose-400">
                <Target className="h-4 w-4" /> Before
              </h3>
              <Bullets
                items={[
                  'Knowledge silos across incidents, KB, CMDB, and changes',
                  'Slow resolution — agents re-discover known fixes',
                  'Manual search — keyword tools miss semantic intent',
                  'No unified intelligence layer for ServiceNow data',
                ]}
              />
            </GlassCard>
            <GlassCard glow>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-cyan-600 dark:text-cyan-400">
                <Sparkles className="h-4 w-4" /> After (RAG)
              </h3>
              <Bullets
                items={[
                  'One retrieval layer across approved enterprise sources',
                  'Grounded answers with citations to tickets & articles',
                  'Semantic + keyword hybrid retrieval for precision',
                  'Governed AI ready for agents and workflow automation',
                ]}
              />
            </GlassCard>
          </div>
        </>
      )
    case 2:
      return (
        <>
          <Headline kicker="Foundation" title="What is Retrieval-Augmented Generation?" subtitle="LLM reasoning constrained by verified enterprise context." />
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <GlassCard>
              <h3 className="mb-4 text-sm font-bold text-[var(--text)]">Five pillars</h3>
              <div className="space-y-3 text-sm text-[var(--text-muted)]">
                <p>
                  <strong className="text-[var(--text)]">Retrieval</strong> — fetch the most relevant chunks from the knowledge index.
                </p>
                <p>
                  <strong className="text-[var(--text)]">Embeddings</strong> — dense vectors representing semantic meaning of text.
                </p>
                <p>
                  <strong className="text-[var(--text)]">Vector search</strong> — nearest-neighbor lookup in high-dimensional space.
                </p>
                <p>
                  <strong className="text-[var(--text)]">Context grounding</strong> — only approved passages are passed to the model.
                </p>
                <p>
                  <strong className="text-[var(--text)]">LLM reasoning</strong> — synthesis, formatting, and next-step suggestions.
                </p>
              </div>
            </GlassCard>
            <GlassCard className="flex flex-col justify-center">
              <p className="mb-4 text-center text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Flow</p>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
                {['User query', 'Retrieval', 'Context', 'LLM', 'Grounded response'].map((s, i) => (
                  <span key={s} className="flex items-center gap-2">
                    <span className="rounded-lg bg-cyan-500/15 px-3 py-2 text-[var(--text)]">{s}</span>
                    {i < 4 && <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-center text-xs text-[var(--text-muted)]">“AI memory” = your indexed, permissioned ServiceNow corpus — not model weights.</p>
            </GlassCard>
          </div>
        </>
      )
    case 3:
      return (
        <>
          <Headline kicker="System journey" title="End-to-end enterprise flow" subtitle="Sequential pipeline — each stage observable and tunable." />
          <GlassCard className="overflow-x-auto" glow>
            <PipelineFlow />
          </GlassCard>
          <p className="mt-4 text-center text-xs text-[var(--text-muted)]">In HTML: each block animates on scroll; expand sections in the architecture explorer (nav menu).</p>
        </>
      )
    case 4:
      return (
        <>
          <Headline kicker="Ingestion" title="ServiceNow data into the AI index" subtitle="Multiple streams, one governed pipeline." />
          <div className="grid gap-4 md:grid-cols-2">
            <GlassCard>
              <h3 className="mb-3 text-sm font-bold">Sources</h3>
              <Bullets items={['Incidents & work notes', 'KB articles', 'CMDB / CIs', 'Change requests', 'Tasks & catalog items (optional)']} />
            </GlassCard>
            <GlassCard>
              <h3 className="mb-3 text-sm font-bold">Sync strategies</h3>
              <div className="overflow-hidden rounded-xl border border-[var(--border)] text-sm">
                <div className="grid grid-cols-3 gap-px bg-[var(--border)]">
                  <div className="bg-slate-100/80 p-2 font-bold dark:bg-slate-800/80" />
                  <div className="bg-slate-100/80 p-2 text-center font-bold dark:bg-slate-800/80">Batch</div>
                  <div className="bg-cyan-500/20 p-2 text-center font-bold text-cyan-900 dark:text-cyan-100">Event-driven</div>
                </div>
                <div className="grid grid-cols-3 gap-px bg-[var(--border)]">
                  <div className="bg-white/60 p-2 font-medium dark:bg-slate-900/40">Freshness</div>
                  <div className="bg-white/60 p-2 text-center dark:bg-slate-900/40">Hours–days</div>
                  <div className="bg-cyan-500/10 p-2 text-center font-semibold text-cyan-800 dark:text-cyan-200">Near real-time</div>
                </div>
                <div className="grid grid-cols-3 gap-px bg-[var(--border)]">
                  <div className="bg-white/60 p-2 font-medium dark:bg-slate-900/40">Cost</div>
                  <div className="bg-white/60 p-2 text-center dark:bg-slate-900/40">High re-index</div>
                  <div className="bg-cyan-500/10 p-2 text-center font-semibold text-cyan-800 dark:text-cyan-200">Incremental</div>
                </div>
                <div className="grid grid-cols-3 gap-px bg-[var(--border)]">
                  <div className="bg-white/60 p-2 font-medium dark:bg-slate-900/40">Recommended</div>
                  <div className="bg-white/60 p-2 text-center dark:bg-slate-900/40">—</div>
                  <div className="flex items-center justify-center gap-1 bg-cyan-500/10 p-2 text-center text-cyan-800 dark:text-cyan-200">
                    <Zap className="h-4 w-4" /> Yes
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-[var(--text-muted)]">Webhooks / bus events → queue → workers: industry best practice for scale.</p>
            </GlassCard>
          </div>
        </>
      )
    case 5:
      return (
        <>
          <Headline kicker="Processing" title="From raw ticket to AI-ready chunks" />
          <div className="flex flex-wrap items-center justify-center gap-2 py-4 text-xs font-semibold">
            {['Raw record', 'Clean', 'Normalize', 'Dedupe', 'PII mask', 'Metadata', 'Enrich', 'Chunks'].map((s, i) => (
              <span key={s} className="flex items-center gap-2">
                <motion.span layout className="rounded-full border border-[var(--border)] bg-white/50 px-3 py-2 dark:bg-slate-900/40">
                  {s}
                </motion.span>
                {i < 7 && <ArrowRight className="h-3 w-3 text-[var(--text-muted)]" />}
              </span>
            ))}
          </div>
          <Bullets items={['HTML / work note parsing', 'Field-level allow lists', 'Language detection', 'PII & secret redaction', 'Structured metadata for RBAC filters']} />
        </>
      )
    case 6:
      return (
        <>
          <Headline kicker="Chunking" title="Chunk quality = retrieval quality" subtitle="Semantic structure beats arbitrary splits." />
          <div className="grid gap-4 lg:grid-cols-2">
            <GlassCard>
              <h3 className="mb-2 text-sm font-bold text-rose-600">Fixed-size chunks</h3>
              <p className="text-sm text-[var(--text-muted)]">May split issue from resolution; loses coherence; noisy embeddings.</p>
            </GlassCard>
            <GlassCard glow>
              <h3 className="mb-2 text-sm font-bold text-cyan-700 dark:text-cyan-400">Semantic + hierarchical</h3>
              <p className="text-sm text-[var(--text-muted)]">Preserve incident narrative, KB sections, RCA. 10–20% overlap; sizes tuned per artifact (KB vs INC).</p>
            </GlassCard>
          </div>
        </>
      )
    case 7:
      return (
        <>
          <Headline kicker="Embeddings" title="Meaning-based search" />
          <div className="grid items-center gap-6 lg:grid-cols-2">
            <GlassCard>
              <Bullets
                items={[
                  'Text → high-dimensional vector',
                  'Similar meaning → closer vectors',
                  'Enables “smart search” beyond keywords',
                  'OpenAI / BGE / E5 depending on policy',
                ]}
              />
            </GlassCard>
            <EmbeddingViz />
          </div>
        </>
      )
    case 8:
      return (
        <>
          <Headline kicker="Storage" title="Vector database architecture" subtitle="Nearest-neighbor at scale with metadata filters." />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { t: 'Qdrant', d: 'High QPS, filters, hybrid — recommended default.' },
              { t: 'Pinecone', d: 'Managed SaaS, low ops — great for fast start.' },
              { t: 'pgvector', d: 'PostgreSQL extension — simpler footprint.' },
            ].map((c) => (
              <GlassCard key={c.t}>
                <h3 className="text-lg font-bold text-[var(--text)]">{c.t}</h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{c.d}</p>
              </GlassCard>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-[var(--text-muted)]">Shards, replicas, and filtered HNSW indexes for enterprise throughput.</p>
        </>
      )
    case 9:
      return (
        <>
          <Headline kicker="Retrieval" title="Query retrieval — flagship visual" subtitle="Every step logged for audit and tuning." />
          <GlassCard glow>
            <RetrievalVisualizer />
          </GlassCard>
        </>
      )
    case 10:
      return (
        <>
          <Headline kicker="Hybrid" title="Why vector-only fails" subtitle="Combine lexical precision with semantic recall." />
          <div className="grid gap-4 md:grid-cols-3">
            <GlassCard>
              <h3 className="font-bold">Keyword</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">Exact matches, SKUs, IDs — misses paraphrases.</p>
            </GlassCard>
            <GlassCard>
              <h3 className="font-bold">Vector</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">Semantic recall — can drift on rare tokens.</p>
            </GlassCard>
            <GlassCard glow>
              <h3 className="font-bold text-cyan-700 dark:text-cyan-400">Hybrid</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">RRF-style fusion + metadata filters = enterprise precision.</p>
            </GlassCard>
          </div>
        </>
      )
    case 11:
      return (
        <>
          <Headline kicker="Reranking" title="Cross-encoder reranking" subtitle="Reorder top-K candidates before the LLM sees them." />
          <div className="flex flex-wrap items-center justify-center gap-3 py-8">
            {['Noisy top-K', 'Cross-encoder scores', 'Pruned context', 'Better answers'].map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-3 text-sm font-semibold shadow-sm dark:bg-slate-900/50"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </>
      )
    case 12:
      return (
        <>
          <Headline kicker="Prompting" title="Grounded prompt architecture" />
          <GlassCard>
            <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl bg-slate-900/90 p-4 text-left text-xs leading-relaxed text-cyan-50 dark:bg-black/50">
{`You are an enterprise ServiceNow assistant.
Answer ONLY using the provided context.
Cite incident IDs and KB articles.
If context is insufficient, say so explicitly.
Include a confidence score.`}
            </pre>
            <p className="mt-3 text-xs text-[var(--text-muted)]">Template versioned in CI; evaluated against hallucination metrics.</p>
          </GlassCard>
        </>
      )
    case 13:
      return (
        <>
          <Headline kicker="Trust" title="Security & compliance" subtitle="Designed for SOC2 / GDPR / ISO-aligned operating models." />
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {['SOC 2', 'GDPR', 'HIPAA-ready', 'ISO 27001'].map((b) => (
              <span key={b} className="rounded-full border border-[var(--border)] bg-white/60 px-4 py-1.5 text-xs font-bold dark:bg-slate-900/50">
                {b}
              </span>
            ))}
          </div>
          <Bullets items={['RBAC / ABAC', 'Row-level security via metadata', 'Encryption in transit & at rest', 'PII masking', 'Prompt injection defenses', 'Audit logging', 'Tenant isolation']} />
        </>
      )
    case 14:
      return (
        <>
          <Headline kicker="Zero trust AI" title="How data leakage is prevented" subtitle="Security happens before the LLM — never only in the prompt." />
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
            <span className="rounded-xl bg-slate-900 px-4 py-2 text-white dark:bg-white dark:text-slate-900">User</span>
            <ArrowRight className="h-4 w-4" />
            <span className="rounded-xl bg-cyan-600 px-4 py-2 text-white">ACL / filters</span>
            <ArrowRight className="h-4 w-4" />
            <span className="rounded-xl border border-[var(--border)] bg-white/70 px-4 py-2 dark:bg-slate-900/60">Retrieval</span>
            <ArrowRight className="h-4 w-4" />
            <span className="rounded-xl bg-emerald-600 px-4 py-2 text-white">Authorized chunks only</span>
          </div>
          <SecurityExplorer />
        </>
      )
    case 15:
      return (
        <>
          <Headline kicker="Economics" title="Cost estimation & comparison" subtitle="Assumptions: ~1M records, ~200 daily updates, hybrid RAG." />
          <CostCharts />
          <Bullets items={['Incremental embeddings only on change', 'Cache repeated queries', 'Smaller models for routing', 'Rerank to shrink LLM context']} />
        </>
      )
    case 16:
      return (
        <>
          <Headline kicker="Scale" title="Performance & horizontal scale" />
          <div className="grid gap-4 md:grid-cols-2">
            <GlassCard>
              <GitBranch className="mb-2 h-8 w-8 text-cyan-600" />
              <h3 className="font-bold">Queue-based workers</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">Kafka / SQS fan-out; autoscale ingestion & embedding workers.</p>
            </GlassCard>
            <GlassCard>
              <Radar className="mb-2 h-8 w-8 text-blue-600" />
              <h3 className="font-bold">Distributed retrieval</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">Stateless API tier; read replicas; regional routing for latency.</p>
            </GlassCard>
          </div>
        </>
      )
    case 17:
      return (
        <>
          <Headline kicker="Operations" title="Observability & monitoring" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Activity, l: 'Latency p50 / p95' },
              { icon: BarChart3, l: 'Retrieval precision' },
              { icon: Shield, l: 'Policy violations' },
              { icon: Lock, l: 'Audit trail completeness' },
            ].map(({ icon: I, l }) => (
              <GlassCard key={l} className="!p-4">
                <I className="mb-2 h-6 w-6 text-cyan-600" />
                <p className="text-sm font-bold">{l}</p>
              </GlassCard>
            ))}
          </div>
          <p className="mt-4 text-sm text-[var(--text-muted)]">Dashboards for token spend, empty retrievals, hallucination flags, and user feedback loops.</p>
        </>
      )
    case 18:
      return (
        <>
          <Headline kicker="Horizon" title="Future roadmap" />
          <Bullets items={['AI agents with human-in-the-loop write-backs', 'Workflow automation & orchestration', 'Auto RCA drafts from similar incidents', 'Proactive anomaly insights', 'Multi-agent specialist routing']} />
          <div className="mt-6 flex justify-center">
            <Bot className="h-16 w-16 text-cyan-500/40" />
          </div>
        </>
      )
    case 19:
      return (
        <>
          <Headline kicker="Business" title="ROI & business impact" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['↓ MTTR', '20–35%'],
              ['Deflection', '15–30%'],
              ['Agent productivity', '+10–25%'],
              ['Knowledge centralization', 'Single index'],
            ].map(([a, b]) => (
              <GlassCard key={a} glow className="text-center !py-8">
                <p className="text-3xl font-black text-cyan-600 dark:text-cyan-400">{b}</p>
                <p className="mt-2 text-sm font-bold text-[var(--text)]">{a}</p>
              </GlassCard>
            ))}
          </div>
        </>
      )
    case 20:
      return (
        <>
          <Headline kicker="Blueprint" title="Final recommended architecture" />
          <GlassCard glow className="overflow-x-auto">
            <PipelineFlow dense />
          </GlassCard>
          <p className="mt-4 text-center text-sm text-[var(--text-muted)]">ServiceNow → Event queue → Workers → Semantic chunking → Embeddings → Vector DB → Hybrid retrieval → Reranker → GPT-4.x class model → API → Assistant UI</p>
        </>
      )
    case 21:
      return (
        <>
          <Headline
            kicker="Differentiation"
            title="Where packaged assistants often fall short — and what we optimize for"
            subtitle="Practical gaps teams hit with black-box ITSM AI vs. a purpose-built RAG platform you control."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <GlassCard>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-rose-600 dark:text-rose-400">
                <Target className="h-4 w-4" />
                Typical Now Assist–class limitations
              </h3>
              <Bullets
                items={[
                  'Opaque retrieval — hard to prove why a chunk ranked #1 for auditors',
                  'Limited tuning of chunking, hybrid fusion, and rerank per tenant or domain',
                  'Vendor roadmap lock-in for models, tools, and depth of custom connectors',
                  'Coarse cost & latency attribution (hard to cap spend per region or team)',
                  'One-size governance — finer ABAC / field-level rules often need workarounds',
                  'Shallow eval hooks — golden-set testing and CI gates rarely first-class',
                ]}
              />
            </GlassCard>
            <GlassCard glow>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-cyan-600 dark:text-cyan-400">
                <Telescope className="h-4 w-4" />
                What we integrate (beyond standard assistant)
              </h3>
              <Bullets
                items={[
                  'Full trace: query → ACL → hybrid scores → rerank → prompt → answer (exportable)',
                  'Semantic + hierarchical chunking tuned per KB vs incident vs change',
                  'Pluggable embeddings & LLMs — sovereign, on-prem, or A/B tested in your environments',
                  'Agentic actions with mandatory human-in-the-loop + immutable audit IDs',
                  'Cost & token budgets, caches, and model routing per tenant / workload',
                  'Evaluation in CI: hallucination rate, empty retrieval, nDCG on your own golden sets',
                  'Custom cross-system context (read replicas, data lake snippets) when policy allows',
                ]}
              />
            </GlassCard>
          </div>
          <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
            Positioning is capability-based; validate final claims against your ServiceNow SKU and contract.
          </p>
        </>
      )
    case 22:
      return (
        <>
          <Headline
            kicker="Experience"
            title="From one user question to a trustworthy answer"
            subtitle="Each step is observable, filterable, and designed to reduce hallucinations."
          />
          <GlassCard glow className="!p-4 md:!p-6">
            <UserQueryJourney />
          </GlassCard>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { icon: LineChart, t: 'Measurable', d: 'Per-step metrics feed dashboards.' },
              { icon: Shield, t: 'Governed', d: 'ACL before retrieval, every time.' },
              { icon: Sparkles, t: 'Actionable', d: 'Citations back to INC / KB / CHG.' },
            ].map(({ icon: I, t, d }) => (
              <div
                key={t}
                className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-white/50 p-4 dark:bg-slate-900/40"
              >
                <I className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                <div>
                  <p className="text-sm font-bold text-[var(--text)]">{t}</p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )
    case 23:
      return (
        <div className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h2 className="text-5xl font-light tracking-tight text-[var(--text)] md:text-7xl md:tracking-tight">Thank you</h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[var(--text-muted)] md:text-lg">
              We appreciate your time and look forward to partnering on enterprise knowledge intelligence.
            </p>
            <h3 className="mt-12 text-2xl font-black tracking-tight text-[var(--text)] md:text-4xl">Why this approach wins</h3>
            <Bullets
              items={[
                'Enterprise security & governance by design',
                'Horizontal scale + incremental indexing',
                'AI-ready for agents and automation',
                'Cost-efficient hybrid retrieval + rerank',
              ]}
            />
            <p className="tagline-enterprise mt-10 text-2xl font-black md:text-3xl">
              Building the future of enterprise knowledge intelligence
            </p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-14 border-t border-[var(--border)] pt-10"
            >
              <p className="text-sm font-medium text-[var(--text-muted)]">Approach suggested and designed by</p>
              <p className="mt-1 text-xl font-bold tracking-tight text-[var(--text)] md:text-2xl">Sarthak Gupta</p>
            </motion.div>
          </motion.div>
        </div>
      )
    default:
      return null
  }
}
