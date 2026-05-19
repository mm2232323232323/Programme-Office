import { useState } from 'react'
import { Sparkles, UserPlus } from 'lucide-react'
import BorderGlow from './BorderGlow'

const ROLE_PROGRAMME_OFFICE_MANAGER = 'Programme Office Manager'
const ROLE_PROJECT_MANAGER = 'Project Manager'
const ROLE_PMO_SUPPORT = 'PMO Support'

const ROLE_OPTIONS = [
  ROLE_PROGRAMME_OFFICE_MANAGER,
  ROLE_PROJECT_MANAGER,
  ROLE_PMO_SUPPORT,
]

const INITIAL_PROFILES = {
  [ROLE_PROGRAMME_OFFICE_MANAGER]: [],
  [ROLE_PROJECT_MANAGER]: [],
  [ROLE_PMO_SUPPORT]: [],
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
}

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

function RoleNode({ role, people = [], highlighted = false }) {
  return (
    <article className={`rounded-xl border p-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${highlighted ? 'border-[#8fb0e5] dark:border-[#4c71aa] bg-gradient-to-br from-[#ffffff] to-[#ebf2ff] dark:from-[#1a2640] dark:to-[#1a2a48]' : 'border-[#dde4f0] dark:border-[#314164] bg-gradient-to-r from-[#ffffff] via-[#f7f9fd] to-[#edf2fb] dark:from-[#161f33] dark:via-[#1a2640] dark:to-[#1f2a45]'}`}>
      <p className="text-sm font-semibold text-[#1d2742] dark:text-[#edf2ff]">{role}</p>
      <div className="mt-3 space-y-2">
        {people.length === 0 && (
          <p className="text-xs text-[#7d89a8] dark:text-[#9aa8cb]">No profile yet</p>
        )}
        {people.map((profile) => (
          <div key={profile.id} className="flex items-center gap-2 rounded-lg border border-[#dde4f0] dark:border-[#3a4e77] bg-white/80 dark:bg-[#17243b]/80 px-2 py-1.5">
            <span className="w-6 h-6 rounded-full bg-[#dce9ff] dark:bg-[#28406a] text-[#24457f] dark:text-[#bad2ff] text-[11px] font-semibold flex items-center justify-center">
              {getInitials(profile.name)}
            </span>
            <span className="text-xs font-medium text-[#2c3f6f] dark:text-[#d7e5ff] truncate">{profile.name}</span>
          </div>
        ))}
      </div>
    </article>
  )
}

export default function ProgrammeOfficeSummary({ programmes = [], milestones = [], calendarEvents = [] }) {
  const [profilesByRole, setProfilesByRole] = useState(INITIAL_PROFILES)
  const [profileName, setProfileName] = useState('')
  const [selectedRole, setSelectedRole] = useState(ROLE_PROJECT_MANAGER)

  function handleAddProfile(event) {
    event.preventDefault()
    const trimmedName = profileName.trim()

    if (!trimmedName) {
      return
    }

    const nextProfile = {
      id: `${selectedRole}-${Date.now()}`,
      name: trimmedName,
    }

    setProfilesByRole((prev) => ({
      ...prev,
      [selectedRole]: [...(prev[selectedRole] || []), nextProfile],
    }))

    setProfileName('')
  }

  const total = programmes.length
  const atRisk = programmes.filter((p) => p.status === 'amber').length
  const offTrack = programmes.filter((p) => p.status === 'red').length
  const overdueMilestones = milestones.filter((m) => m.status === 'overdue').length

  const focusProgrammes = [...programmes]
    .filter((p) => p.status !== 'green')
    .sort((a, b) => (a.completedMilestones / a.totalMilestones) - (b.completedMilestones / b.totalMilestones))
    .slice(0, 3)

  const upcomingMilestones = [...milestones]
    .filter((m) => m.status === 'upcoming' || m.status === 'overdue')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 3)

  const nextEvents = [...calendarEvents]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3)

  const topPriority = focusProgrammes[0]

  return (
    <section className="space-y-5">
      <div className="relative overflow-hidden rounded-2xl border border-[#dcd3c6] dark:border-[#314164] bg-white dark:bg-[#151c2e] p-6 shadow-sm">
        <div className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#d8e7ff] dark:bg-[#1f3a66] opacity-60 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 left-24 w-36 h-36 rounded-full bg-[#ffe0b0] dark:bg-[#334062] opacity-40 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="flex-1">
            <p className="text-xs uppercase tracking-wider text-[#6e7892] dark:text-[#9aa8cb]">Programme Office Summary</p>
            <h2 className="dxc-heading text-2xl text-[#1d2742] dark:text-[#edf2ff] mt-2">
              What We Do
            </h2>
            <div className="mt-3 pl-4 border-l-4 border-[#004aac] dark:border-[#4995ff]">
              <p className="text-[15px] text-[#4f5b77] dark:text-[#b6c3e2] leading-relaxed max-w-4xl">
                The CAO Enterprise PMO aims to drive transformational initiatives that align with organizational goals through
                consistent oversight, effective stakeholder engagement, optimized resource allocation, and continuous
                performance monitoring while ensuring transparent, accountable execution with measurable business impact.
              </p>
            </div>
            <p className="text-sm text-[#65708a] dark:text-[#9aa8cb] mt-4">
              {total} active programmes, {atRisk} at risk and {offTrack} off track. Focus this week on risk containment and overdue milestone recovery.
            </p>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div className="rounded-lg border border-[#e4dbcf] dark:border-[#314164] bg-[#fbf8f3] dark:bg-[#1f2942] px-3 py-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <p className="text-[11px] uppercase tracking-wide text-[#7b87a4] dark:text-[#9aa8cb]">Top priority</p>
                <p className="text-sm font-semibold text-[#1d2742] dark:text-[#edf2ff] truncate">{topPriority ? topPriority.name : 'No priority set'}</p>
              </div>
              <div className="rounded-lg border border-[#e4dbcf] dark:border-[#314164] bg-[#fbf8f3] dark:bg-[#1f2942] px-3 py-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <p className="text-[11px] uppercase tracking-wide text-[#7b87a4] dark:text-[#9aa8cb]">Overdue milestones</p>
                <p className="text-sm font-semibold text-[#1d2742] dark:text-[#edf2ff]">{overdueMilestones} require recovery plans</p>
              </div>
              <div className="rounded-lg border border-[#e4dbcf] dark:border-[#314164] bg-[#fbf8f3] dark:bg-[#1f2942] px-3 py-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <p className="text-[11px] uppercase tracking-wide text-[#7b87a4] dark:text-[#9aa8cb]">Next checkpoint</p>
                <p className="text-sm font-semibold text-[#1d2742] dark:text-[#edf2ff] truncate">{nextEvents[0] ? `${nextEvents[0].label} (${formatDate(nextEvents[0].date)})` : 'No upcoming event'}</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#e7eefb] dark:bg-[#1f2942] text-[#2d477f] dark:text-[#a9c5ff] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Weekly executive view
          </div>
        </div>
      </div>

      <BorderGlow
        className="rounded-xl"
        edgeSensitivity={30}
        glowColor="214 86 62"
        backgroundColor="transparent"
        borderRadius={16}
        glowRadius={26}
        glowIntensity={0.9}
        coneSpread={24}
        animated={false}
        colors={['#004aac', '#4995ff', '#ffae41']}
        fillOpacity={0.35}
      >
        <article className="rounded-xl border border-[#d9e2f1] dark:border-[#314164] bg-gradient-to-br from-[#ffffff] to-[#f2f6fd] dark:from-[#151c2e] dark:to-[#19233b] p-4 shadow-sm transition-all duration-300 hover:shadow-md">
          <h3 className="text-sm font-semibold text-[#2b3f70] dark:text-[#b7cbff] mb-1">Job Tree</h3>
          <p className="text-xs text-[#7d89a8] dark:text-[#9aa8cb] mb-4">Role hierarchy with profiles you can add directly.</p>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
              <div className="md:col-start-2">
                <RoleNode
                  role={ROLE_PROGRAMME_OFFICE_MANAGER}
                  people={profilesByRole[ROLE_PROGRAMME_OFFICE_MANAGER] || []}
                  highlighted
                />
              </div>
              <div className="hidden md:block md:col-start-2 h-5 w-px bg-[#b7c8e6] dark:bg-[#4c618c] mx-auto" />
              <div className="hidden md:block md:col-start-1 md:col-span-3 h-px bg-[#b7c8e6] dark:bg-[#4c618c] -mt-1" />
              <RoleNode
                role={ROLE_PROJECT_MANAGER}
                people={profilesByRole[ROLE_PROJECT_MANAGER] || []}
              />
              <RoleNode
                role={ROLE_PMO_SUPPORT}
                people={profilesByRole[ROLE_PMO_SUPPORT] || []}
              />
            </div>
          </div>

          <form onSubmit={handleAddProfile} className="mt-4 rounded-xl border border-[#d7e2f3] dark:border-[#32486f] bg-white/80 dark:bg-[#152037]/80 p-3">
            <div className="flex items-center gap-2 mb-2 text-[#2d477f] dark:text-[#bad2ff]">
              <UserPlus className="w-4 h-4" />
              <p className="text-xs font-semibold uppercase tracking-wide">Add Profile</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <input
                value={profileName}
                onChange={(event) => setProfileName(event.target.value)}
                placeholder="Profile name"
                className="rounded-lg border border-[#cfdced] dark:border-[#37507b] bg-white dark:bg-[#0f1729] text-[#1d2742] dark:text-[#edf2ff] text-sm px-3 py-2 outline-none focus:ring-2 focus:ring-[#7ea6e6]"
              />
              <select
                value={selectedRole}
                onChange={(event) => setSelectedRole(event.target.value)}
                className="rounded-lg border border-[#cfdced] dark:border-[#37507b] bg-white dark:bg-[#0f1729] text-[#1d2742] dark:text-[#edf2ff] text-sm px-3 py-2 outline-none focus:ring-2 focus:ring-[#7ea6e6]"
              >
                {ROLE_OPTIONS.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
              <button
                type="submit"
                className="rounded-lg bg-[#004aac] hover:bg-[#003b88] dark:bg-[#2a63c7] dark:hover:bg-[#2f74e7] text-white text-sm font-semibold px-3 py-2 transition-colors"
              >
                Add to Tree
              </button>
            </div>
          </form>
        </article>
      </BorderGlow>
    </section>
  )
}
