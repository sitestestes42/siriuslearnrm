'use client'

import { useState } from 'react'
import { FiUpload, FiFileText, FiBarChart2, FiCopy, FiCheck } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function AnalysisPage() {
  const [content, setContent] = useState('')
  const [type, setType] = useState('text')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  async function handleAnalyze(e) {
    e.preventDefault()
    if (!content.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, type }),
      })

      if (!response.ok) throw new Error('Erro na análise')

      const data = await response.json()
      setResult(data)
      toast.success('Análise concluída!')
    } catch (error) {
      toast.error('Erro ao analisar conteúdo')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Análise de Dados</h2>
        <p className="text-surface-500 mt-1">Analise textos, documentos e extraia insights valiosos</p>
      </div>

      <form onSubmit={handleAnalyze} className="card">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Tipo de Conteúdo</label>
            <div className="flex gap-2">
              {[
                { value: 'text', label: 'Texto', icon: FiFileText },
                { value: 'analysis', label: 'Análise', icon: FiBarChart2 },
                { value: 'file', label: 'Arquivo', icon: FiUpload },
              ].map(opt => {
                const Icon = opt.icon
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setType(opt.value)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm transition-colors ${
                      type === opt.value
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                        : 'border-surface-200 dark:border-surface-700 hover:border-surface-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Conteúdo para Analisar</label>
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Cole o texto, código ou conteúdo que deseja analisar..."
              rows={8}
              className="input-field resize-none font-mono text-sm"
            />
          </div>

          <button type="submit" disabled={isLoading || !content.trim()} className="btn-primary w-full">
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analisando...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <FiBarChart2 className="w-5 h-5" />
                Analisar Conteúdo
              </span>
            )}
          </button>
        </div>
      </form>

      {result && !isLoading && (
        <div className="space-y-4 animate-fade-in">
          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Resumo</h3>
              <button onClick={() => { navigator.clipboard.writeText(result.summary); toast.success('Copiado!') }} className="p-1.5 rounded hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400">
                <FiCopy className="w-4 h-4" />
              </button>
            </div>
            <p className="text-surface-600 dark:text-surface-300">{result.summary}</p>
          </div>

          {result.insights?.length > 0 && (
            <div className="card">
              <h3 className="font-semibold mb-3">Insights</h3>
              <ul className="space-y-2">
                {result.insights.map((insight, i) => (
                  <li key={i} className="flex items-start gap-2 text-surface-600 dark:text-surface-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                    {insight}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            {result.sentiment && (
              <div className="card">
                <h3 className="text-sm font-medium text-surface-400 mb-1">Sentimento</h3>
                <span className={`badge ${
                  result.sentiment === 'positivo' ? 'badge-success' :
                  result.sentiment === 'negativo' ? 'badge-danger' : 'badge-warning'
                }`}>
                  {result.sentiment}
                </span>
              </div>
            )}
            {result.metrics?.score && (
              <div className="card">
                <h3 className="text-sm font-medium text-surface-400 mb-1">Score</h3>
                <p className="text-2xl font-bold">{result.metrics.score}/100</p>
              </div>
            )}
          </div>

          {result.keywords?.length > 0 && (
            <div className="card">
              <h3 className="font-semibold mb-3">Palavras-chave</h3>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((kw, i) => (
                  <span key={i} className="px-3 py-1 text-sm bg-surface-100 dark:bg-surface-800 rounded-full">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
