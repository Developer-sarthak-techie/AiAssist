import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { GlassCard } from '../GlassCard'

/** Illustrative midpoints aligned to enterprise RAG costing studies; tune with your vendor quotes. */
const monthlyCompare = [
  { name: 'Qdrant (managed)', usd: 380 },
  { name: 'Pinecone', usd: 520 },
  { name: 'pgvector (RDS)', usd: 180 },
  { name: 'LLM queries', usd: 850 },
  { name: 'Workers / API', usd: 190 },
]

const embeddingCompare = [
  { name: 'OpenAI (initial 3M vec)', usd: 280 },
  { name: 'Open-source GPU', usd: 120 },
]

const scaling = [
  { records: '250k', monthly: 320 },
  { records: '1M', monthly: 1200 },
  { records: '3M', monthly: 2400 },
]

export function CostCharts() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <GlassCard>
        <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
          Monthly infra (illustrative)
        </h4>
        <p className="mb-3 text-xs text-[var(--text-muted)]">Assumes ~1M records, hybrid retrieval, moderate traffic.</p>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyCompare} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} interval={0} angle={-12} textAnchor="end" height={56} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickFormatter={(v) => `$${v}`} />
              <Tooltip
                formatter={(v) => [`$${Number(v ?? 0)}`, 'Est. / month']}
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  background: 'var(--bg-elevated)',
                }}
              />
              <Bar dataKey="usd" fill="url(#barGrad)" radius={[6, 6, 0, 0]} name="USD" />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard>
        <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
          One-time embedding load
        </h4>
        <p className="mb-3 text-xs text-[var(--text-muted)]">~3M vectors from 1M records × 3 chunks (typical).</p>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={embeddingCompare} layout="vertical" margin={{ left: 8, right: 16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickFormatter={(v) => `$${v}`} />
              <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
              <Tooltip formatter={(v) => [`$${Number(v ?? 0)}`, 'One-time est.']} />
              <Bar dataKey="usd" fill="#22d3ee" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <h4 className="mb-1 mt-4 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
          Scale projection (total platform)
        </h4>
        <div className="h-36 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scaling}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="records" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickFormatter={(v) => `$${v}`} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [`$${Number(v ?? 0)}/mo`, 'Indicative']} />
              <Bar dataKey="monthly" name="Monthly (indicative)" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  )
}
