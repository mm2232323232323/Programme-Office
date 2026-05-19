import { useState } from 'react'
import { Activity, AlertTriangle, CheckCircle2, Clock, ChevronDown, ChevronRight } from 'lucide-react'

const STATUS_LABEL = { green: 'On Track', amber: 'At Risk', red: 'Off Track' }

function KpiCard({ icon: Icon, label, value, tone }) {
  return (
    <div className="bg-white dark:bg-[#151c2e] rounded-lg border border-[#e8e1d8] dark:border-[#314164] px-4 py-3 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-md ${tone}`}>
            <Icon className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-xs text-[#6c7791] dark:text-[#9aa8cb] uppercase tracking-wide">{label}</span>
        </div>
        <span className="dxc-heading text-2xl text-[#1d2742] dark:text-[#edf2ff]">{value}</span>
      </div>
    </div>
  )
}

function CompactInsights({ programmes }) {
  const total = programmes.length
  const green = programmes.filter(p => p.status === 'green').length
  const amber = programmes.filter(p => p.status === 'amber').length
  const red = programmes.filter(p => p.status === 'red').length
  const atRiskList = programmes
    .filter(p => p.status === 'amber' || p.status === 'red')
    .sort((a, b) => (a.completedMilestones / a.totalMilestones) - (b.completedMilestones / b.totalMilestones))
    .slice(0, 3)
  const pct = total ? Math.round((green / total) * 100) : 0

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-3">
      <div className="bg-white dark:bg-[#151c2e] rounded-lg border border-[#e8e1d8] dark:border-[#314164] p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-[#1d2742] dark:text-[#edf2ff]">Portfolio Health</h3>
          <span className="text-xs text-[#6c7791] dark:text-[#9aa8cb]">{pct}% on track</span>
        </div>
        <div className="flex rounded-full overflow-hidden h-2.5 mb-3 gap-0.5">
          {green > 0 && <div className="bg-[#22c55e]" style={{ width: `${Math.round((green / total) * 100)}%` }} />}
          {amber > 0 && <div className="bg-[#f59e0b]" style={{ width: `${Math.round((amber / total) * 100)}%` }} />}
          {red > 0 && <div className="bg-[#ef4444]" style={{ width: `${Math.round((red / total) * 100)}%` }} />}
        </div>
        <p className="text-xs text-[#6c7791] dark:text-[#9aa8cb]">{green} on track, {amber} at risk, {red} off track</p>
      </div>

      <div className="bg-white dark:bg-[#151c2e] rounded-lg border border-[#e8e1d8] dark:border-[#314164] p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-[#1d2742] dark:text-[#edf2ff] mb-2">Top Risks</h3>
        <ul className="space-y-1.5">
          {atRiskList.map((p) => (
            <li key={p.id} className="text-xs text-[#6c7791] dark:text-[#9aa8cb] flex items-center justify-between gap-2">
              <span className="truncate">{p.name}</span>
              <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-[#fef3cd] text-[#7c4a0a] dark:bg-[#3d2e10] dark:text-[#fbbf24]">
                {STATUS_LABEL[p.status]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function StatsRow({ programmes = [] }) {
  const [showDetails, setShowDetails] = useState(false)
  const total = programmes.length
  const onTrack = programmes.filter(p => p.status === 'green').length
  const atRisk = programmes.filter(p => p.status === 'amber').length
  const offTrack = programmes.filter(p => p.status === 'red').length
  const overdueMilestones = programmes.filter(p =>
    p.status !== 'green' && p.completedMilestones < p.totalMilestones * 0.3
  ).length

  return (
    <section className="space-y-3">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <KpiCard icon={Activity} label="Active" value={total} tone="bg-[#004aac]" />
        <KpiCard icon={CheckCircle2} label="On Track" value={onTrack} tone="bg-[#22c55e]" />
        <KpiCard icon={AlertTriangle} label="At Risk / Off" value={atRisk + offTrack} tone="bg-[#f59e0b]" />
        <KpiCard icon={Clock} label="Low Progress" value={overdueMilestones} tone="bg-[#d14600]" />
      </div>

      <button
        onClick={() => setShowDetails((prev) => !prev)}
        className="inline-flex items-center gap-1.5 text-sm text-[#5f6c87] dark:text-[#9aa8cb] hover:text-[#1d2742] dark:hover:text-[#edf2ff]"
      >
        {showDetails ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        {showDetails ? 'Hide detailed insights' : 'Show detailed insights'}
      </button>

      {showDetails && <CompactInsights programmes={programmes} />}
    </section>
  )
}


