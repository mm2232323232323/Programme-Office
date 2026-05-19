import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Loader2 } from 'lucide-react'
import { programmes, milestones, dashboardStats } from '../../data/mockData'

// ──────────────────────────────────────────────────────────────────────────────
// Azure OpenAI config — values sourced from environment variables
// ──────────────────────────────────────────────────────────────────────────────
const AZURE_ENDPOINT = import.meta.env.VITE_AZURE_OPENAI_ENDPOINT   // e.g. https://<resource>.openai.azure.com
const AZURE_API_KEY  = import.meta.env.VITE_AZURE_OPENAI_API_KEY
const DEPLOYMENT     = import.meta.env.VITE_AZURE_OPENAI_DEPLOYMENT  // e.g. gpt-4o
const API_VERSION    = import.meta.env.VITE_AZURE_OPENAI_API_VERSION || '2024-02-01'

// ──────────────────────────────────────────────────────────────────────────────
// Build a system prompt that injects current programme data so the AI has full
// context without requiring a separate backend.
// ──────────────────────────────────────────────────────────────────────────────
function buildSystemPrompt() {
  const programmeList = programmes
    .map(
      (p) =>
        `- ${p.name} (Owner: ${p.owner}, Status: ${p.status.toUpperCase()}, Est. Savings: £${p.estimatedSavings.toLocaleString('en-GB')}, Milestones: ${p.completedMilestones}/${p.totalMilestones} complete, End: ${p.endDate})\n  Description: ${p.description}`
    )
    .join('\n')

  const milestoneList = milestones
    .map(
      (m) =>
        `- [${m.status.toUpperCase()}] ${m.programmeName} · "${m.title}" due ${m.dueDate} (priority: ${m.priority})`
    )
    .join('\n')

  return `You are an AI assistant for the Programme Office Dashboard. You have access to the following live data:

SUMMARY:
- Active programmes: ${dashboardStats.activeProgrammes}
- Total estimated savings: £${dashboardStats.totalEstimatedSavings.toLocaleString('en-GB')}
- RAG breakdown: ${dashboardStats.ragCounts.green} Green, ${dashboardStats.ragCounts.amber} Amber, ${dashboardStats.ragCounts.red} Red
- Overdue milestones: ${dashboardStats.overdueMilestones}

PROGRAMMES:
${programmeList}

MILESTONES:
${milestoneList}

Answer questions concisely and helpfully based on this data. When referring to savings, use £ currency. Be professional and direct.`
}

// ──────────────────────────────────────────────────────────────────────────────
// Call Azure OpenAI Chat Completions REST endpoint directly
// ──────────────────────────────────────────────────────────────────────────────
async function callAzureOpenAI(messages) {
  if (!AZURE_ENDPOINT || !AZURE_API_KEY || !DEPLOYMENT) {
    throw new Error('Azure OpenAI environment variables are not configured. See .env.example.')
  }

  const url = `${AZURE_ENDPOINT}/openai/deployments/${DEPLOYMENT}/chat/completions?api-version=${API_VERSION}`

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': AZURE_API_KEY,
    },
    body: JSON.stringify({
      messages,
      temperature: 0.4,
      max_tokens: 800,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`Azure OpenAI error ${response.status}: ${err}`)
  }

  const data = await response.json()
  return data.choices[0].message.content
}

// ──────────────────────────────────────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────────────────────────────────────
const INITIAL_MESSAGE = {
  role: 'assistant',
  content: `Hello! I'm your Programme Office AI assistant. I have access to all current programme data, milestones and RAG statuses.\n\nTry asking me:\n• "Which programmes are off track?"\n• "What milestones are overdue?"\n• "What's our total estimated savings?"\n• "Summarise the Cloud Migration programme."`,
}

export default function AIAssistantPanel() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function handleSend() {
    const text = input.trim()
    if (!text || loading) return

    const userMsg = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const conversationHistory = [
        { role: 'system', content: buildSystemPrompt() },
        ...messages.filter((m) => m.role !== 'system'),
        userMsg,
      ]
      const reply = await callAzureOpenAI(conversationHistory)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-full min-h-[70vh] bg-[#fbf9f6] border border-[#e8e1d8] rounded-xl overflow-hidden">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#d7c6ab] flex items-center justify-center mt-0.5">
                <Bot className="w-3.5 h-3.5 text-[#2a3552]" />
              </div>
            )}
            <div
              className={`max-w-[85%] px-3 py-2 rounded-2xl text-[15px] whitespace-pre-wrap leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-[#e4d7c5] text-[#1f2942] rounded-br-sm font-medium'
                  : 'bg-[#f3eee6] text-[#24304c] rounded-bl-sm border border-[#e0d8cc]'
              }`}
            >
              {msg.content}
            </div>
            {msg.role === 'user' && (
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#d6dde9] flex items-center justify-center mt-0.5">
                <User className="w-3.5 h-3.5 text-[#45516d]" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-2 justify-start">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#d7c6ab] flex items-center justify-center">
              <Bot className="w-3.5 h-3.5 text-[#2a3552]" />
            </div>
            <div className="bg-[#f3eee6] border border-[#e8e1d8] px-3 py-2 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
              <Loader2 className="w-4 h-4 text-[#78849d] animate-spin" />
              <span className="text-sm text-[#78849d]">Thinking...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-[#341d23] border border-[#7b3f4b] rounded-lg px-3 py-2 text-xs text-[#ffb8c5]">
            <strong>Error:</strong> {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-[#e8e1d8] p-3 bg-[#f8f4ee]">
        <div className="flex gap-2 items-end">
          <textarea
            className="flex-1 resize-none border border-[#ddd5ca] bg-white text-[#24304c] rounded-xl px-3 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#9fb0cf] focus:border-transparent max-h-28"
            rows={1}
            placeholder="Ask about programmes…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="flex-shrink-0 w-9 h-9 bg-[#d7c6ab] hover:bg-[#cfb898] disabled:bg-[#d4cdc4] text-[#24304c] rounded-xl flex items-center justify-center transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-[#7c879f] mt-1.5">Powered by Azure OpenAI · Enter to send</p>
      </div>
    </div>
  )
}
