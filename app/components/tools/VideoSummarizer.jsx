'use client'

import { useState } from 'react'
import { FiVideo, FiLink, FiClock, FiMessageSquare, FiCopy, FiCheck, FiList, FiFileText } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function VideoSummarizer() {
  const [url, setUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [summary, setSummary] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!url.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })

      if (!response.ok) throw new Error('Erro ao resumir vídeo')

      const data = await response.json()
      setSummary(data)
      toast.success('Vídeo resumido!')
    } catch (error) {
      toast.error('Erro ao processar vídeo')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="card">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">URL do Vídeo</label>
            <div className="relative">
              <FiLink className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
              <input
                type="url"
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
                className="input-field pl-12 py-3"
              />
            </div>
          </div>

          <button type="submit" disabled={isLoading || !url.trim()} className="btn-primary w-full">
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analisando vídeo...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <FiVideo className="w-5 h-5" />
                Resumir Vídeo
              </span>
            )}
          </button>
        </div>
      </form>

      {isLoading && (
        <div className="card flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 border-4 border-primary-200 dark:border-primary-900/30 border-t-primary-500 rounded-full animate-spin" />
            <p className="text-surface-500">Processando vídeo...</p>
            <p className="text-xs text-surface-400 mt-1">Extraindo e resumindo conteúdo</p>
          </div>
        </div>
      )}

      {summary && !isLoading && (
        <div className="space-y-4 animate-fade-in">
          {summary.title && (
            <div className="card">
              <div className="flex items-center gap-2 mb-2">
                <FiVideo className="w-5 h-5 text-primary-500" />
                <h3 className="font-semibold">{summary.title}</h3>
              </div>
              {summary.duration && (
                <div className="flex items-center gap-1 text-sm text-surface-400">
                  <FiClock className="w-4 h-4" />
                  <span>Duração: {summary.duration}</span>
                </div>
              )}
            </div>
          )}

          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <FiFileText className="w-5 h-5 text-primary-500" />
                <h3 className="font-semibold">Resumo</h3>
              </div>
              <button
                onClick={() => { navigator.clipboard.writeText(summary.summary); toast.success('Copiado!') }}
                className="p-1.5 rounded hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"
              >
                <FiCopy className="w-4 h-4" />
              </button>
            </div>
            <p className="text-surface-600 dark:text-surface-300 leading-relaxed">{summary.summary}</p>
          </div>

          {summary.keyPoints?.length > 0 && (
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <FiList className="w-5 h-5 text-primary-500" />
                <h3 className="font-semibold">Pontos Principais</h3>
              </div>
              <ul className="space-y-2">
                {summary.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-surface-600 dark:text-surface-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {summary.transcript && (
            <div className="card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <FiMessageSquare className="w-5 h-5 text-primary-500" />
                  <h3 className="font-semibold">Transcrição</h3>
                </div>
                <button
                  onClick={() => { navigator.clipboard.writeText(summary.transcript); toast.success('Copiado!') }}
                  className="p-1.5 rounded hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"
                >
                  <FiCopy className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-surface-600 dark:text-surface-300 leading-relaxed whitespace-pre-line line-clamp-10">
                {summary.transcript}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
