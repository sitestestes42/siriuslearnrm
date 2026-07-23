'use client'

import { useState } from 'react'
import { FiLayers, FiPlus, FiTrash2, FiRotateCw, FiCheck, FiX } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function FlashcardsPage() {
  const [decks, setDecks] = useState([
    {
      id: 1, name: 'Matemática - Funções', cards: [
        { id: 1, front: 'O que é uma função?', back: 'Relação entre dois conjuntos onde cada elemento do domínio se relaciona com um único elemento do contradomínio.' },
        { id: 2, front: 'O que é domínio?', back: 'Conjunto de todos os valores de entrada possíveis de uma função.' },
      ],
    },
    {
      id: 2, name: 'Português - Verbos', cards: [
        { id: 3, front: 'O que são verbos regulares?', back: 'Verbos que seguem o paradigma de conjugação da língua.' },
      ],
    },
  ])
  const [activeDeck, setActiveDeck] = useState(null)
  const [currentCard, setCurrentCard] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [showCreateDeck, setShowCreateDeck] = useState(false)
  const [newDeckName, setNewDeckName] = useState('')
  const [newCardFront, setNewCardFront] = useState('')
  const [newCardBack, setNewCardBack] = useState('')

  function createDeck() {
    if (!newDeckName.trim()) return
    const deck = {
      id: Date.now(),
      name: newDeckName,
      cards: [],
    }
    setDecks(prev => [...prev, deck])
    setNewDeckName('')
    setShowCreateDeck(false)
    toast.success('Deck criado!')
  }

  function addCard() {
    if (!newCardFront.trim() || !newCardBack.trim()) return
    setDecks(prev => prev.map(d => {
      if (d.id === activeDeck?.id) {
        return { ...d, cards: [...d.cards, { id: Date.now(), front: newCardFront, back: newCardBack }] }
      }
      return d
    }))
    setNewCardFront('')
    setNewCardBack('')
    toast.success('Card adicionado!')
  }

  function deleteDeck(id) {
    setDecks(prev => prev.filter(d => d.id !== id))
    if (activeDeck?.id === id) setActiveDeck(null)
    toast.success('Deck removido')
  }

  function nextCard() {
    if (activeDeck && currentCard < activeDeck.cards.length - 1) {
      setCurrentCard(prev => prev + 1)
      setIsFlipped(false)
    }
  }

  function prevCard() {
    if (currentCard > 0) {
      setCurrentCard(prev => prev - 1)
      setIsFlipped(false)
    }
  }

  if (activeDeck) {
    const card = activeDeck.cards[currentCard]
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{activeDeck.name}</h2>
            <p className="text-surface-500 text-sm">Card {currentCard + 1} de {activeDeck.cards.length}</p>
          </div>
          <button onClick={() => { setActiveDeck(null); setCurrentCard(0); setIsFlipped(false) }} className="btn-secondary">
            Voltar
          </button>
        </div>

        {card ? (
          <>
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="card min-h-[300px] flex items-center justify-center cursor-pointer hover:border-primary-500/50 transition-all"
            >
              <div className="text-center">
                <p className="text-xs text-surface-400 mb-4 uppercase tracking-wider">
                  {isFlipped ? 'Resposta' : 'Pergunta'}
                </p>
                <p className="text-xl font-medium leading-relaxed">{isFlipped ? card.back : card.front}</p>
                <p className="text-xs text-surface-400 mt-6">Clique para virar</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button onClick={prevCard} disabled={currentCard === 0} className="btn-secondary">Anterior</button>
              <div className="flex gap-2">
                <button onClick={() => { nextCard(); toast.success('Anotado!') }} className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 hover:bg-green-200 dark:hover:bg-green-900/50">
                  <FiCheck className="w-5 h-5" />
                </button>
                <button onClick={nextCard} className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 hover:bg-red-200 dark:hover:bg-red-900/50">
                  <FiX className="w-5 h-5" />
                </button>
              </div>
              <button onClick={nextCard} disabled={currentCard >= activeDeck.cards.length - 1} className="btn-secondary">Próximo</button>
            </div>
          </>
        ) : (
          <div className="card text-center py-12">
            <p className="text-surface-500">Nenhum card neste deck</p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Flashcards</h2>
          <p className="text-surface-500 mt-1">Crie e estude com flashcards inteligentes</p>
        </div>
        <button onClick={() => setShowCreateDeck(true)} className="btn-primary">
          <FiPlus className="w-4 h-4 mr-1" /> Novo Deck
        </button>
      </div>

      {showCreateDeck && (
        <div className="card">
          <h3 className="font-semibold mb-3">Criar Novo Deck</h3>
          <div className="flex gap-2">
            <input type="text" value={newDeckName} onChange={e => setNewDeckName(e.target.value)} placeholder="Nome do deck" className="input-field flex-1" />
            <button onClick={createDeck} className="btn-primary">Criar</button>
            <button onClick={() => setShowCreateDeck(false)} className="btn-secondary">Cancelar</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {decks.map(deck => (
          <div key={deck.id} className="card-hover" onClick={() => setActiveDeck(deck)}>
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 text-white">
                <FiLayers className="w-5 h-5" />
              </div>
              <button onClick={e => { e.stopPropagation(); deleteDeck(deck.id) }} className="p-1.5 rounded hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400 hover:text-red-500">
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-semibold mb-1">{deck.name}</h3>
            <p className="text-sm text-surface-400">{deck.cards.length} cards</p>
          </div>
        ))}
      </div>
    </div>
  )
}
