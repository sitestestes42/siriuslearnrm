'use client'

import { useState } from 'react'
import { FiSearch, FiGlobe, FiFileText, FiCopy, FiCheck, FiExternalLink, FiBookmark } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function Researcher() {
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  async function handleSearch(e) {
    e.preventDefault()
    if (!query.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/researcher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      })

      if (!response.ok) throw new Error('Erro na pesquisa')

      const data = await response.json()
      setResult(data)
    } catch (error) {
      toast.error('Erro ao realizar pesquisa')
    } finally {
      setIsLoading(false)
    }
  }

  async function copyToClipboard(text, id) {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    toast.success('Copiado!')
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="flex gap-3">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Pesquise qualquer tema acadêmico..."
            className="input-field pl-12 py-3 text-base"
          />
        </div>
        <button type="submit" disabled={isLoading || !query.trim()} className="btn-primary px-6">
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            'Pesquisar'
          )}
        </button>
      </form>

      {result && (
        <div className="space-y-6 animate-fade-in">
          <div className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <FiGlobe className="w-5 h-5 text-primary-500" />
                <h3 className="font-semibold">Resumo da Pesquisa</h3>
              </div>
              <button
                onClick={() => copyToClipboard(result.summary, 'summary')}
                className="p-1.5 rounded hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"
              >
                {copiedId === 'summary' ? <FiCheck className="w-4 h-4 text-green-500" /> : <FiCopy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-surface-600 dark:text-surface-300 leading-relaxed">{result.summary}</p>
          </div>

          {result.keyPoints?.length > 0 && (
            <div className="card">
              <h3 className="font-semibold mb-3">Pontos Principais</h3>
              <ul className="space-y-2">
                {result.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-surface-600 dark:text-surface-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.sources?.length > 0 && (
            <div className="card">
              <h3 className="font-semibold mb-3">Fontes</h3>
              <div className="space-y-2">
                {result.sources.map((source, i) => (
                  <a
                    key={i}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-sm text-primary-500 hover:text-primary-400 transition-colors"
                  >
                    <FiExternalLink className="w-4 h-4 flex-shrink-0" />
                    <span className="flex-1 truncate">{source.title || source.url}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {result.relatedTopics?.length > 0 && (
            <div className="card">
              <h3 className="font-semibold mb-3">Tópicos Relacionados</h3>
              <div className="flex flex-wrap gap-2">
                {result.relatedTopics.map((topic, i) => (
                  <button
                    key={i}
                    onClick={() => setQuery(topic)}
                    className="px-3 py-1.5 text-sm bg-surface-100 dark:bg-surface-800 rounded-full hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
