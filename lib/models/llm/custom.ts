// lib/providers/custom.ts

import { ChatRequest, ChatResponse } from "@/types"

export async function customChat(request: ChatRequest): Promise<ChatResponse> {
  const res = await fetch("http://localhost:5000/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: request.messages.map(m => m.content).join("\n")
    })
  })

  const data = await res.json()

  return {
    message: {
      role: "assistant",
      content: data.reply // depende cómo tu API responde
    }
  }
}
