'use client'

import Researcher from '@/app/components/tools/Researcher'

export default function ResearcherPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Pesquisador Acadêmico</h2>
        <p className="text-surface-500 mt-1">Pesquise qualquer tema e obtenha resumos, fontes e pontos principais</p>
      </div>
      <Researcher />
    </div>
  )
}
