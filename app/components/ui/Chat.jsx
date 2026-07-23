'use client'

import { useState, useRef, useEffect } from 'react'
import { useChat } from '@/app/hooks/useChat'
import { FiSend, FiStopCircle, FiTrash2, FiUser, FiCpu, FiCopy, FiCheck } from 'react-icons/fi'
import ReactMarkdown from 'react-markdown'
import toast from 'react-hot-toast'

export default function Chat({ endpoint = '/api/groq', placeholder = 'Digite sua mensagem...', title }) {
  const { messages, isLoading, error, sendMessage, stopGeneration, clearMessages } = useChat()
  const [input, setInput] = useState('')
  const [copiedId, setCopiedId] = useState(null)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    const message = input
    setInput('')
    await sendMessage(message, endpoint)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  async function copyToClipboard(text, id) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      toast.success('Copiado!')
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      toast.error('Erro ao copiar')
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto scrollbar-custom p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4">
              <FiCpu className="w-8 h-8 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              {title || 'Como posso ajudar?'}
            </h3>
            <p className="text-surface-500 max-w-md">
              {placeholder}
            </p>
          </div>
        )}

        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                <FiCpu className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              </div>
            )}

            <div
              className={`group relative max-w-[80%] ${
                msg.role === 'user'
                  ? 'bg-primary-600 text-white rounded-2xl rounded-tr-sm px-4 py-3'
                  : 'bg-surface-100 dark:bg-surface-800 rounded-2xl rounded-tl-sm px-4 py-3'
              }`}
            >
              {msg.role === 'assistant' ? (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  {msg.content || (
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  )}
                </div>
              ) : (
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              )}

              {msg.content && (
                <button
                  onClick={() => copyToClipboard(msg.content, msg.id)}
                  className="absolute -bottom-6 right-0 p-1 rounded text-surface-400 hover:text-surface-600 dark:hover:text-surface-300 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {copiedId === msg.id ? <FiCheck className="w-3.5 h-3.5 text-green-500" /> : <FiCopy className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-surface-200 dark:bg-surface-700 flex items-center justify-center flex-shrink-0 mt-1">
                <FiUser className="w-4 h-4 text-surface-500" />
              </div>
            )}
          </div>
        ))}

        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm">
            <span>Erro: {error}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-surface-200 dark:border-surface-700 p-4">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              rows={1}
              className="input-field resize-none pr-12 py-3 min-h-[48px] max-h-[200px]"
              style={{ height: 'auto' }}
              onInput={e => {
                e.target.style.height = 'auto'
                e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px'
              }}
            />
          </div>

          <div className="flex gap-1">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={clearMessages}
                className="p-3 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400 hover:text-red-500 transition-colors"
                title="Limpar conversa"
              >
                <FiTrash2 className="w-5 h-5" />
              </button>
            )}

            {isLoading ? (
              <button
                type="button"
                onClick={stopGeneration}
                className="p-3 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-colors"
                title="Parar geração"
              >
                <FiStopCircle className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Enviar"
              >
                <FiSend className="w-5 h-5" />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
