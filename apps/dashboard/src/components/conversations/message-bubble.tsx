import { cn, formatFullTime } from "@/lib/utils"
import { Bot, User } from "lucide-react"
import type { Message } from "@/types"

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const { role, content, timestamp } = message

  if (role === "system") {
    return (
      <div className="flex justify-center py-2">
        <span className="text-[11px] text-ink-muted bg-bg-elevated px-3 py-1 rounded-full border border-border-subtle">
          {content}
        </span>
      </div>
    )
  }

  const isUser = role === "user"
  const isAgent = role === "agent"
  const isHuman = role === "human"

  return (
    <div className={cn(
      "flex gap-2.5 items-end animate-slide-up",
      isUser ? "flex-row" : "flex-row-reverse"
    )}>
      {/* Avatar */}
      <div className={cn(
        "w-6 h-6 rounded-full shrink-0 mb-1 flex items-center justify-center text-[10px] border",
        isUser
          ? "bg-bg-elevated border-border-subtle text-ink-secondary"
          : isAgent
          ? "bg-gradient-to-br from-violet-600/30 to-cyan-500/30 border-violet-500/25 text-violet-300"
          : "bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-amber-500/25 text-amber-400"
      )}>
        {isUser ? <User size={10} /> : isAgent ? <Bot size={10} /> : "👤"}
      </div>

      {/* Bubble */}
      <div className={cn(
        "flex flex-col gap-1 max-w-[72%]",
        isUser ? "items-start" : "items-end"
      )}>
        {/* Sender label */}
        {(isHuman) && (
          <span className="text-[10px] text-amber-400/70 px-1">Atención manual</span>
        )}
        {isAgent && (
          <span className="text-[10px] text-violet-400/70 px-1">Agente IA</span>
        )}

        <div className={cn(
          "px-4 py-3 rounded-2xl text-[13.5px] leading-relaxed",
          isUser
            ? "msg-human text-ink-secondary rounded-bl-md"
            : isAgent
            ? "msg-ai text-ink-primary rounded-br-md"
            : "bg-amber-500/10 border border-amber-500/20 text-amber-50 rounded-br-md"
        )}>
          {content}
        </div>

        <span className="text-[10px] text-ink-muted px-1">{formatFullTime(timestamp)}</span>
      </div>
    </div>
  )
}
