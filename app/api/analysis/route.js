import { NextResponse } from 'next/server'

const GROQ_API_KEY = process.env.GROQ_API_KEY

export async function POST(req) {
  try {
    const { content, type } = await req.json()

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 })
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
            content: `Você é um analista de dados especializado. Responda em português.

Retorne um JSON válido com esta estrutura:
{
  "summary": "resumo da análise",
  "insights": ["insight 1", "insight 2"],
  "sentiment": "positivo/negativo/neutro",
  "keywords": ["palavra1", "palavra2"],
  "metrics": {"score": 85, "confidence": 0.92}
}`,
          },
          {
            role: 'user',
            content: `Analise o seguinte conteúdo (tipo: ${type || 'text'}):\n\n${content}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 4096,
      }),
    })

    const data = await response.json()
    const analysisContent = data.choices?.[0]?.message?.content || ''

    let result
    try {
      const jsonMatch = analysisContent.match(/\{[\s\S]*\}/)
      result = jsonMatch ? JSON.parse(jsonMatch[0]) : {
        summary: analysisContent,
        insights: [],
        sentiment: 'neutro',
        keywords: [],
        metrics: {},
      }
    } catch {
      result = {
        summary: analysisContent,
        insights: [],
        sentiment: 'neutro',
        keywords: [],
        metrics: {},
      }
    }

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
