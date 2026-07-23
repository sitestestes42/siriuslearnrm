'use client'

import { useState } from 'react'
import { FiImage, FiDownload, FiRefreshCw, FiCopy, FiCheck } from 'react-icons/fi'
import toast from 'react-hot-toast'

const styleOptions = [
  { value: 'realistic', label: 'Realista' },
  { value: 'anime', label: 'Anime' },
  { value: 'digital-art', label: 'Arte Digital' },
  { value: 'oil-painting', label: 'Pintura a Óleo' },
  { value: 'watercolor', label: 'Aquarela' },
  { value: 'sketch', label: 'Esboço' },
  { value: '3d-render', label: '3D Render' },
  { value: 'pixel-art', label: 'Pixel Art' },
]

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('realistic')
  const [isLoading, setIsLoading] = useState(false)
  const [image, setImage] = useState(null)
  const [copied, setCopied] = useState(false)

  async function handleGenerate(e) {
    e.preventDefault()
    if (!prompt.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, style }),
      })

      if (!response.ok) throw new Error('Erro ao gerar imagem')

      const data = await response.json()
      setImage(data.imageUrl)
      toast.success('Imagem gerada!')
    } catch (error) {
      toast.error('Erro ao gerar imagem')
    } finally {
      setIsLoading(false)
    }
  }

  async function downloadImage() {
    if (!image) return
    try {
      const response = await fetch(image)
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `sirius-${Date.now()}.png`
      a.click()
      URL.revokeObjectURL(url)
      toast.success('Download iniciado!')
    } catch {
      toast.error('Erro ao baixar')
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleGenerate} className="card">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Descrição da Imagem</label>
            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Descreva a imagem que deseja gerar em detalhes..."
              rows={3}
              className="input-field resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Estilo</label>
            <div className="grid grid-cols-4 gap-2">
              {styleOptions.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStyle(opt.value)}
                  className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                    style === opt.value
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                      : 'border-surface-200 dark:border-surface-700 hover:border-surface-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" disabled={isLoading || !prompt.trim()} className="btn-primary w-full">
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Gerando...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <FiImage className="w-5 h-5" />
                Gerar Imagem
              </span>
            )}
          </button>
        </div>
      </form>

      {isLoading && (
        <div className="card flex items-center justify-center py-16">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 relative">
              <div className="absolute inset-0 border-4 border-primary-200 dark:border-primary-900/30 rounded-2xl" />
              <div className="absolute inset-0 border-4 border-primary-500 rounded-2xl border-t-transparent animate-spin" />
            </div>
            <p className="text-surface-500">Criando sua imagem...</p>
            <p className="text-xs text-surface-400 mt-1">Isso pode levar alguns segundos</p>
          </div>
        </div>
      )}

      {image && !isLoading && (
        <div className="card overflow-hidden group">
          <div className="relative">
            <img src={image} alt={prompt} className="w-full rounded-lg" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors rounded-lg flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
              <button onClick={downloadImage} className="p-3 bg-white/90 rounded-full hover:bg-white transition-colors">
                <FiDownload className="w-5 h-5 text-surface-800" />
              </button>
              <button onClick={() => { navigator.clipboard.writeText(image); setCopied(true); setTimeout(() => setCopied(false), 2000) }} className="p-3 bg-white/90 rounded-full hover:bg-white transition-colors">
                {copied ? <FiCheck className="w-5 h-5 text-green-500" /> : <FiCopy className="w-5 h-5 text-surface-800" />}
              </button>
              <button onClick={() => { setPrompt(''); setImage(null) }} className="p-3 bg-white/90 rounded-full hover:bg-white transition-colors">
                <FiRefreshCw className="w-5 h-5 text-surface-800" />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between mt-3">
            <p className="text-sm text-surface-500 truncate flex-1">{prompt}</p>
            <span className="badge-primary text-xs">{styleOptions.find(s => s.value === style)?.label}</span>
          </div>
        </div>
      )}
    </div>
  )
}
