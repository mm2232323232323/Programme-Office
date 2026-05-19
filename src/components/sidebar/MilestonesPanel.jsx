import { useState } from 'react'
import { AlertCircle, Clock, CheckCircle2, Upload, Loader, AlertTriangle } from 'lucide-react'

const PRIORITY_STYLE = {
  high: {
    border: 'border-l-[#d14600]',
    chip: 'bg-[#fee7db] text-[#a84000] dark:bg-[#3d1f10] dark:text-[#ffae41]',
    label: 'High',
  },
  medium: {
    border: 'border-l-[#ffae41]',
    chip: 'bg-[#fef3cd] text-[#7c4a0a] dark:bg-[#3d2e10] dark:text-[#fbbf24]',
    label: 'Medium',
  },
  low: {
    border: 'border-l-[#4995ff]',
    chip: 'bg-[#e7f0ff] text-[#2155a0] dark:bg-[#1a2945] dark:text-[#9fc3ff]',
    label: 'Low',
  },
}

const STATUS_STYLE = {
  overdue: {
    icon: <AlertCircle className="w-4 h-4 text-[#d14600] dark:text-[#ffae41] flex-shrink-0" />,
    chip: 'bg-[#fee7db] text-[#a84000] dark:bg-[#3d1f10] dark:text-[#ffae41]',
    label: 'Overdue',
  },
  upcoming: {
    icon: <Clock className="w-4 h-4 text-[#004aac] dark:text-[#9fc3ff] flex-shrink-0" />,
    chip: 'bg-[#e7f0ff] text-[#2155a0] dark:bg-[#1a2945] dark:text-[#9fc3ff]',
    label: 'Upcoming',
  },
  completed: {
    icon: <CheckCircle2 className="w-4 h-4 text-[#1f8f55] dark:text-[#4ade80] flex-shrink-0" />,
    chip: 'bg-[#dcf5e7] text-[#1a6b3c] dark:bg-[#1a3d28] dark:text-[#4ade80]',
    label: 'Completed',
  },
}

function normalizeProgrammeName(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export default function MilestonesPanel({ milestones = [], programmes = [], onMilestonesAdded }) {
  const [lastUploadCount, setLastUploadCount] = useState(0)
  const [unresolvedMilestones, setUnresolvedMilestones] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [uploadedFileName, setUploadedFileName] = useState(null)

  function updateUnresolvedProgramme(milestoneId, selectedProgrammeId) {
    setUnresolvedMilestones((prev) =>
      prev.map((item) => (item.id === milestoneId ? { ...item, selectedProgrammeId } : item))
    )
  }

  function linkUnresolvedMilestone(milestoneId) {
    const unresolved = unresolvedMilestones.find((item) => item.id === milestoneId)
    if (!unresolved || !unresolved.selectedProgrammeId) return

    const selectedProgramme = programmes.find(
      (programme) => String(programme.id) === String(unresolved.selectedProgrammeId)
    )
    if (!selectedProgramme) return

    const linkedMilestone = {
      ...unresolved,
      programmeId: selectedProgramme.id,
      programmeName: selectedProgramme.name,
    }

    if (typeof onMilestonesAdded === 'function') {
      onMilestonesAdded([linkedMilestone])
    }

    setUnresolvedMilestones((prev) => prev.filter((item) => item.id !== milestoneId))
  }

  async function handleFileUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    setError(null)
    setUploadedFileName(file.name)

    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (e) => {
          const content = e.target?.result
          resolve(typeof content === 'string' ? content.split(',')[1] || content : '')
        }
        reader.onerror = () => reject(new Error('Unable to read file'))
        reader.readAsDataURL(file)
      })

      const response = await fetch('/api/extract-milestones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileContent: base64,
          fileName: file.name,
          fileType: file.type,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to extract milestones from document')
      }

      const data = await response.json()
      const extracted = (data.milestones || []).map((m) => ({
        id: `extracted-${Date.now()}-${Math.random()}`,
        title: m.title,
        programmeName: m.programmeName || m.programme || 'Unknown Programme',
        dueDate: m.dueDate || new Date().toISOString(),
        status: m.status || 'upcoming',
        priority: m.priority || 'medium',
        source: `Uploaded: ${file.name}`,
      }))

      const resolvedMilestones = []
      const unresolved = []

      extracted.forEach((milestone) => {
        const incomingName = normalizeProgrammeName(milestone.programmeName)
        const matchedProgramme = programmes.find(
          (programme) => normalizeProgrammeName(programme.name) === incomingName
        )

        if (matchedProgramme) {
          resolvedMilestones.push({
            ...milestone,
            programmeId: matchedProgramme.id,
            programmeName: matchedProgramme.name,
          })
          return
        }

        unresolved.push({ ...milestone, selectedProgrammeId: '' })
      })

      if (typeof onMilestonesAdded === 'function') {
        onMilestonesAdded(resolvedMilestones)
      }
      setUnresolvedMilestones((prev) => [...prev, ...unresolved])
      setLastUploadCount(resolvedMilestones.length)
      setUploadedFileName(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error processing file')
      setUploadedFileName(null)
    } finally {
      setIsLoading(false)
    }
  }

  const sorted = [...milestones].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
  const overdue = sorted.filter((m) => m.status === 'overdue').length
  const upcoming = sorted.filter((m) => m.status === 'upcoming').length
  const completed = sorted.filter((m) => m.status === 'completed').length

  return (
    <section className="p-4 rounded-2xl border border-[#e8e1d8] dark:border-[#314164] bg-[#fbf9f6] dark:bg-[#151c2e] space-y-4">
      <div className="space-y-1">
        <p className="dxc-heading text-xs font-semibold text-[#6b7790] dark:text-[#9aa8cb] uppercase tracking-wider">Milestones</p>
        <h3 className="dxc-heading text-xl text-[#1d2742] dark:text-[#edf2ff]">Delivery Timeline</h3>
        <p className="text-sm text-[#6b7790] dark:text-[#9aa8cb]">Track key dates, delivery pressure points, and completion progress.</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-[#e8e1d8] dark:border-[#314164] px-3 py-2 bg-white dark:bg-[#0e1020]">
          <p className="text-[11px] uppercase tracking-wide text-[#7b879f] dark:text-[#9aa8cb]">Overdue</p>
          <p className="dxc-heading text-lg text-[#a84000] dark:text-[#ffae41]">{overdue}</p>
        </div>
        <div className="rounded-lg border border-[#e8e1d8] dark:border-[#314164] px-3 py-2 bg-white dark:bg-[#0e1020]">
          <p className="text-[11px] uppercase tracking-wide text-[#7b879f] dark:text-[#9aa8cb]">Upcoming</p>
          <p className="dxc-heading text-lg text-[#2155a0] dark:text-[#9fc3ff]">{upcoming}</p>
        </div>
        <div className="rounded-lg border border-[#e8e1d8] dark:border-[#314164] px-3 py-2 bg-white dark:bg-[#0e1020]">
          <p className="text-[11px] uppercase tracking-wide text-[#7b879f] dark:text-[#9aa8cb]">Completed</p>
          <p className="dxc-heading text-lg text-[#1a6b3c] dark:text-[#4ade80]">{completed}</p>
        </div>
      </div>

      <div className="rounded-lg border border-[#ddd5cc] dark:border-[#314164] bg-[#f8f3eb] dark:bg-[#0f172a] p-3.5">
        <div className="flex items-center gap-2 mb-2">
          <Upload className="w-4 h-4 text-[#004aac] dark:text-[#4995ff]" />
          <p className="text-xs font-semibold text-[#6b7790] dark:text-[#9aa8cb] uppercase tracking-wide">Upload Milestone Document</p>
        </div>
        <p className="text-xs text-[#6b7790] dark:text-[#9aa8cb] mb-2.5">Upload a document (PDF, Excel, Word) to extract and add milestones via AI</p>
        <div className="relative">
          <input
            type="file"
            accept=".pdf,.xlsx,.xls,.docx,.doc,.csv,.txt"
            onChange={handleFileUpload}
            disabled={isLoading}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />
          <button
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#d4ccc0] dark:border-[#4a5f7f] bg-white dark:bg-[#151c2e] text-sm font-medium text-[#1f2942] dark:text-[#edf2ff] hover:bg-[#f5f0e8] dark:hover:bg-[#1f2942] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                {uploadedFileName && <span className="text-xs text-[#6b7790] dark:text-[#9aa8cb]">{uploadedFileName}</span>}
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span>Click to upload or drag & drop</span>
              </>
            )}
          </button>
        </div>
        {error && (
          <div className="mt-2 flex items-start gap-2 rounded-lg bg-[#fee7db] dark:bg-[#3d1f10] p-2.5">
            <AlertTriangle className="w-4 h-4 text-[#a84000] dark:text-[#ffae41] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-[#a84000] dark:text-[#ffae41]">{error}</p>
          </div>
        )}
        {lastUploadCount > 0 && (
          <p className="text-xs text-[#4ade80] dark:text-[#4ade80] mt-2">✓ {lastUploadCount} milestone(s) extracted and linked to programmes</p>
        )}
        {unresolvedMilestones.length > 0 && (
          <p className="text-xs text-[#a84000] dark:text-[#ffae41] mt-1">
            {unresolvedMilestones.length} milestone(s) need manual programme selection.
          </p>
        )}
      </div>

      {unresolvedMilestones.length > 0 && (
        <div className="rounded-lg border border-[#f0d6c6] dark:border-[#5a3520] bg-[#fff8f3] dark:bg-[#2a1a12] p-3.5 space-y-2.5">
          <p className="text-xs font-semibold text-[#a84000] dark:text-[#ffae41] uppercase tracking-wide">
            Link Unmatched Milestones
          </p>
          <ul className="space-y-2">
            {unresolvedMilestones.map((milestone) => (
              <li key={milestone.id} className="rounded-md border border-[#efdccf] dark:border-[#4f3528] bg-white dark:bg-[#151c2e] p-2.5">
                <p className="text-sm font-medium text-[#24304c] dark:text-[#edf2ff]">{milestone.title}</p>
                <p className="text-xs text-[#6b7790] dark:text-[#9aa8cb] mt-0.5">
                  Extracted programme: {milestone.programmeName}
                </p>
                <div className="mt-2 flex flex-col sm:flex-row gap-2">
                  <select
                    value={milestone.selectedProgrammeId}
                    onChange={(event) => updateUnresolvedProgramme(milestone.id, event.target.value)}
                    className="flex-1 rounded-lg border border-[#d4ccc0] dark:border-[#4a5f7f] bg-white dark:bg-[#151c2e] text-sm text-[#1f2942] dark:text-[#edf2ff] px-2.5 py-2 outline-none"
                  >
                    <option value="">Select programme</option>
                    {programmes.map((programme) => (
                      <option key={programme.id} value={String(programme.id)}>
                        {programme.name}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => linkUnresolvedMilestone(milestone.id)}
                    disabled={!milestone.selectedProgrammeId}
                    className="rounded-lg bg-[#004aac] hover:bg-[#003b88] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold px-3 py-2"
                  >
                    Link
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {sorted.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#d9cfc2] dark:border-[#314164] px-4 py-6 text-center text-sm text-[#6b7790] dark:text-[#9aa8cb]">
          No milestones are available.
        </div>
      ) : (
        <ul className="space-y-2">
          {sorted.map((m) => {
            const priority = PRIORITY_STYLE[m.priority] || PRIORITY_STYLE.low
            const status = STATUS_STYLE[m.status] || STATUS_STYLE.upcoming

            return (
              <li
                key={m.id}
                className={`bg-white dark:bg-[#0e1020] border border-[#e8e1d8] dark:border-[#314164] border-l-4 ${priority.border} rounded-lg px-3 py-3`}
              >
                <div className="flex items-start gap-2">
                  {status.icon}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <p className="dxc-heading text-sm font-medium text-[#24304c] dark:text-[#edf2ff] leading-snug">{m.title}</p>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${status.chip}`}>{status.label}</span>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${priority.chip}`}>{priority.label}</span>
                    </div>
                    <p className="text-sm text-[#66728d] dark:text-[#9aa8cb] truncate">{m.programmeName}</p>
                    <p className="text-xs text-[#7b879f] dark:text-[#9aa8cb] mt-1">
                      Due: {new Date(m.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                    {m.source && <p className="text-xs text-[#9fc3ff] dark:text-[#7ca3ff] mt-1 italic">{m.source}</p>}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
