'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import {
  FiMessageSquare,
  FiSearch,
  FiImage,
  FiVideo,
  FiBarChart2,
  FiShield,
  FiBookOpen,
  FiLayers,
  FiEdit3,
  FiTrendingUp,
  FiUsers,
  FiMonitor,
  FiFileText,
  FiArrowRight,
  FiCpu,
  FiClock,
  FiActivity,
} from 'react-icons/fi'

const tools = [
  { name: 'Chat IA', description: 'Converse com IA para tirar dúvidas', icon: FiMessageSquare, path: '/chat', color: 'from-primary-500 to-purple-600', stats: '1.2k mensagens' },
  { name: 'Pesquisador', description: 'Pesquise e resuma conteúdos', icon: FiSearch, path: '/researcher', color: 'from-blue-500 to-cyan-600', stats: '350 pesquisas' },
  { name: 'Imagens', description: 'Gere imagens com IA', icon: FiImage, path: '/images', color: 'from-pink-500 to-rose-600', stats: '180 imagens' },
  { name: 'Vídeo', description: 'Resuma vídeos do YouTube', icon: FiVideo, path: '/video', color: 'from-red-500 to-orange-600', stats: '95 vídeos' },
  { name: 'Análise', description: 'Analise dados e documentos', icon: FiBarChart2, path: '/analysis', color: 'from-emerald-500 to-teal-600', stats: '42 análises' },
  { name: 'Auditoria', description: 'Audite tokens e consumo', icon: FiShield, path: '/audit', color: 'from-violet-500 to-purple-600', stats: 'Novo!', isNew: true },
  { name: 'Plano de Estudo', description: 'Crie planos personalizados', icon: FiBookOpen, path: '/estudo', color: 'from-amber-500 to-yellow-600', stats: '12 planos' },
  { name: 'Flashcards', description: 'Estude com flashcards', icon: FiLayers, path: '/flashcards', color: 'from-indigo-500 to-blue-600', stats: '240 cards' },
  { name: 'Redação', description: 'Corrija e otimize redações', icon: FiEdit3, path: '/redacao', color: 'from-green-500 to-emerald-600', stats: '28 redações' },
  { name: 'Vestibulinho', description: 'Simulados e preparação', icon: FiTrendingUp, path: '/vestibulinho', color: 'from-orange-500 to-red-600', stats: '8 simulados' },
  { name: 'Grupo', description: 'Estude em grupo', icon: FiUsers, path: '/grupo', color: 'from-sky-500 to-blue-600', stats: '3 grupos' },
  { name: 'Aulas', description: 'Aulas e videoaulas', icon: FiMonitor, path: '/aulas', color: 'from-teal-500 to-cyan-600', stats: '15 aulas' },
]

const quickStats = [
  { label: 'Mensagens enviadas', value: '1.247', icon: FiMessageSquare, color: 'text-primary-500' },
  { label: 'Documentos analisados', value: '89', icon: FiFileText, color: 'text-emerald-500' },
  { label: 'Dias de estudo', value: '45', icon: FiActivity, color: 'text-amber-500' },
  { label: 'Horas economizadas', value: '128', icon: FiClock, color: 'text-violet-500' },
]

export default function DashboardPage() {
  const { data: session } = useSession()

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold">
          Bem-vindo, {session?.user?.name?.split(' ')[0] || 'Estudante'}!
        </h2>
        <p className="text-surface-500 mt-1">O que você quer estudar hoje?</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickStats.map(stat => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="card">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-surface-100 dark:bg-surface-800 ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-surface-500">{stat.label}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Ferramentas</h3>
          <span className="text-xs text-surface-400">{tools.length} ferramentas</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tools.map(tool => {
            const Icon = tool.icon
            return (
              <Link key={tool.path} href={tool.path}>
                <div className="card-hover group relative">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2.5 rounded-lg bg-gradient-to-br ${tool.color} text-white`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {tool.isNew && (
                      <span className="badge-primary text-[10px]">NOVO</span>
                    )}
                  </div>
                  <h4 className="font-semibold mb-1">{tool.name}</h4>
                  <p className="text-sm text-surface-500 line-clamp-2">{tool.description}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-surface-100 dark:border-surface-800">
                    <span className="text-xs text-surface-400">{tool.stats}</span>
                    <FiArrowRight className="w-4 h-4 text-surface-400 group-hover:text-primary-500 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
