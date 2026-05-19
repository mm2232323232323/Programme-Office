const PRIORITY_STYLES = {
  critical: 'bg-red-100 text-red-700 border-red-200',
  high: 'bg-amber-100 text-amber-700 border-amber-200',
  medium: 'bg-blue-100 text-blue-700 border-blue-200',
}

function daysUntil(dateValue) {
  const now = new Date()
  const target = new Date(dateValue)
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.ceil((target - now) / msPerDay)
}

function buildActions(programme, relatedMilestones) {
  const completionPct = Math.round((programme.completedMilestones / programme.totalMilestones) * 100)
  const overdue = relatedMilestones.filter((m) => m.status === 'overdue')
  const nextMilestone = [...relatedMilestones]
    .filter((m) => m.status !== 'completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0]

  const actions = []

  if (overdue.length > 0) {
    actions.push({
      title: `Recover ${overdue.length} overdue milestone${overdue.length > 1 ? 's' : ''}`,
      detail: 'Run a focused recovery sprint and re-baseline dates with PMO approval.',
      owner: programme.owner,
      dueLabel: 'Within 7 days',
      priority: 'critical',
    })
  }

  if (completionPct < 40) {
    actions.push({
      title: 'Accelerate delivery throughput',
      detail: 'Split large work into weekly deliverables and add dedicated delivery capacity.',
      owner: 'Delivery Lead',
      dueLabel: 'Within 14 days',
      priority: 'high',
    })
  }

  if (nextMilestone) {
    const days = daysUntil(nextMilestone.dueDate)
    actions.push({
      title: `De-risk next milestone: ${nextMilestone.title}`,
      detail: `Complete readiness checks and unblock dependencies before ${new Date(nextMilestone.dueDate).toLocaleDateString('en-GB')}.`,
      owner: programme.owner,
      dueLabel: days < 0 ? 'Overdue now' : `${days} day${days === 1 ? '' : 's'} remaining`,
      priority: days <= 7 ? 'critical' : 'medium',
    })
  }

  if (actions.length === 0) {
    actions.push({
      title: 'Maintain green readiness controls',
      detail: 'Continue weekly RAID reviews and validate milestone confidence scores.',
      owner: programme.owner,
      dueLabel: 'This week',
      priority: 'medium',
    })
  }

  return actions.slice(0, 3)
}

export default function GoToGreenPanel({ programmes = [], milestones = [] }) {
  const focusProgrammes = programmes.filter((p) => p.status === 'red' || p.status === 'amber')

  return (
    <div className="p-3 space-y-3">
      <header>
        <p className="dxc-heading text-xs font-semibold text-[#66728d] uppercase tracking-wider">Go to Green Plan</p>
        <p className="text-sm text-[#6e7b93] mt-1">Action plans for all off-track and at-risk programmes.</p>
      </header>

      {focusProgrammes.length === 0 ? (
        <div className="rounded-md border border-[#d7e9dd] bg-[#f2fbf5] p-3 text-sm text-[#2f6f48]">
          All programmes are currently green. No recovery plan needed.
        </div>
      ) : (
        <ul className="space-y-2.5">
          {focusProgrammes.map((programme) => {
            const relatedMilestones = milestones.filter((m) => m.programmeId === programme.id)
            const actions = buildActions(programme, relatedMilestones)

            return (
              <li key={programme.id} className="rounded-lg border border-[#e5ddd0] bg-[#fbf9f6] p-3">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <p className="dxc-heading text-sm font-semibold text-[#1e2a45]">{programme.name}</p>
                  <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded-full ${programme.status === 'red' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                    {programme.status}
                  </span>
                </div>

                <ul className="space-y-1.5">
                  {actions.map((action) => (
                    <li key={`${programme.id}-${action.title}`} className="rounded-md border border-[#ebe3d7] bg-white p-2">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-[#22314f]">{action.title}</p>
                        <span className={`text-[10px] font-semibold uppercase border rounded-full px-2 py-0.5 ${PRIORITY_STYLES[action.priority]}`}>
                          {action.priority}
                        </span>
                      </div>
                      <p className="text-xs text-[#5e6b86] mt-1">{action.detail}</p>
                      <div className="mt-1.5 flex items-center justify-between text-xs text-[#76839b]">
                        <span>Owner: {action.owner}</span>
                        <span>{action.dueLabel}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}