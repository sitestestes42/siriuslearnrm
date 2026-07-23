'use client'

import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useTheme } from '@/app/contexts/ThemeContext'
import { FiMenu, FiSun, FiMoon, FiBell, FiSearch } from 'react-icons/fi'

const pageTitles = {
  '/': 'Dashboard',
  '/chat': 'Chat IA',
  '/researcher': 'Pesquisador',
  '/images': 'Gerador de Imagens',
  '/video': 'Resumidor de Vídeo',
  '/analysis': 'Análise de Dados',
  '/audit': 'Auditoria de Tokens',
  '/estudo': 'Plano de Estudo',
  '/flashcards': 'Flashcards',
  '/redacao': 'Redação',
  '/vestibulinho': 'Vestibulinho',
  '/grupo': 'Grupo de Estudos',
  '/aulas': 'Aulas',
  '/relatorios': 'Relatórios',
  '/configuracoes': 'Configurações',
}

export default function Header({ onMenuToggle }) {
  const pathname = usePathname()
  const { data: session } = useSession()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-20 glass border-b border-surface-200 dark:border-surface-700">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-400 transition-colors lg:hidden"
          >
            <FiMenu className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">{pageTitles[pathname] || 'SiriusLearn'}</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input
              type="text"
              placeholder="Pesquisar..."
              className="w-64 pl-9 pr-4 py-2 text-sm bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-lg text-surface-900 dark:text-surface-100 placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-400 transition-colors"
          >
            {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
          </button>

          <button className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-400 transition-colors relative">
            <FiBell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full" />
          </button>

          {session?.user && (
            <div className="flex items-center gap-2 pl-3 border-l border-surface-200 dark:border-surface-700">
              <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-bold">
                {session.user.name?.charAt(0) || 'U'}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium leading-tight">{session.user.name}</p>
                <p className="text-xs text-surface-400">Online</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
