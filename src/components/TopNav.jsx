import { Sun, Moon } from 'lucide-react'
import dxcLogo from '../assets/brand/dxc-logo.png'
import { useTheme } from '../context/ThemeContext'

export default function TopNav({ userName, onLogout, programmes = [], selectedProgrammeId = 'all', onProgrammeChange }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="h-11 bg-[#f6f3f0] dark:bg-[#0e1020] text-[#1d2742] dark:text-[#edf2ff] flex items-center px-5 shadow-sm z-10 flex-shrink-0 border-b border-[#e8e2da] dark:border-[#314164]">
      <div className="flex items-center gap-3">
        <img src={dxcLogo} alt="DXC logo" className="h-6 w-auto object-contain flex-shrink-0" />
        <span className="h-4 w-px bg-[#d8d0c5] dark:bg-[#444444]" />
        <span className="dxc-heading text-sm tracking-wide text-[#1d2742] dark:text-[#e8e8e8]">Programme Office Dashboard</span>
      </div>
      <div className="ml-auto flex items-center gap-3">
        <label className="hidden md:flex items-center gap-2 text-sm text-[#67718b] dark:text-[#b0b0b0]">
          <span>Programme:</span>
          <select
            value={selectedProgrammeId}
            onChange={(event) => onProgrammeChange?.(event.target.value)}
            className="min-w-52 rounded-lg border border-[#ddd3c5] dark:border-[#314164] bg-white dark:bg-[#151c2e] text-[#1d2742] dark:text-[#edf2ff] px-2.5 py-1.5 outline-none"
          >
            <option value="all">All Programmes</option>
            {programmes.map((programme) => (
              <option key={programme.id} value={String(programme.id)}>
                {programme.name}
              </option>
            ))}
          </select>
        </label>
        <div className="text-sm text-[#67718b] dark:text-[#b0b0b0] font-medium">
          {new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
        </div>
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-lg border border-[#ddd3c5] dark:border-[#314164] hover:bg-[#f1ebe2] dark:hover:bg-[#1f2942]"
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? <Moon className="w-4 h-4 text-[#4f5a74]" /> : <Sun className="w-4 h-4 text-[#ffb84d]" />}
        </button>
        {userName && <div className="text-sm text-[#4f5a74] dark:text-[#b0b0b0] max-w-56 truncate">{userName}</div>}
        {onLogout && (
          <button
            onClick={onLogout}
            className="text-sm px-3 py-1.5 rounded-lg border border-[#ddd3c5] dark:border-[#314164] text-[#4f5a74] dark:text-[#9aa8cb] hover:bg-[#f1ebe2] dark:hover:bg-[#1f2942]"
          >
            Sign out
          </button>
        )}
      </div>
    </header>
  )
}
