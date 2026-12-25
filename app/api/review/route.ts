import Anthropic from '@anthropic-ai/sdk'
import { NextRequest } from 'next/server'

const client = new Anthropic()

export async function POST(req: NextRequest) {
  const { code, language } = await req.json()

  if (!code?.trim()) {
    return new Response('No code provided', { status: 400 })
  }

  const langLabel = language && language !== 'auto' ? language : 'code'

  const stream = client.messages.stream({
    model: 'claude-sonnet-4-6',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: `Please review this ${langLabel}:\n\n\`\`\`${language !== 'auto' ? language : ''}\n${code}\n\`\`\`\n\nGive a clear, actionable code review. Cover correctness, readability, performance, and any bugs or improvements. Be specific — point to the actual lines or patterns that matter. Skip the preamble.`,
      },
    ],
  })

  const encoder = new TextEncoder()
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (
          chunk.type === 'content_block_delta' &&
          chunk.delta.type === 'text_delta'
        ) {
          controller.enqueue(encoder.encode(chunk.delta.text))
        }
      }
      controller.close()
    },
  })

  return new Response(readable, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
