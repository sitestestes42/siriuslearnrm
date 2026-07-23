'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useTheme } from '@/app/contexts/ThemeContext'
import {
  FiHome,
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
  FiSettings,
  FiChevronLeft,
  FiChevronRight,
  FiLogOut,
  FiSun,
  FiMoon,
  FiStar,
} from 'react-icons/fi'
import { signOut } from 'next-auth/react'
import toast from 'react-hot-toast'

const menuItems = [
  {
    category: 'Principal',
    items: [
      { name: 'Dashboard', icon: FiHome, path: '/' },
      { name: 'Chat IA', icon: FiMessageSquare, path: '/chat' },
    ],
  },
  {
    category: 'Ferramentas IA',
    items: [
      { name: 'Pesquisador', icon: FiSearch, path: '/researcher' },
      { name: 'Imagens', icon: FiImage, path: '/images' },
      { name: 'Vídeo', icon: FiVideo, path: '/video' },
      { name: 'Análise', icon: FiBarChart2, path: '/analysis' },
      { name: 'Auditoria', icon: FiShield, path: '/audit', isNew: true },
    ],
  },
  {
    category: 'Estudos',
    items: [
      { name: 'Plano de Estudo', icon: FiBookOpen, path: '/estudo' },
      { name: 'Flashcards', icon: FiLayers, path: '/flashcards' },
      { name: 'Redação', icon: FiEdit3, path: '/redacao' },
      { name: 'Vestibulinho', icon: FiTrendingUp, path: '/vestibulinho' },
    ],
  },
  {
    category: 'Social',
    items: [
      { name: 'Grupo', icon: FiUsers, path: '/grupo' },
      { name: 'Aulas', icon: FiMonitor, path: '/aulas' },
    ],
  },
  {
    category: 'Sistema',
    items: [
      { name: 'Relatórios', icon: FiFileText, path: '/relatorios' },
      { name: 'Configurações', icon: FiSettings, path: '/configuracoes' },
    ],
  },
]

export default function Sidebar({ isCollapsed, setIsCollapsed }) {
  const pathname = usePathname()
  const { data: session } = useSession()
  const { theme, toggleTheme } = useTheme()

  async function handleLogout() {
    await signOut({ callbackUrl: '/login' })
    toast.success('Sessão encerrada')
  }

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white dark:bg-surface-900 border-r border-surface-200 dark:border-surface-700 z-30 transition-all duration-300 flex flex-col ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex items-center gap-3 p-4 border-b border-surface-200 dark:border-surface-700">
        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-bold text-white">S</span>
        </div>
        {!isCollapsed && (
          <span className="font-bold text-lg gradient-text">SiriusLearn</span>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-custom p-3 space-y-4">
        {menuItems.map(group => (
          <div key={group.category}>
            {!isCollapsed && (
              <p className="text-xs font-semibold uppercase tracking-wider text-surface-400 px-2 mb-2">
                {group.category}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map(item => {
                const Icon = item.icon
                const isActive = pathname === item.path
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-colors relative group ${
                      isActive
                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                        : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-100'
                    }`}
                    title={isCollapsed ? item.name : undefined}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && <span>{item.name}</span>}
                    {item.isNew && !isCollapsed && (
                      <span className="ml-auto badge-primary text-[10px] px-1.5 py-0.5">NOVO</span>
                    )}
                    {isCollapsed && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-surface-900 text-white text-xs rounded whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                        {item.name}
                      </div>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-surface-200 dark:border-surface-700 space-y-1">
        {!isCollapsed && session?.user && (
          <div className="flex items-center gap-3 px-2 py-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {session.user.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{session.user.name}</p>
              <p className="text-xs text-surface-400 truncate">{session.user.email}</p>
            </div>
          </div>
        )}

        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
          title={isCollapsed ? (theme === 'dark' ? 'Modo claro' : 'Modo escuro') : undefined}
        >
          {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
          {!isCollapsed && <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}</span>}
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          title={isCollapsed ? 'Sair' : undefined}
        >
          <FiLogOut className="w-5 h-5" />
          {!isCollapsed && <span>Sair</span>}
        </button>
      </div>

      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-1/2 w-6 h-6 rounded-full bg-surface-200 dark:bg-surface-700 flex items-center justify-center text-surface-500 hover:text-surface-700 transition-colors"
      >
        {isCollapsed ? <FiChevronRight className="w-3 h-3" /> : <FiChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  )
}
