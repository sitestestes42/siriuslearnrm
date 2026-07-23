'use client'

import { useState } from 'react'
import { FiMonitor, FiPlay, FiClock, FiBookOpen, FiFilter } from 'react-icons/fi'
import toast from 'react-hot-toast'

const courses = [
  { id: 1, title: 'Matemática Básica', lessons: 12, duration: '8h', level: 'Iniciante', image: '📐', color: 'from-blue-500 to-blue-600' },
  { id: 2, title: 'Gramática Essencial', lessons: 8, duration: '6h', level: 'Intermediário', image: '📝', color: 'from-green-500 to-green-600' },
  { id: 3, title: 'História do Brasil', lessons: 15, duration: '12h', level: 'Avançado', image: '📜', color: 'from-amber-500 to-amber-600' },
  { id: 4, title: 'Física Mecânica', lessons: 10, duration: '7h', level: 'Intermediário', image: '⚡', color: 'from-red-500 to-red-600' },
  { id: 5, title: 'Química Orgânica', lessons: 14, duration: '10h', level: 'Avançado', image: '🧪', color: 'from-purple-500 to-purple-600' },
  { id: 6, title: 'Redação ENEM', lessons: 6, duration: '4h', level: 'Iniciante', image: '✍️', color: 'from-pink-500 to-pink-600' },
]

export default function AulasPage() {
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [enrolledCourses, setEnrolledCourses] = useState([1])

  function toggleEnroll(courseId) {
    if (enrolledCourses.includes(courseId)) {
      toast.success('Removido da sua lista')
      return
    }
    setEnrolledCourses(prev => [...prev, courseId])
    toast.success('Matriculado com sucesso!')
  }

  const filtered = selectedLevel === 'all' ? courses : courses.filter(c => c.level === selectedLevel)

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Aulas</h2>
          <p className="text-surface-500 mt-1">Cursos e videoaulas organizados por matéria</p>
        </div>
        <div className="flex items-center gap-2">
          <FiFilter className="w-4 h-4 text-surface-400" />
          {['all', 'Iniciante', 'Intermediário', 'Avançado'].map(level => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                selectedLevel === level
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                  : 'hover:bg-surface-100 dark:hover:bg-surface-800'
              }`}
            >
              {level === 'all' ? 'Todas' : level}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(course => {
          const isEnrolled = enrolledCourses.includes(course.id)
          return (
            <div key={course.id} className="card-hover">
              <div className={`w-full h-32 rounded-lg bg-gradient-to-br ${course.color} flex items-center justify-center text-4xl mb-4`}>
                <span>{course.image}</span>
              </div>
              <h3 className="font-semibold mb-2">{course.title}</h3>
              <div className="flex items-center gap-3 text-xs text-surface-400 mb-3">
                <span className="flex items-center gap-1"><FiBookOpen className="w-3 h-3" /> {course.lessons} aulas</span>
                <span className="flex items-center gap-1"><FiClock className="w-3 h-3" /> {course.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="badge-primary text-xs">{course.level}</span>
                <button
                  onClick={() => toggleEnroll(course.id)}
                  className={`flex items-center gap-1 text-sm font-medium ${
                    isEnrolled ? 'text-green-500 hover:text-green-400' : 'text-primary-500 hover:text-primary-400'
                  }`}
                >
                  <FiPlay className="w-4 h-4" />
                  {isEnrolled ? 'Matriculado' : 'Matricular'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
