import { ChatSettings } from "@/types"
import { ServerRuntime } from "next"

export const runtime: ServerRuntime = "edge"

export async function POST(request: Request) {
  try {
    const json = await request.json()
    const { messages } = json as { messages: any[] }

    // Combine all message contents into a single string (adjust if your API format differs)
    const userMessage = messages.map(m => m.content).join("\n")

    // Send to your local API
    const res = await fetch("http://localhost:8002/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage })
    })

    if (!res.ok) {
      throw new Error("Local API responded with an error")
    }

    const data = await res.json()

    // Return in the format chatbot-ui expects
    return new Response(
      JSON.stringify({
        message: {
          role: "assistant",
          content: data.response // make sure your API returns { response: "..." }
        }
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )
  } catch (error: any) {
    console.error(error)
    return new Response(
      JSON.stringify({ message: error.message || "Unexpected error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    )
  }
}
