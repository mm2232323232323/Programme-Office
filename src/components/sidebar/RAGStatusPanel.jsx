import { useState } from 'react'
import GoToGreenPanel from './GoToGreenPanel'

const RAG_CONFIG = {
  green: { label: 'On Track', ring: 'ring-green-400', bg: 'bg-green-50', text: 'text-green-800', dot: 'bg-green-500', bar: 'bg-green-500' },
  amber: { label: 'At Risk', ring: 'ring-amber-400', bg: 'bg-amber-50', text: 'text-amber-800', dot: 'bg-amber-500', bar: 'bg-amber-400' },
  red: { label: 'Off Track', ring: 'ring-red-400', bg: 'bg-red-50', text: 'text-red-800', dot: 'bg-red-500', bar: 'bg-red-500' },
}

function RagDonut({ counts }) {
  const total = counts.green + counts.amber + counts.red
  if (total === 0) {
    return (
      <div className="flex items-center gap-3 my-2">
        <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 bg-gray-200">
          <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-gray-700">0</span>
          </div>
        </div>
        <p className="text-sm text-gray-500">No programmes available.</p>
      </div>
    )
  }

  const pctGreen = (counts.green / total) * 100
  const pctAmber = (counts.amber / total) * 100
  const pctRed = (counts.red / total) * 100

  // Build conic-gradient
  const greenEnd = pctGreen
  const amberEnd = greenEnd + pctAmber
  const gradient = `conic-gradient(#22c55e 0% ${greenEnd}%, #f59e0b ${greenEnd}% ${amberEnd}%, #ef4444 ${amberEnd}% 100%)`

  return (
    <div className="flex items-center gap-3 my-2">
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: gradient }}
      >
        <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
          <span className="text-xs font-bold text-gray-700">{total}</span>
        </div>
      </div>
      <div className="space-y-1">
        {Object.entries(counts).map(([status, count]) => {
          const { label, dot } = RAG_CONFIG[status]
          return (
            <div key={status} className="flex items-center gap-1.5 text-sm">
              <span className={`w-2 h-2 rounded-full ${dot} flex-shrink-0`} />
              <span className="text-gray-500">{label}</span>
              <span className="font-semibold text-gray-700 ml-auto">{count}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function RAGStatusPanel({ programmes = [], milestones = [] }) {
  const [activeSubTab, setActiveSubTab] = useState('summary')

  const ragCounts = {
    green: programmes.filter((p) => p.status === 'green').length,
    amber: programmes.filter((p) => p.status === 'amber').length,
    red: programmes.filter((p) => p.status === 'red').length,
  }

  return (
    <div className="p-3">
      <div className="mb-3 inline-flex rounded-md border border-[#d9dfe9] bg-[#f7f9fc] p-1">
        <button
          onClick={() => setActiveSubTab('summary')}
          className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
            activeSubTab === 'summary'
              ? 'bg-white text-[#1f2942] shadow-sm font-semibold'
              : 'text-[#66728d] hover:text-[#1f2942]'
          }`}
        >
          Summary
        </button>
        <button
          onClick={() => setActiveSubTab('go-to-green')}
          className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
            activeSubTab === 'go-to-green'
              ? 'bg-white text-[#1f2942] shadow-sm font-semibold'
              : 'text-[#66728d] hover:text-[#1f2942]'
          }`}
        >
          Go to Green
        </button>
      </div>

      {activeSubTab === 'go-to-green' ? (
        <GoToGreenPanel programmes={programmes} milestones={milestones} />
      ) : (
        <>
      <p className="dxc-heading text-xs font-semibold text-[#66728d] uppercase tracking-wider mb-1">RAG Summary</p>
      <RagDonut counts={ragCounts} />

      <p className="dxc-heading text-xs font-semibold text-[#66728d] uppercase tracking-wider mb-2 mt-3">By Programme</p>
      <ul className="space-y-1.5">
        {programmes.map((p) => {
          const { label, bg, text, dot, bar } = RAG_CONFIG[p.status]
          const pct = Math.round((p.completedMilestones / p.totalMilestones) * 100)
          return (
            <li key={p.id} className={`rounded-md px-2.5 py-2 ${bg} border border-[#e8e1d8]`}>
              <div className="flex items-center justify-between mb-1">
                <p className="dxc-heading text-sm font-semibold text-gray-800 truncate pr-2">{p.name}</p>
                <span className={`flex items-center gap-1 text-sm font-medium flex-shrink-0 ${text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
                  {label}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-white/80 rounded-full h-1">
                  <div className={`h-1 rounded-full ${bar}`} style={{ width: `${pct}%` }} />
                </div>
                <span className="text-sm text-[#7b879f]">{pct}%</span>
              </div>
            </li>
          )
        })}
      </ul>
        </>
      )}
    </div>
  )
}
