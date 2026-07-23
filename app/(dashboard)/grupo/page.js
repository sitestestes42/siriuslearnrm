'use client'

import { useState } from 'react'
import { FiUsers, FiPlus, FiMessageSquare, FiCalendar, FiUserPlus } from 'react-icons/fi'
import toast from 'react-hot-toast'

const initialGroups = [
  { id: 1, name: 'Matemática Avançada', members: 8, active: true, lastActivity: '2 min atrás' },
  { id: 2, name: 'Literatura Brasileira', members: 5, active: true, lastActivity: '1 hora atrás' },
  { id: 3, name: 'Física Quântica', members: 12, active: false, lastActivity: '2 dias atrás' },
]

export default function GrupoPage() {
  const [groups, setGroups] = useState(initialGroups)
  const [showCreate, setShowCreate] = useState(false)
  const [newGroup, setNewGroup] = useState({ name: '', description: '' })
  const [activeChat, setActiveChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [chatInput, setChatInput] = useState('')

  function createGroup() {
    if (!newGroup.name.trim()) return
    setGroups(prev => [...prev, { id: Date.now(), name: newGroup.name, members: 1, active: true, lastActivity: 'agora' }])
    setNewGroup({ name: '', description: '' })
    setShowCreate(false)
    toast.success('Grupo criado!')
  }

  function sendMessage() {
    if (!chatInput.trim()) return
    setMessages(prev => [...prev, { id: Date.now(), text: chatInput, sender: 'Você', time: 'agora' }])
    setChatInput('')
  }

  if (activeChat) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => setActiveChat(null)} className="btn-ghost p-2">&larr; Voltar</button>
          <div>
            <h2 className="text-xl font-bold">{activeChat.name}</h2>
            <p className="text-xs text-surface-400">{activeChat.members} membros</p>
          </div>
        </div>

        <div className="card min-h-[400px] flex flex-col">
          <div className="flex-1 space-y-3 mb-4 overflow-y-auto max-h-[400px]">
            {messages.length === 0 && (
              <p className="text-center text-surface-400 py-12">Nenhuma mensagem ainda. Seja o primeiro!</p>
            )}
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === 'Você' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-3 rounded-lg ${
                  msg.sender === 'Você' ? 'bg-primary-600 text-white rounded-tr-sm' : 'bg-surface-100 dark:bg-surface-800 rounded-tl-sm'
                }`}>
                  <p className="text-xs font-medium mb-1 opacity-70">{msg.sender}</p>
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 pt-3 border-t border-surface-200 dark:border-surface-700">
            <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Digite sua mensagem..." className="input-field flex-1" />
            <button onClick={sendMessage} className="btn-primary">Enviar</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Grupos de Estudo</h2>
          <p className="text-surface-500 mt-1">Estude em grupo, compartilhe conhecimento e colabore</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary">
          <FiPlus className="w-4 h-4 mr-1" /> Novo Grupo
        </button>
      </div>

      {showCreate && (
        <div className="card">
          <h3 className="font-semibold mb-3">Criar Grupo</h3>
          <div className="space-y-3">
            <input type="text" value={newGroup.name} onChange={e => setNewGroup(prev => ({ ...prev, name: e.target.value }))} placeholder="Nome do grupo" className="input-field" />
            <input type="text" value={newGroup.description} onChange={e => setNewGroup(prev => ({ ...prev, description: e.target.value }))} placeholder="Descrição (opcional)" className="input-field" />
            <div className="flex gap-2">
              <button onClick={createGroup} className="btn-primary">Criar</button>
              <button onClick={() => setShowCreate(false)} className="btn-secondary">Cancelar</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {groups.map(group => (
          <div
            key={group.id}
            onClick={() => setActiveChat(group)}
            className="card-hover"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 text-white">
                  <FiUsers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{group.name}</h3>
                  <p className="text-xs text-surface-400">{group.members} membros</p>
                </div>
              </div>
              {group.active && <span className="w-2 h-2 rounded-full bg-green-500" />}
            </div>
            <div className="flex items-center justify-between text-xs text-surface-400">
              <span className="flex items-center gap-1"><FiMessageSquare className="w-3 h-3" /> {group.lastActivity}</span>
              <button className="flex items-center gap-1 text-primary-500 hover:text-primary-400">
                <FiUserPlus className="w-3 h-3" /> Entrar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
