'use client'

import { useState } from 'react'
import { FiShield, FiBarChart2, FiTrendingUp, FiCalendar, FiRefreshCw, FiDownload } from 'react-icons/fi'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
} from 'recharts'
import toast from 'react-hot-toast'

const usageData = [
  { name: 'Seg', tokens: 1200 },
  { name: 'Ter', tokens: 3400 },
  { name: 'Qua', tokens: 2800 },
  { name: 'Qui', tokens: 5100 },
  { name: 'Sex', tokens: 4300 },
  { name: 'Sáb', tokens: 1800 },
  { name: 'Dom', tokens: 900 },
]

const modelData = [
  { name: 'Groq LLAMA', value: 45 },
  { name: 'Groq MIXTRAL', value: 30 },
  { name: 'Image Gen', value: 15 },
  { name: 'Analysis', value: 10 },
]

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6']

const recentActivity = [
  { action: 'Chat IA - Pergunta sobre Python', tokens: 450, date: '2024-01-15 14:32', type: 'chat' },
  { action: 'Geração de Imagem - Paisagem', tokens: 1200, date: '2024-01-15 13:15', type: 'image' },
  { action: 'Análise de Documento PDF', tokens: 3400, date: '2024-01-15 11:45', type: 'analysis' },
  { action: 'Resumo de Vídeo YouTube', tokens: 2800, date: '2024-01-14 22:10', type: 'video' },
  { action: 'Pesquisa Acadêmica', tokens: 5600, date: '2024-01-14 19:30', type: 'research' },
]

export default function TokenAudit() {
  const [period, setPeriod] = useState('week')
  const totalTokens = usageData.reduce((acc, d) => acc + d.tokens, 0)
  const estimatedCost = (totalTokens * 0.00015).toFixed(2)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {['day', 'week', 'month'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                period === p
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                  : 'hover:bg-surface-100 dark:hover:bg-surface-800'
              }`}
            >
              {p === 'day' ? 'Dia' : p === 'week' ? 'Semana' : 'Mês'}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost text-sm" onClick={() => toast.success('Atualizado')}>
            <FiRefreshCw className="w-4 h-4" />
          </button>
          <button className="btn-ghost text-sm" onClick={() => toast.success('Exportado')}>
            <FiDownload className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center gap-2 text-surface-500 text-sm mb-1">
            <FiBarChart2 className="w-4 h-4" />
            <span>Total de Tokens</span>
          </div>
          <p className="text-2xl font-bold">{totalTokens.toLocaleString()}</p>
          <p className="text-xs text-surface-400 mt-1">Neste período</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-surface-500 text-sm mb-1">
            <FiTrendingUp className="w-4 h-4" />
            <span>Custo Estimado</span>
          </div>
          <p className="text-2xl font-bold">${estimatedCost}</p>
          <p className="text-xs text-surface-400 mt-1">USD</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-surface-500 text-sm mb-1">
            <FiCalendar className="w-4 h-4" />
            <span>Requisições</span>
          </div>
          <p className="text-2xl font-bold">47</p>
          <p className="text-xs text-surface-400 mt-1">Neste período</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-4">Uso Diário</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                />
                <Bar dataKey="tokens" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold mb-4">Distribuição por Modelo</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={modelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {modelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {modelData.map((model, i) => (
                <div key={model.name} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-surface-400">{model.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-4">Atividade Recente</h3>
        <div className="space-y-2">
          {recentActivity.map((activity, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <FiShield className="w-4 h-4 text-surface-400" />
                <div>
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-surface-400">{activity.date}</p>
                </div>
              </div>
              <span className="text-sm font-mono text-surface-500">{activity.tokens.toLocaleString()} tokens</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
