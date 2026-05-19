import { useState } from 'react'
import { ArrowLeft, ChevronRight, Calendar, Users, TrendingUp, Target } from 'lucide-react'

const RAG_CONFIG = {
  green: { label: 'On Track', bg: 'bg-[#dcf5e7] dark:bg-[#1a3d28]', text: 'text-[#1a6b3c] dark:text-[#4ade80]', dot: 'bg-[#22c55e]', bar: 'from-[#22c55e] to-[#16a34a]' },
  amber: { label: 'At Risk', bg: 'bg-[#fef3cd] dark:bg-[#3d2e10]', text: 'text-[#7c4a0a] dark:text-[#fbbf24]', dot: 'bg-[#f59e0b]', bar: 'from-[#f59e0b] to-[#d97706]' },
  red: { label: 'Off Track', bg: 'bg-[#fee2e2] dark:bg-[#3d1515]', text: 'text-[#991b1b] dark:text-[#f87171]', dot: 'bg-[#ef4444]', bar: 'from-[#ef4444] to-[#dc2626]' },
}

const formatCurrency = (value) =>
  value == null
    ? '-'
    : new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', notation: 'compact', maximumFractionDigits: 1 }).format(value)

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

function RagBadge({ status }) {
  const { label, bg, text, dot } = RAG_CONFIG[status]
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${bg} ${text}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
      {label}
    </span>
  )
}

function ProgressBar({ completed, total, status }) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  const { bar } = RAG_CONFIG[status] || RAG_CONFIG.green
  return (
    <div className="flex items-center gap-2 min-w-28">
      <div className="flex-1 bg-[#e8e1d8] dark:bg-[#314164] rounded-full h-2 overflow-hidden">
        <div className={`h-2 rounded-full transition-all duration-500 bg-gradient-to-r ${bar}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] whitespace-nowrap tabular-nums">{completed}/{total}</span>
    </div>
  )
}

function ProgrammeDetails({ programme, onBack, milestones = [] }) {
  const completionPct = programme.totalMilestones > 0
    ? Math.round((programme.completedMilestones / programme.totalMilestones) * 100)
    : 0
  const relatedMilestones = milestones
    .filter((milestone) => milestone.programmeId === programme.id)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))

  return (
    <section className="bg-[#fbf9f6] dark:bg-[#151c2e] rounded-xl border border-[#e8e1d8] dark:border-[#314164] p-4 md:p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:shadow-none">
      <div className="flex items-center justify-between gap-3 border-b border-[#ece5db] dark:border-[#314164] pb-3">
        <div>
          <h1 className="text-2xl font-semibold text-[#1f2942] dark:text-[#edf2ff]">{programme.name}</h1>
          <p className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] mt-1 uppercase tracking-wide">Programme details</p>
        </div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#ddd3c5] dark:border-[#314164] text-sm text-[#4f5d78] dark:text-[#9aa8cb] hover:bg-[#f1ebe2] dark:hover:bg-[#1f2942]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to list
        </button>
      </div>

      <div className="pt-4 space-y-6">
        <div>
          <p className="text-xs uppercase tracking-wide text-[#6f7d9a] dark:text-[#9aa8cb] mb-2">Overview</p>
          <p className="text-sm text-[#2b3857] dark:text-[#d4def5] leading-relaxed">{programme.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-[#e4dbcf] dark:border-[#314164] bg-[#f8f4ee] dark:bg-[#0f172a] p-4">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-[#004aac] dark:text-[#4995ff]" />
              <p className="text-xs font-semibold text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide">Leadership</p>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide">Sponsor</p>
                <p className="text-sm font-medium text-[#1f2942] dark:text-[#edf2ff] mt-1">{programme.sponsor || programme.owner}</p>
              </div>
              <div>
                <p className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide">Programme Owner</p>
                <p className="text-sm font-medium text-[#1f2942] dark:text-[#edf2ff] mt-1">{programme.owner}</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#e4dbcf] dark:border-[#314164] bg-[#f8f4ee] dark:bg-[#0f172a] p-4">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-[#004aac] dark:text-[#4995ff]" />
              <p className="text-xs font-semibold text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide">Timeline</p>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide">Start Date</p>
                <p className="text-sm font-medium text-[#1f2942] dark:text-[#edf2ff] mt-1">{formatDate(programme.startDate)}</p>
              </div>
              <div>
                <p className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide">Target End</p>
                <p className="text-sm font-medium text-[#1f2942] dark:text-[#edf2ff] mt-1">{formatDate(programme.endDate)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-[#e4dbcf] dark:border-[#314164] bg-[#f8f4ee] dark:bg-[#0f172a] p-4">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-[#004aac] dark:text-[#4995ff]" />
              <p className="text-xs font-semibold text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide">Progress</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1f2942] dark:text-[#edf2ff]">{completionPct}%</p>
              <p className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] mt-1">{programme.completedMilestones}/{programme.totalMilestones} milestones</p>
            </div>
            <div className="mt-3">
              <ProgressBar completed={programme.completedMilestones} total={programme.totalMilestones} status={programme.status} />
            </div>
          </div>

          <div className="rounded-lg border border-[#e4dbcf] dark:border-[#314164] bg-[#f8f4ee] dark:bg-[#0f172a] p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-[#004aac] dark:text-[#4995ff]" />
              <p className="text-xs font-semibold text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide">Savings</p>
            </div>
            <p className="text-2xl font-bold text-[#1f2942] dark:text-[#edf2ff]">{formatCurrency(programme.estimatedSavings)}</p>
            <p className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] mt-1">Estimated benefit</p>
          </div>

          <div className="rounded-lg border border-[#e4dbcf] dark:border-[#314164] bg-[#f8f4ee] dark:bg-[#0f172a] p-4">
            <p className="text-xs font-semibold text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide mb-3">Status</p>
            <div>
              <RagBadge status={programme.status} />
            </div>
            <p className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] mt-3">Current health indicator</p>
          </div>
        </div>

        <div className="rounded-lg border border-[#e4dbcf] dark:border-[#314164] bg-[#f8f4ee] dark:bg-[#0f172a] p-4">
          <p className="text-xs font-semibold text-[#6f7d9a] dark:text-[#9aa8cb] uppercase tracking-wide mb-3">Milestones</p>
          {relatedMilestones.length === 0 ? (
            <p className="text-sm text-[#6f7d9a] dark:text-[#9aa8cb]">No milestones linked to this programme yet.</p>
          ) : (
            <ul className="space-y-2">
              {relatedMilestones.map((milestone) => (
                <li key={milestone.id} className="rounded-md border border-[#e8e1d8] dark:border-[#314164] bg-white dark:bg-[#151c2e] px-3 py-2">
                  <p className="text-sm font-medium text-[#1f2942] dark:text-[#edf2ff]">{milestone.title}</p>
                  <p className="text-xs text-[#6f7d9a] dark:text-[#9aa8cb] mt-1">
                    Due {formatDate(milestone.dueDate)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

function ProgrammeList({ programmes, onSelect }) {
  if (programmes.length === 0) {
    return (
      <div className="bg-[#fbf9f6] dark:bg-[#151c2e] rounded-xl border border-[#e8e1d8] dark:border-[#314164] p-6 text-sm text-[#6c7892] dark:text-[#9aa8cb]">
        No programmes available.
      </div>
    )
  }

  return (
    <div className="bg-[#fbf9f6] dark:bg-[#151c2e] rounded-xl border border-[#e8e1d8] dark:border-[#314164] overflow-hidden shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:shadow-none">
      <div className="px-4 py-2.5 border-b border-[#ece5db] dark:border-[#314164]">
        <h2 className="text-xs font-semibold text-[#697590] dark:text-[#9aa8cb] uppercase tracking-wider">Programmes</h2>
        <p className="text-xs text-[#6c7892] dark:text-[#9aa8cb] mt-1">Click a programme to open RAG, savings and delivery details.</p>
      </div>

      <ul className="divide-y divide-[#ece5db] dark:divide-[#314164]">
        {programmes.map((programme) => (
          <li key={programme.id}>
            <button
              onClick={() => onSelect(programme)}
              className="w-full px-4 py-4 text-left hover:bg-[#f5f0e8] dark:hover:bg-[#1f2942] transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-[#1f2942] dark:text-[#edf2ff] text-sm">{programme.name}</p>
                  <p className="mt-1 text-sm text-[#637089] dark:text-[#9aa8cb] leading-relaxed">
                    {programme.description || 'No description available.'}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#6f7d9a] dark:text-[#9aa8cb] flex-shrink-0 mt-1" />
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ProgrammeTable({ programmes = [], milestones = [] }) {
  const [selectedProgramme, setSelectedProgramme] = useState(null)

  if (selectedProgramme) {
    return <ProgrammeDetails programme={selectedProgramme} milestones={milestones} onBack={() => setSelectedProgramme(null)} />
  }

  return <ProgrammeList programmes={programmes} onSelect={setSelectedProgramme} />
}
