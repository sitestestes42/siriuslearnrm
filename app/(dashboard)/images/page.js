'use client'

import ImageGenerator from '@/app/components/tools/ImageGenerator'

export default function ImagesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Gerador de Imagens</h2>
        <p className="text-surface-500 mt-1">Crie imagens incríveis com IA a partir de descrições textuais</p>
      </div>
      <ImageGenerator />
    </div>
  )
}
