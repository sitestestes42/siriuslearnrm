'use client'

import { useState } from 'react'
import { FiEdit3, FiSend, FiCopy, FiCheck, FiStar, FiMessageSquare } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function RedacaoPage() {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/groq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            {
              role: 'system',
              content: 'Você é um corretor de redação. Analise a redação e retorne um JSON: {"nota": 0-1000, "comentarios": "análise detalhada", "competencias": [{"nome": "competência", "nota": 0-200}], "sugestoes": ["sugestão 1"]}',
            },
            {
              role: 'user',
              content: `Título: ${title || 'Sem título'}\n\nRedação:\n${text}`,
            },
          ],
        }),
      })

      if (!response.ok) throw new Error('Erro na correção')

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let fullContent = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        fullContent += decoder.decode(value)
      }

      const jsonMatch = fullContent.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        setFeedback(JSON.parse(jsonMatch[0]))
      }
      toast.success('Redação corrigida!')
    } catch (error) {
      toast.error('Erro ao corrigir redação')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Corretor de Redação</h2>
        <p className="text-surface-500 mt-1">Escreva sua redação e receba correção detalhada com notas por competência</p>
      </div>

      <form onSubmit={handleSubmit} className="card">
        <div className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Título da redação (opcional)"
            className="input-field"
          />
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Escreva sua redação aqui..."
            rows={12}
            className="input-field resize-none"
          />
          <button type="submit" disabled={isLoading || !text.trim()} className="btn-primary w-full">
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Corrigindo...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <FiSend className="w-5 h-5" />
                Corrigir Redação
              </span>
            )}
          </button>
        </div>
      </form>

      {feedback && !isLoading && (
        <div className="space-y-4 animate-fade-in">
          <div className="card text-center">
            <p className="text-sm text-surface-400 mb-1">Nota Final</p>
            <p className="text-5xl font-bold gradient-text">{feedback.nota || 0}</p>
          </div>

          {feedback.competencias?.length > 0 && (
            <div className="card">
              <h3 className="font-semibold mb-3">Competências</h3>
              <div className="space-y-3">
                {feedback.competencias.map((comp, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>{comp.nome}</span>
                      <span className="font-medium">{comp.nota}/200</span>
                    </div>
                    <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-2">
                      <div className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-purple-600 transition-all" style={{ width: `${(comp.nota / 200) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="card">
            <h3 className="font-semibold mb-2">Comentários</h3>
            <p className="text-surface-600 dark:text-surface-300">{feedback.comentarios}</p>
          </div>

          {feedback.sugestoes?.length > 0 && (
            <div className="card">
              <h3 className="font-semibold mb-3">Sugestões de Melhoria</h3>
              <ul className="space-y-2">
                {feedback.sugestoes.map((sug, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-surface-600 dark:text-surface-300">
                    <FiStar className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    {sug}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
