import { useMemo, useState } from 'react'
import { FileText, Upload, Search, FolderOpen } from 'lucide-react'

const documentLibrary = []

const categories = ['All', 'Governance', 'Delivery', 'Risk', 'Reporting']

function statusClass(status) {
  if (status === 'Approved') {
    return 'bg-[#dcf5e7] text-[#1a6b3c] dark:bg-[#1a3d28] dark:text-[#4ade80]'
  }
  if (status === 'Review') {
    return 'bg-[#fef3cd] text-[#7c4a0a] dark:bg-[#3d2e10] dark:text-[#fbbf24]'
  }
  return 'bg-[#fee2e2] text-[#991b1b] dark:bg-[#3d1515] dark:text-[#f87171]'
}

export default function ProcessesPanel() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filteredDocuments = useMemo(() => {
    return documentLibrary.filter((doc) => {
      const inCategory = activeCategory === 'All' || doc.category === activeCategory
      const inSearch =
        doc.title.toLowerCase().includes(query.toLowerCase()) ||
        doc.owner.toLowerCase().includes(query.toLowerCase())
      return inCategory && inSearch
    })
  }, [activeCategory, query])

  return (
    <section className="max-w-6xl p-3 space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="dxc-heading text-base text-[#24304c] dark:text-[#edf2ff]">Policy Document Library</h2>
          <p className="text-sm text-[#6b7790] dark:text-[#9aa8cb]">
            Store and manage Programme Office policies, procedures, and controls in one searchable place.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#ddd3c5] dark:border-[#314164] text-sm text-[#4f5d78] dark:text-[#9aa8cb] hover:bg-[#f1ebe2] dark:hover:bg-[#1f2942]">
          <Upload className="w-4 h-4" />
          Upload policy
        </button>
      </div>

      <div className="bg-[#fbf9f6] dark:bg-[#151c2e] border border-[#e8e1d8] dark:border-[#314164] rounded-xl p-3 space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                  activeCategory === category
                    ? 'bg-[#e2eaf8] border-[#cfd9ee] text-[#1c2a49] dark:bg-[#1f2942] dark:border-[#4060a0] dark:text-[#edf2ff]'
                    : 'bg-transparent border-[#ddd3c5] text-[#6b7790] dark:border-[#314164] dark:text-[#9aa8cb] hover:bg-[#f1ebe2] dark:hover:bg-[#1f2942]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <label className="w-full lg:w-80 lg:flex-shrink-0">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#ddd3c5] dark:border-[#314164] bg-white dark:bg-[#0e1020]">
              <Search className="w-4 h-4 flex-shrink-0 text-[#7a86a3] dark:text-[#9aa8cb]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documents..."
                className="w-full bg-transparent text-sm text-[#24304c] dark:text-[#edf2ff] placeholder:text-[#8b97b2] dark:placeholder:text-[#8fa0c2] outline-none"
              />
            </div>
          </label>
        </div>

        {filteredDocuments.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#d9cfc2] dark:border-[#314164] px-4 py-6 text-center text-sm text-[#6b7790] dark:text-[#9aa8cb]">
            <FolderOpen className="w-5 h-5 mx-auto mb-2 opacity-70" />
            No policy documents match your filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-[#e8e1d8] dark:border-[#314164]">
                  <th className="py-2 pr-3 text-xs text-[#6b7790] dark:text-[#9aa8cb] uppercase tracking-wide">Document</th>
                  <th className="py-2 pr-3 text-xs text-[#6b7790] dark:text-[#9aa8cb] uppercase tracking-wide">Category</th>
                  <th className="py-2 pr-3 text-xs text-[#6b7790] dark:text-[#9aa8cb] uppercase tracking-wide">Owner</th>
                  <th className="py-2 pr-3 text-xs text-[#6b7790] dark:text-[#9aa8cb] uppercase tracking-wide">Version</th>
                  <th className="py-2 pr-3 text-xs text-[#6b7790] dark:text-[#9aa8cb] uppercase tracking-wide">Status</th>
                  <th className="py-2 text-xs text-[#6b7790] dark:text-[#9aa8cb] uppercase tracking-wide">Updated</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocuments.map((doc) => (
                  <tr key={doc.id} className="border-b border-[#eee5da] dark:border-[#243454] last:border-b-0">
                    <td className="py-2.5 pr-3 text-[#24304c] dark:text-[#edf2ff] font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-[#6d7fa6] dark:text-[#9bb5e8]" />
                        {doc.title}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-[#5d6b89] dark:text-[#9aa8cb]">{doc.category}</td>
                    <td className="py-2.5 pr-3 text-[#5d6b89] dark:text-[#9aa8cb]">{doc.owner}</td>
                    <td className="py-2.5 pr-3 text-[#5d6b89] dark:text-[#9aa8cb]">{doc.version}</td>
                    <td className="py-2.5 pr-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusClass(doc.status)}`}>{doc.status}</span>
                    </td>
                    <td className="py-2.5 text-[#5d6b89] dark:text-[#9aa8cb]">
                      {new Date(doc.updated).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
