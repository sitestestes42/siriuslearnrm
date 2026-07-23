import './styles/globals.css'
import { Providers } from './providers'

export const metadata = {
  title: 'SiriusLearn 2.0 - Sua Plataforma de Estudos Inteligente',
  description: 'Plataforma completa de estudos com IA generativa, análise de dados e ferramentas educacionais.',
  keywords: ['educação', 'IA', 'estudos', 'aprendizado', 'SiriusLearn'],
  authors: [{ name: 'SiriusLearn' }],
  openGraph: {
    title: 'SiriusLearn 2.0',
    description: 'Sua Plataforma de Estudos Inteligente',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
