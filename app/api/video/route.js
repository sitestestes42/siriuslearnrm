import { NextResponse } from 'next/server'

const GROQ_API_KEY = process.env.GROQ_API_KEY

export async function POST(req) {
  try {
    const { url } = await req.json()

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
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
            content: `Você é um analista de vídeos educacionais. Responda em português.

Retorne um JSON válido com esta estrutura:
{
  "title": "título do vídeo",
  "duration": "duração estimada",
  "summary": "resumo detalhado do conteúdo",
  "keyPoints": ["ponto 1", "ponto 2"],
  "transcript": "transcrição simulada do conteúdo"
}`,
          },
          { role: 'user', content: `Analise e resuma o conteúdo deste vídeo: ${url}` },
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
      result = jsonMatch ? JSON.parse(jsonMatch[0]) : { title: '', duration: '', summary: content, keyPoints: [], transcript: '' }
    } catch {
      result = { title: '', duration: '', summary: content, keyPoints: [], transcript: '' }
    }

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
