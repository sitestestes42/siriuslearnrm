import { NextResponse } from 'next/server'

const GROQ_API_KEY = process.env.GROQ_API_KEY

export async function POST(req) {
  try {
    const { prompt, style } = await req.json()

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.2-90b-vision-preview',
        messages: [
          {
            role: 'system',
            content: `Você é um gerador de descrições de imagens. Gere um prompt detalhado em inglês para uma imagem no estilo ${style || 'realistic'}. Retorne APENAS um JSON: {"prompt": "descrição detalhada em inglês"}`,
          },
          {
            role: 'user',
            content: `Crie uma descrição detalhada para: ${prompt}. Estilo: ${style || 'realistic'}`,
          },
        ],
        temperature: 0.7,
      }),
    })

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content || ''

    let imagePrompt
    try {
      const parsed = JSON.parse(content)
      imagePrompt = parsed.prompt || prompt
    } catch {
      imagePrompt = prompt
    }

    // Use a placeholder image service
    const encodedPrompt = encodeURIComponent(imagePrompt.slice(0, 100))
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true`

    return NextResponse.json({
      imageUrl,
      prompt: imagePrompt,
      style,
    })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
