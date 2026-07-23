'use client'

import Chat from '@/app/components/ui/Chat'

export default function ChatPage() {
  return (
    <div className="h-[calc(100vh-5rem)] -m-6">
      <Chat
        title="Assistente SiriusLearn"
        placeholder="Digite sua dúvida sobre qualquer assunto..."
      />
    </div>
  )
}
