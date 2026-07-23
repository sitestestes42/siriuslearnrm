'use client'

import { useState } from 'react'
import { FiTrendingUp, FiClock, FiCheckCircle, FiRefreshCw, FiAward } from 'react-icons/fi'
import toast from 'react-hot-toast'

const sampleQuestions = [
  {
    id: 1,
    subject: 'Matemática',
    question: 'Qual é o valor de x na equação 2x + 5 = 15?',
    options: ['x = 3', 'x = 5', 'x = 7', 'x = 10'],
    correct: 1,
  },
  {
    id: 2,
    subject: 'Português',
    question: 'Assinale a alternativa em que todas as palavras estão corretamente grafadas:',
    options: [
      'Excessão, paralisar, enxergar',
      'Exceção, paralizar, enxergar',
      'Exceção, paralisar, enxergar',
      'Excessão, paralizar, enxergar',
    ],
    correct: 2,
  },
  {
    id: 3,
    subject: 'História',
    question: 'Em que ano ocorreu a Proclamação da República no Brasil?',
    options: ['1822', '1889', '1930', '1964'],
    correct: 1,
  },
]

export default function VestibulinhoPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [answers, setAnswers] = useState({})

  function handleAnswer(index) {
    if (selectedAnswer !== null) return
    setSelectedAnswer(index)
    const isCorrect = index === sampleQuestions[currentQuestion].correct
    if (isCorrect) setScore(prev => prev + 1)
    setAnswers(prev => ({ ...prev, [currentQuestion]: index }))
  }

  function nextQuestion() {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
    } else {
      setShowResult(true)
    }
  }

  function restart() {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setAnswers({})
  }

  if (showResult) {
    const percentage = Math.round((score / sampleQuestions.length) * 100)
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="card text-center py-12">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
            <FiAward className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold gradient-text mb-2">Simulado Concluído!</h2>
          <p className="text-surface-500 mb-6">Veja seu desempenho abaixo</p>

          <div className="text-6xl font-bold mb-2">{percentage}%</div>
          <p className="text-surface-400 mb-8">{score} de {sampleQuestions.length} questões corretas</p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
              <p className="text-2xl font-bold text-green-600">{score}</p>
              <p className="text-xs text-green-600">Acertos</p>
            </div>
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20">
              <p className="text-2xl font-bold text-red-600">{sampleQuestions.length - score}</p>
              <p className="text-xs text-red-600">Erros</p>
            </div>
            <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20">
              <p className="text-2xl font-bold text-primary-600">{sampleQuestions.length}</p>
              <p className="text-xs text-primary-600">Total</p>
            </div>
          </div>

          <button onClick={restart} className="btn-primary">
            <FiRefreshCw className="w-4 h-4 mr-1" /> Tentar Novamente
          </button>
        </div>
      </div>
    )
  }

  const q = sampleQuestions[currentQuestion]

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Vestibulinho</h2>
          <p className="text-surface-500 mt-1">Simulados para vestibulinho ETEC e outros</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-surface-400">
          <FiCheckCircle className="w-4 h-4 text-green-500" />
          <span>{currentQuestion + 1}/{sampleQuestions.length}</span>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <span className="badge-primary">{q.subject}</span>
          <span className="text-xs text-surface-400">Questão {currentQuestion + 1}</span>
        </div>

        <h3 className="text-lg font-medium mb-6">{q.question}</h3>

        <div className="space-y-3">
          {q.options.map((option, i) => {
            let optionClass = 'border-surface-200 dark:border-surface-700 hover:border-primary-500/50 hover:bg-primary-50/50 dark:hover:bg-primary-900/10'
            if (selectedAnswer !== null) {
              if (i === q.correct) optionClass = 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
              else if (i === selectedAnswer) optionClass = 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
              else optionClass = 'border-surface-200 dark:border-surface-700 opacity-50'
            }
            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={`w-full text-left p-4 rounded-lg border transition-all ${optionClass}`}
              >
                <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                {option}
              </button>
            )
          })}
        </div>

        {selectedAnswer !== null && (
          <button onClick={nextQuestion} className="btn-primary w-full mt-6">
            {currentQuestion < sampleQuestions.length - 1 ? 'Próxima Questão' : 'Ver Resultado'}
          </button>
        )}
      </div>
    </div>
  )
}
