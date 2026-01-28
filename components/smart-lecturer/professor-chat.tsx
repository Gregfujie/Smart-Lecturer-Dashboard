"use client"

import { useState } from "react"
import { Bot, Clock, Send, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { LectureBlueprint } from "@/lib/schemas"
import { toast } from "sonner"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp?: string
  timestampText?: string
}

interface ProfessorChatProps {
  onSeek: (timestamp: string) => void
  blueprint?: LectureBlueprint
}

export function ProfessorChat({ onSeek, blueprint }: ProfessorChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm your AI teaching assistant. Ask me anything about this lecture, and I'll help you understand the concepts better with references to specific timestamps.",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
        // Collect flattened context with summaries
        const context = blueprint?.sections.flatMap(section => 
            section.subsections.map(sub => ({
                title: sub.title,
                timestamp: sub.timestamp,
                summary: (sub as any).summary || "" // Cast to any to avoid type error if old data persists, though schema matches
            }))
        ) || []

        const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                messages: messages.concat(userMessage).map(m => ({ role: m.role, content: m.content })),
                context: context
            })
        });

        if (!response.ok) {
            throw new Error("Failed to get response")
        }

        const data = await response.json()

        const assistantMessage: Message = {
            id: `assistant-${Date.now()}`,
            role: "assistant", // data.role
            content: data.content,
            timestamp: data.timestamp ? data.timestamp : undefined,
            timestampText: data.timestamp
        }

        setMessages((prev) => [...prev, assistantMessage])

    } catch (error) {
        console.error("Chat Error:", error)
        toast.error("Failed to get answer from Professor.")
        // Optionally add an error message to the chat
    } finally {
        setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full border-t border-border">
      <div className="flex items-center gap-2 p-4 border-b border-border">
        <Bot className="h-4 w-4 text-primary" />
        <h2 className="font-semibold text-sm">Professor Chat</h2>
      </div>

      <div className="flex-1 min-h-0">
          <ScrollArea className="h-full p-4">
             <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {message.role === "user" ? (
                  <User className="h-4 w-4" />
                ) : (
                  <Bot className="h-4 w-4" />
                )}
              </div>
              <div
                className={`flex flex-col gap-2 max-w-[85%] ${
                  message.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`rounded-lg px-3 py-2 text-sm ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  <span>{message.content}</span>
                  {message.timestamp && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onSeek(message.timestamp!)}
                      className="h-6 px-2 ml-1 text-xs font-mono bg-primary/20 hover:bg-primary/30 text-primary-foreground inline-flex"
                    >
                      <Clock className="h-3 w-3 mr-1" />
                      {message.timestampText}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      </div>

      <div className="p-4 border-t border-border">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSend()
          }}
          className="flex gap-2"
        >
          <Input
            placeholder="Ask about the lecture..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-secondary/50"
          />
          <Button type="submit" size="icon" disabled={!input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
