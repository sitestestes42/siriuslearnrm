# SiriusLearn 2.0

Plataforma completa de estudos com IA generativa, análise de dados e ferramentas educacionais.

## Tecnologias

- **Next.js 14** - Framework React com App Router
- **Tailwind CSS** - Estilização utilitária
- **NextAuth.js** - Autenticação (Google + Credenciais)
- **Supabase** - Banco de dados e autenticação
- **Groq** - IA generativa (LLaMA 3)
- **React Icons** - Ícones (Feather Icons)
- **React Hot Toast** - Notificações
- **SWR** - Data fetching
- **Recharts** - Gráficos

## Funcionalidades

- **Chat IA** - Assistente educacional com streaming
- **Pesquisador** - Pesquisa acadêmica automatizada
- **Gerador de Imagens** - Criação de imagens com IA
- **Resumidor de Vídeo** - Resumo de vídeos do YouTube
- **Análise de Dados** - Análise de textos e documentos
- **Auditoria de Tokens** - Monitoramento de uso
- **Plano de Estudo** - Organização de matérias
- **Flashcards** - Estudo com cartões de memória
- **Corretor de Redação** - Correção por competências
- **Vestibulinho** - Simulados estilo ETEC
- **Grupos** - Estudo colaborativo
- **Aulas** - Cursos e videoaulas
- **Relatórios** - Dashboard de desempenho
- **Tema Escuro/Claro** - Alternância de tema

## Estrutura do Projeto

```
src/
  app/
    (auth)/login/     # Tela de login
    (dashboard)/       # Páginas protegidas
    api/               # Rotas de API
    components/
      ui/              # Componentes de interface
      tools/           # Componentes das ferramentas
    contexts/          # Contextos React
    hooks/             # Custom hooks
    lib/               # Configurações (Supabase, Auth)
    styles/            # Estilos globais
    types/             # Tipos TypeScript
```

## Como Executar

1. Clone o repositório:
```bash
git clone https://github.com/sitestestes42/siriuslearnrm.git
cd siriuslearnrm
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.local.example .env.local
```

Preencha as variáveis no `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Credenciais do Supabase
- `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET` - OAuth do Google (opcional)
- `NEXTAUTH_SECRET` - Segredo para JWT
- `GROQ_API_KEY` - Chave da API Groq

4. Execute em desenvolvimento:
```bash
npm run dev
```

5. Acesse http://localhost:3000

## Deploy

O projeto está otimizado para deploy na Vercel:

```bash
npm run build
```

## Licença

MIT
