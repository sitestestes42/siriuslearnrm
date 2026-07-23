'use client'

import { useState } from 'react'
import { FiBookOpen, FiCalendar, FiTarget, FiClock, FiPlus, FiTrash2 } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function EstudoPage() {
  const [subjects, setSubjects] = useState([
    { name: 'Matemática', hours: 4, progress: 60, color: 'from-blue-500 to-blue-600' },
    { name: 'Português', hours: 3, progress: 45, color: 'from-green-500 to-green-600' },
    { name: 'História', hours: 2, progress: 30, color: 'from-amber-500 to-amber-600' },
    { name: 'Física', hours: 3, progress: 20, color: 'from-red-500 to-red-600' },
  ])
  const [newSubject, setNewSubject] = useState({ name: '', hours: '' })

  const totalHours = subjects.reduce((acc, s) => acc + s.hours, 0)
  const avgProgress = Math.round(subjects.reduce((acc, s) => acc + s.progress, 0) / subjects.length)

  function addSubject() {
    if (!newSubject.name || !newSubject.hours) return
    setSubjects(prev => [...prev, {
      name: newSubject.name,
      hours: parseInt(newSubject.hours),
      progress: 0,
      color: 'from-primary-500 to-primary-600',
    }])
    setNewSubject({ name: '', hours: '' })
    toast.success('Matéria adicionada!')
  }

  function removeSubject(name) {
    setSubjects(prev => prev.filter(s => s.name !== name))
    toast.success('Matéria removida')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Plano de Estudo</h2>
        <p className="text-surface-500 mt-1">Organize suas matérias e acompanhe seu progresso</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center gap-2 text-surface-400 text-sm mb-1">
            <FiBookOpen className="w-4 h-4" />
            <span>Matérias</span>
          </div>
          <p className="text-2xl font-bold">{subjects.length}</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-surface-400 text-sm mb-1">
            <FiClock className="w-4 h-4" />
            <span>Horas/Semana</span>
          </div>
          <p className="text-2xl font-bold">{totalHours}h</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-surface-400 text-sm mb-1">
            <FiTarget className="w-4 h-4" />
            <span>Progresso Médio</span>
          </div>
          <p className="text-2xl font-bold">{avgProgress}%</p>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-4">Suas Matérias</h3>
        <div className="space-y-3">
          {subjects.map(subject => (
            <div key={subject.name} className="p-4 rounded-lg bg-surface-50 dark:bg-surface-800">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-8 rounded-full bg-gradient-to-b ${subject.color}`} />
                  <div>
                    <p className="font-medium">{subject.name}</p>
                    <p className="text-xs text-surface-400">{subject.hours}h/semana</p>
                  </div>
                </div>
                <button onClick={() => removeSubject(subject.name)} className="p-1.5 rounded hover:bg-surface-200 dark:hover:bg-surface-700 text-surface-400 hover:text-red-500">
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${subject.color} transition-all duration-500`}
                  style={{ width: `${subject.progress}%` }}
                />
              </div>
              <p className="text-xs text-surface-400 mt-1">{subject.progress}% concluído</p>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-surface-200 dark:border-surface-700">
          <h4 className="text-sm font-medium mb-3">Adicionar Matéria</h4>
          <div className="flex gap-2">
            <input
              type="text"
              value={newSubject.name}
              onChange={e => setNewSubject(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Nome da matéria"
              className="input-field flex-1"
            />
            <input
              type="number"
              value={newSubject.hours}
              onChange={e => setNewSubject(prev => ({ ...prev, hours: e.target.value }))}
              placeholder="Horas"
              className="input-field w-20"
            />
            <button onClick={addSubject} className="btn-primary">
              <FiPlus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
