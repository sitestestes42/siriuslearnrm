'use client'

import VideoSummarizer from '@/app/components/tools/VideoSummarizer'

export default function VideoPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Resumidor de Vídeo</h2>
        <p className="text-surface-500 mt-1">Cole a URL de um vídeo do YouTube e receba um resumo completo</p>
      </div>
      <VideoSummarizer />
    </div>
  )
}
