'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useTheme } from '@/app/contexts/ThemeContext'
import { FiUser, FiBell, FiLock, FiGlobe, FiSave, FiSun, FiMoon, FiMail, FiSmartphone } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ConfiguracoesPage() {
  const { data: session } = useSession()
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('conta')
  const [name, setName] = useState(session?.user?.name || '')
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [language, setLanguage] = useState('pt-BR')

  const tabs = [
    { key: 'conta', label: 'Conta', icon: FiUser },
    { key: 'notificacoes', label: 'Notificações', icon: FiBell },
    { key: 'seguranca', label: 'Segurança', icon: FiLock },
    { key: 'preferencias', label: 'Preferências', icon: FiGlobe },
  ]

  function handleSave() {
    toast.success('Configurações salvas!')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Configurações</h2>
        <p className="text-surface-500 mt-1">Gerencie suas preferências da plataforma</p>
      </div>

      <div className="flex gap-2 mb-6">
        {tabs.map(tab => {
          const Icon = tab.icon
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                activeTab === tab.key
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                  : 'hover:bg-surface-100 dark:hover:bg-surface-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="card">
        {activeTab === 'conta' && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-surface-200 dark:border-surface-700">
              <div className="w-16 h-16 rounded-full bg-primary-600 flex items-center justify-center text-2xl font-bold text-white">
                {session?.user?.name?.charAt(0) || 'U'}
              </div>
              <div>
                <h3 className="font-semibold text-lg">{session?.user?.name}</h3>
                <p className="text-sm text-surface-400">{session?.user?.email}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Nome</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input type="email" value={session?.user?.email || ''} disabled className="input-field opacity-60" />
            </div>
            <button onClick={handleSave} className="btn-primary"><FiSave className="w-4 h-4 mr-1" /> Salvar Alterações</button>
          </div>
        )}

        {activeTab === 'notificacoes' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-lg bg-surface-50 dark:bg-surface-800">
              <div className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="font-medium">Notificações por Email</p>
                  <p className="text-sm text-surface-400">Receba atualizações por email</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={emailNotifications} onChange={() => setEmailNotifications(!emailNotifications)} className="sr-only peer" />
                <div className="w-11 h-6 bg-surface-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-surface-600 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-surface-600 peer-checked:bg-primary-600" />
              </label>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-surface-50 dark:bg-surface-800">
              <div className="flex items-center gap-3">
                <FiSmartphone className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="font-medium">Notificações Push</p>
                  <p className="text-sm text-surface-400">Notificações no navegador</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={pushNotifications} onChange={() => setPushNotifications(!pushNotifications)} className="sr-only peer" />
                <div className="w-11 h-6 bg-surface-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-surface-600 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-surface-600 peer-checked:bg-primary-600" />
              </label>
            </div>
          </div>
        )}

        {activeTab === 'seguranca' && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1.5">Nova Senha</label>
              <input type="password" placeholder="••••••••" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Confirmar Nova Senha</label>
              <input type="password" placeholder="••••••••" className="input-field" />
            </div>
            <button onClick={handleSave} className="btn-primary">Atualizar Senha</button>
          </div>
        )}

        {activeTab === 'preferencias' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-lg bg-surface-50 dark:bg-surface-800">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? <FiMoon className="w-5 h-5 text-primary-500" /> : <FiSun className="w-5 h-5 text-primary-500" />}
                <div>
                  <p className="font-medium">Tema</p>
                  <p className="text-sm text-surface-400">{theme === 'dark' ? 'Escuro' : 'Claro'}</p>
                </div>
              </div>
              <button onClick={toggleTheme} className="btn-secondary text-sm">
                {theme === 'dark' ? 'Mudar para Claro' : 'Mudar para Escuro'}
              </button>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Idioma</label>
              <select value={language} onChange={e => setLanguage(e.target.value)} className="input-field">
                <option value="pt-BR">Português (Brasil)</option>
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
