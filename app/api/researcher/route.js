import { NextResponse } from 'next/server'

const GROQ_API_KEY = process.env.GROQ_API_KEY

export async function POST(req) {
  try {
    const { query } = await req.json()

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 })
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama3-70b-8192',
        messages: [
          {
            role: 'system',
            content: `Você é um pesquisador acadêmico. Responda em português.

Retorne um JSON válido com esta estrutura exata:
{
  "summary": "resumo detalhado da pesquisa",
  "keyPoints": ["ponto 1", "ponto 2"],
  "sources": [{"title": "titulo", "url": "url"}],
  "relatedTopics": ["tópico 1", "tópico 2"]
}`,
          },
          { role: 'user', content: `Pesquise sobre: ${query}` },
        ],
        temperature: 0.3,
        max_tokens: 4096,
      }),
    })

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content || ''

    let result
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      result = jsonMatch ? JSON.parse(jsonMatch[0]) : { summary: content, keyPoints: [], sources: [], relatedTopics: [] }
    } catch {
      result = { summary: content, keyPoints: [], sources: [], relatedTopics: [] }
    }

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
