import { LayoutDashboard, Flag, CalendarDays, AlertCircle, Workflow, ListTodo } from 'lucide-react'

export const tabs = [
  { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
  { id: 'programmes', label: 'Programmes', Icon: ListTodo },
  { id: 'processes', label: 'Policy & Process', Icon: Workflow },
  { id: 'milestones', label: 'Milestones', Icon: Flag },
  { id: 'calendar', label: 'Calendar', Icon: CalendarDays },
  { id: 'rag', label: 'RAG Status', Icon: AlertCircle },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-56 bg-[#f6f3f0] dark:bg-[#0e1020] border-r border-[#e8e1d7] dark:border-[#314164] flex-shrink-0">
      <nav className="h-full p-2 space-y-1">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            title={label}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-[15px] transition-colors ${
              activeTab === id
                ? 'bg-[#e2eaf8] dark:bg-[#1f2942] text-[#1c2a49] dark:text-[#edf2ff] font-semibold border border-[#cfd9ee] dark:border-[#4060a0]'
                : 'text-[#5f6c87] dark:text-[#9aa8cb] hover:bg-[#ebe4da] dark:hover:bg-[#151c2e] hover:text-[#1f2942] dark:hover:text-[#edf2ff]'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
