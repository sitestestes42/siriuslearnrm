'use client'

import { useState } from 'react'
import { FiFileText, FiDownload, FiBarChart2, FiClock, FiTrendingUp, FiCalendar } from 'react-icons/fi'
import toast from 'react-hot-toast'

const reports = [
  { id: 1, title: 'Relatório de Desempenho - Janeiro', type: 'desempenho', date: '01/02/2024', pages: 12, size: '2.4 MB' },
  { id: 2, title: 'Análise de Progresso - Matemática', type: 'progresso', date: '15/01/2024', pages: 8, size: '1.8 MB' },
  { id: 3, title: 'Relatório de Uso da Plataforma', type: 'uso', date: '10/01/2024', pages: 15, size: '3.1 MB' },
  { id: 4, title: 'Histórico de Redações', type: 'redacao', date: '05/01/2024', pages: 20, size: '4.2 MB' },
  { id: 5, title: 'Estatísticas de Flashcards', type: 'flashcards', date: '28/12/2023', pages: 6, size: '1.2 MB' },
]

export default function RelatoriosPage() {
  const [activeTab, setActiveTab] = useState('todos')

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Relatórios</h2>
        <p className="text-surface-500 mt-1">Acompanhe seu desempenho com relatórios detalhados</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Relatórios Gerados', value: '5', icon: FiFileText, color: 'text-primary-500' },
          { label: 'Páginas no Total', value: '61', icon: FiBarChart2, color: 'text-emerald-500' },
          { label: 'Última Semana', value: '2', icon: FiTrendingUp, color: 'text-amber-500' },
        ].map(stat => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="card">
              <div className="flex items-center gap-2 text-sm text-surface-400 mb-1">
                <Icon className={`w-4 h-4 ${stat.color}`} />
                <span>{stat.label}</span>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          )
        })}
      </div>

      <div className="card">
        <div className="flex gap-2 mb-6">
          {[
            { key: 'todos', label: 'Todos' },
            { key: 'desempenho', label: 'Desempenho' },
            { key: 'progresso', label: 'Progresso' },
            { key: 'uso', label: 'Uso' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                activeTab === tab.key
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                  : 'hover:bg-surface-100 dark:hover:bg-surface-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {reports.map(report => (
            <div key={report.id} className="flex items-center justify-between p-4 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-surface-100 dark:bg-surface-800">
                  <FiFileText className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <p className="font-medium text-sm">{report.title}</p>
                  <div className="flex items-center gap-3 text-xs text-surface-400 mt-0.5">
                    <span className="flex items-center gap-1"><FiCalendar className="w-3 h-3" /> {report.date}</span>
                    <span>{report.pages} páginas</span>
                    <span>{report.size}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => toast.success('Download iniciado!')} className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400 hover:text-primary-500">
                <FiDownload className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
