"use client"

import { useState, useRef, useEffect } from "react"
import {
  ArrowLeft,
  Bot,
  UserCheck,
  Send,
  MoreVertical,
  Phone,
  Sparkles,
  AlertCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { MessageBubble } from "./message-bubble"
import type { Conversation, Message } from "@/types"

const channelLabel: Record<string, string> = {
  whatsapp: "WhatsApp",
  web: "Web Chat",
  instagram: "Instagram",
}

interface ChatViewProps {
  conversation: Conversation
  onBack?: () => void
}

export function ChatView({ conversation, onBack }: ChatViewProps) {
  const [isManual, setIsManual] = useState(conversation.status === "manual")
  const [messages, setMessages] = useState<Message[]>(conversation.messages)
  const [input, setInput] = useState("")
  const [isTakingControl, setIsTakingControl] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    setIsManual(conversation.status === "manual")
    setMessages(conversation.messages)
  }, [conversation])

  async function handleTakeControl() {
    setIsTakingControl(true)
    await new Promise((r) => setTimeout(r, 600))
    setIsManual(true)
    setIsTakingControl(false)
    setMessages((prev) => [
      ...prev,
      {
        id: `sys-${Date.now()}`,
        role: "system",
        content: "Tomaste control de la conversación",
        timestamp: new Date(),
      },
    ])
    setTimeout(() => inputRef.current?.focus(), 100)
  }

  function handleReturnBot() {
    setIsManual(false)
    setMessages((prev) => [
      ...prev,
      {
        id: `sys-${Date.now()}`,
        role: "system",
        content: "Conversación devuelta al agente IA",
        timestamp: new Date(),
      },
    ])
  }

  function handleSend() {
    if (!input.trim()) return
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      role: "human",
      content: input.trim(),
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, newMsg])
    setInput("")
    inputRef.current?.focus()
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const statusConfig = {
    bot: { label: "Bot activo", color: "text-status-bot", bg: "bg-status-bot/10", dot: "bg-status-bot status-dot-active" },
    manual: { label: "Atención manual", color: "text-status-manual", bg: "bg-status-manual/10", dot: "bg-status-manual" },
    resolved: { label: "Resuelto", color: "text-status-resolved", bg: "bg-status-resolved/10", dot: "bg-status-resolved" },
    thinking: { label: "Procesando...", color: "text-accent-purple", bg: "bg-accent-purple/10", dot: "bg-accent-purple animate-pulse" },
  }

  const currentStatus = isManual ? "manual" : conversation.status
  const s = statusConfig[currentStatus]

  return (
    <div className="flex flex-col h-full flex-1 min-w-0 animate-fade-scale">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 h-[60px] border-b border-border-subtle shrink-0">
        {/* Back (mobile) */}
        {onBack && (
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-bg-elevated transition-colors text-ink-muted hover:text-ink-primary"
          >
            <ArrowLeft size={16} />
          </button>
        )}

        {/* Contact */}
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-border-subtle flex items-center justify-center text-[12px] font-semibold text-ink-secondary shrink-0">
            {conversation.contact.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold text-ink-primary truncate">
                {conversation.contact.name}
              </span>
              <span className="text-[11px] text-ink-muted hidden sm:inline">
                {channelLabel[conversation.channel]}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", s.dot)} />
              <span className={cn("text-[11px]", s.color)}>{s.label}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {conversation.contact.phone && (
            <button className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-bg-elevated transition-colors text-ink-muted hover:text-ink-primary">
              <Phone size={14} />
            </button>
          )}

          {!isManual ? (
            <button
              onClick={handleTakeControl}
              disabled={isTakingControl || conversation.status === "resolved"}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12.5px] font-semibold transition-all duration-200",
                conversation.status === "resolved"
                  ? "opacity-40 cursor-not-allowed bg-bg-elevated text-ink-muted"
                  : isTakingControl
                  ? "bg-violet-500/20 text-violet-300 scale-95"
                  : "bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:from-violet-500 hover:to-cyan-500 shadow-glow-soft hover:shadow-glow-violet"
              )}
            >
              <UserCheck size={13} />
              {isTakingControl ? "Tomando control..." : "Tomar control"}
            </button>
          ) : (
            <button
              onClick={handleReturnBot}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12.5px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/25 hover:bg-amber-500/25 transition-colors"
            >
              <Sparkles size={13} />
              Devolver al bot
            </button>
          )}

          <button className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-bg-elevated transition-colors text-ink-muted hover:text-ink-primary">
            <MoreVertical size={15} />
          </button>
        </div>
      </div>

      {/* Takeover banner */}
      {isManual && (
        <div className="takeover-banner flex items-center gap-2.5 px-5 py-2.5 animate-slide-up shrink-0">
          <AlertCircle size={14} className="text-amber-400 shrink-0" />
          <p className="text-[12.5px] text-amber-200/80">
            Estás atendiendo manualmente. El bot está pausado para esta conversación.
          </p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {/* Thinking state */}
        {conversation.status === "thinking" && !isManual && (
          <div className="flex gap-2.5 items-end flex-row-reverse">
            <div className="w-6 h-6 rounded-full shrink-0 mb-1 bg-gradient-to-br from-violet-600/30 to-cyan-500/30 border border-violet-500/25 flex items-center justify-center">
              <Bot size={10} className="text-violet-300" />
            </div>
            <div className="msg-ai px-4 py-3 rounded-2xl rounded-br-md">
              <div className="flex items-center gap-1.5 h-5">
                <span className="thinking-dot w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span className="thinking-dot w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span className="thinking-dot w-1.5 h-1.5 rounded-full bg-violet-400" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area (manual mode) */}
      {isManual && (
        <div className="shrink-0 px-4 pb-4 pt-2 border-t border-border-subtle animate-slide-up">
          <div className="flex items-end gap-2 p-3 rounded-2xl bg-bg-elevated border border-border-default focus-within:border-border-strong transition-colors">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escribí tu respuesta... (Enter para enviar)"
              rows={1}
              className="flex-1 bg-transparent text-[13.5px] text-ink-primary placeholder:text-ink-muted outline-none resize-none leading-relaxed max-h-[120px] overflow-y-auto"
              style={{ height: "auto" }}
              onInput={(e) => {
                const t = e.currentTarget
                t.style.height = "auto"
                t.style.height = `${Math.min(t.scrollHeight, 120)}px`
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className={cn(
                "flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-150 shrink-0",
                input.trim()
                  ? "bg-gradient-to-br from-violet-600 to-cyan-600 text-white shadow-glow-soft hover:shadow-glow-violet scale-100 hover:scale-105"
                  : "bg-bg-surface text-ink-muted cursor-not-allowed"
              )}
            >
              <Send size={13} />
            </button>
          </div>
          <p className="text-[10px] text-ink-muted mt-1.5 px-1">
            Shift+Enter para nueva línea · Enter para enviar
          </p>
        </div>
      )}

      {/* Bot active footer */}
      {!isManual && conversation.status !== "resolved" && (
        <div className="shrink-0 px-5 py-3 border-t border-border-subtle">
          <div className="flex items-center justify-center gap-2 text-ink-muted">
            <Bot size={12} />
            <span className="text-[11.5px]">
              El agente IA está manejando esta conversación · Hacé clic en{" "}
              <span className="text-violet-400">Tomar control</span> para intervenir
            </span>
          </div>
        </div>
      )}

      {/* Resolved state */}
      {conversation.status === "resolved" && !isManual && (
        <div className="shrink-0 px-5 py-3 border-t border-border-subtle">
          <div className="flex items-center justify-center gap-2 text-ink-muted">
            <span className="text-[11.5px]">Esta conversación está resuelta</span>
          </div>
        </div>
      )}
    </div>
  )
}
