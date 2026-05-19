import { useMemo, useState } from 'react'
import { Bot } from 'lucide-react'
import TopNav from './components/TopNav'
import Sidebar from './components/Sidebar'
import StatsRow from './components/StatsRow'
import ProgrammeOfficeSummary from './components/ProgrammeOfficeSummary'
import ProgrammeTable from './components/ProgrammeTable'
import ProcessesPanel from './components/sidebar/ProcessesPanel'
import MilestonesPanel from './components/sidebar/MilestonesPanel'
import CalendarPanel from './components/sidebar/CalendarPanel'
import RAGStatusPanel from './components/sidebar/RAGStatusPanel'
import AIAssistantPanel from './components/sidebar/AIAssistantPanel'
import { useDashboardData } from './hooks/useDashboardData'

function SkeletonBlock({ className = '' }) {
  return <div className={`animate-pulse rounded-lg bg-[#e8e1d8] dark:bg-[#1f2942] ${className}`} />
}

function MainPanelSkeleton({ activeTab }) {
  if (activeTab === 'programmes') {
    return (
      <section className="max-w-6xl space-y-3">
        <SkeletonBlock className="h-12" />
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonBlock key={`programme-skeleton-${index}`} className="h-20" />
        ))}
      </section>
    )
  }

  if (activeTab === 'milestones') {
    return (
      <section className="max-w-3xl space-y-3">
        <SkeletonBlock className="h-24" />
        {Array.from({ length: 5 }).map((_, index) => (
          <SkeletonBlock key={`milestone-skeleton-${index}`} className="h-24" />
        ))}
      </section>
    )
  }

  if (activeTab === 'calendar') {
    return (
      <section className="max-w-6xl space-y-3">
        <SkeletonBlock className="h-20" />
        <SkeletonBlock className="h-96" />
      </section>
    )
  }

  if (activeTab === 'processes') {
    return (
      <section className="max-w-3xl space-y-3">
        <SkeletonBlock className="h-14" />
        {Array.from({ length: 5 }).map((_, index) => (
          <SkeletonBlock key={`process-skeleton-${index}`} className="h-16" />
        ))}
      </section>
    )
  }

  if (activeTab === 'rag') {
    return (
      <section className="max-w-3xl space-y-3">
        <SkeletonBlock className="h-12 w-52" />
        <SkeletonBlock className="h-24" />
        {Array.from({ length: 4 }).map((_, index) => (
          <SkeletonBlock key={`rag-skeleton-${index}`} className="h-20" />
        ))}
      </section>
    )
  }

  return (
    <div className="space-y-4">
      <SkeletonBlock className="h-60" />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <SkeletonBlock key={`overview-kpi-skeleton-${index}`} className="h-20" />
        ))}
      </div>
    </div>
  )
}

function MainPanel({ activeTab, programmes, allProgrammes, milestones, calendarEvents, onMilestonesAdded }) {
  if (activeTab === 'overview') {
    return (
      <div className="space-y-4">
        <ProgrammeOfficeSummary
          programmes={programmes}
          milestones={milestones}
          calendarEvents={calendarEvents}
        />
        <StatsRow programmes={programmes} />
      </div>
    )
  }

  if (activeTab === 'programmes') {
    return (
      <section className="max-w-6xl">
        <ProgrammeTable programmes={programmes} milestones={milestones} />
      </section>
    )
  }

  if (activeTab === 'milestones') {
    return (
      <section className="max-w-3xl">
        <MilestonesPanel
          milestones={milestones}
          programmes={allProgrammes}
          onMilestonesAdded={onMilestonesAdded}
        />
      </section>
    )
  }

  if (activeTab === 'processes') {
    return (
      <section className="max-w-3xl">
        <ProcessesPanel programmes={programmes} milestones={milestones} />
      </section>
    )
  }

  if (activeTab === 'calendar') {
    return (
      <section className="max-w-6xl">
        <CalendarPanel calendarEvents={calendarEvents} />
      </section>
    )
  }

  if (activeTab === 'rag') {
    return (
      <section className="max-w-3xl">
        <RAGStatusPanel programmes={programmes} milestones={milestones} />
      </section>
    )
  }

  return null
}

export default function App() {
  const [activeSidebarTab, setActiveSidebarTab] = useState('overview')
  const [aiOpen, setAiOpen] = useState(false)
  const [selectedProgrammeId, setSelectedProgrammeId] = useState('all')
  const [uploadedMilestones, setUploadedMilestones] = useState([])
  const { programmes, milestones, calendarEvents, source, isLoading, error, lastUpdated } = useDashboardData()

  const allMilestones = useMemo(() => [...milestones, ...uploadedMilestones], [milestones, uploadedMilestones])

  function normalizeProgrammeName(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
  }

  function handleMilestonesAdded(newMilestones) {
    if (!Array.isArray(newMilestones) || newMilestones.length === 0) return

    const withProgrammeIds = newMilestones.map((milestone) => {
      const incomingName = normalizeProgrammeName(milestone.programmeName || milestone.programme)
      const matchedProgramme = programmes.find(
        (programme) => normalizeProgrammeName(programme.name) === incomingName
      )

      return {
        ...milestone,
        programmeId: matchedProgramme?.id ?? milestone.programmeId,
        programmeName: matchedProgramme?.name || milestone.programmeName || milestone.programme || 'Unknown Programme',
      }
    })

    setUploadedMilestones((prev) => [...prev, ...withProgrammeIds])
  }

  const selectedProgramme = useMemo(
    () => programmes.find((programme) => String(programme.id) === selectedProgrammeId) || null,
    [programmes, selectedProgrammeId]
  )

  const filteredProgrammes = useMemo(() => {
    if (selectedProgrammeId === 'all') return programmes
    return programmes.filter((programme) => String(programme.id) === selectedProgrammeId)
  }, [programmes, selectedProgrammeId])

  const filteredMilestones = useMemo(() => {
    if (selectedProgrammeId === 'all') return allMilestones
    return allMilestones.filter((milestone) => String(milestone.programmeId) === selectedProgrammeId)
  }, [allMilestones, selectedProgrammeId])

  const filteredCalendarEvents = useMemo(() => {
    if (selectedProgrammeId === 'all') return calendarEvents
    if (!selectedProgramme) return []
    return calendarEvents.filter((event) => event.programme === selectedProgramme.name)
  }, [calendarEvents, selectedProgramme, selectedProgrammeId])

  return (
    <div className="flex flex-col h-screen bg-[#f6f3f0] dark:bg-[#0e1020] overflow-hidden">
      <TopNav
        programmes={programmes}
        selectedProgrammeId={selectedProgrammeId}
        onProgrammeChange={setSelectedProgrammeId}
      />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar */}
        <Sidebar activeTab={activeSidebarTab} setActiveTab={setActiveSidebarTab} />

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-4 bg-[#f6f3f0] dark:bg-[#0e1020]">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#6b7790] dark:text-[#b0b0b0]">
            <span className="px-2 py-1 rounded-full border border-[#ddd3c5] dark:border-[#314164] bg-[#fbf9f6] dark:bg-[#151c2e]">
              View: {selectedProgramme ? selectedProgramme.name : 'All Programmes'}
            </span>
            <span className="px-2 py-1 rounded-full border border-[#ddd3c5] dark:border-[#314164] bg-[#fbf9f6] dark:bg-[#151c2e]">
              Source: {source === 'sharepoint' ? 'SharePoint Live' : 'No data loaded'}
            </span>
            {isLoading && <span>Refreshing...</span>}
            {lastUpdated && !isLoading && (
              <span>
                Last update: {new Date(lastUpdated).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
            {error && <span className="text-[#9a5d46]">{error}</span>}
          </div>
          {isLoading ? (
            <MainPanelSkeleton activeTab={activeSidebarTab} />
          ) : (
            <MainPanel
              activeTab={activeSidebarTab}
              programmes={filteredProgrammes}
              allProgrammes={programmes}
              milestones={filteredMilestones}
              calendarEvents={filteredCalendarEvents}
              onMilestonesAdded={handleMilestonesAdded}
            />
          )}
        </main>

        {/* Floating AI Assistant */}
        {aiOpen && (
          <div className="absolute bottom-20 right-4 w-96 max-h-[600px] z-40">
            <AIAssistantPanel />
          </div>
        )}
        
        {/* AI Assistant Toggle Button */}
        <button
          onClick={() => setAiOpen(!aiOpen)}
          className="absolute bottom-4 right-4 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 dark:from-blue-600 dark:to-blue-700 dark:hover:from-blue-700 dark:hover:to-blue-800 text-white shadow-lg flex items-center justify-center z-40 transition-all"
          title="AI Assistant"
        >
          <Bot className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
