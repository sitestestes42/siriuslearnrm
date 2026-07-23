export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  createdAt?: Date
}

export interface Chat {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export interface User {
  id: string
  email: string
  name?: string
  image?: string
}

export interface Session {
  user: User
  expires: string
}

export interface Tool {
  id: string
  name: string
  description: string
  icon: string
  path: string
  category: 'ia' | 'estudo' | 'analise' | 'config'
  isNew?: boolean
  isPro?: boolean
}

export interface FlashCard {
  id: string
  front: string
  back: string
  deckId: string
  difficulty?: 'easy' | 'medium' | 'hard'
}

export interface Deck {
  id: string
  name: string
  description?: string
  cards: FlashCard[]
  createdAt: Date
}

export interface AnalysisResult {
  id: string
  type: 'text' | 'file' | 'url'
  content: string
  summary?: string
  insights?: string[]
  sentiment?: string
  keywords?: string[]
  createdAt: Date
}

export interface ResearchResult {
  id: string
  query: string
  summary: string
  sources: string[]
  keyPoints: string[]
  relatedTopics: string[]
  createdAt: Date
}
