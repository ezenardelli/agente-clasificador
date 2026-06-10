"use client"

import { useState } from "react"
import { Search, MessageSquarePlus } from "lucide-react"
import { cn, formatTime } from "@/lib/utils"
import type { Conversation, ConversationStatus } from "@/types"

const channelIcon: Record<string, string> = {
  whatsapp: "💬",
  web: "🌐",
  instagram: "📸",
}

const statusConfig: Record<ConversationStatus, { label: string; color: string; dot: string }> = {
  bot: { label: "Bot", color: "text-status-bot", dot: "bg-status-bot status-dot-active" },
  manual: { label: "Manual", color: "text-status-manual", dot: "bg-status-manual" },
  resolved: { label: "Resuelto", color: "text-status-resolved", dot: "bg-status-resolved" },
  thinking: { label: "Procesando", color: "text-accent-purple", dot: "bg-accent-purple animate-pulse" },
}

type Filter = "all" | "bot" | "manual" | "resolved"

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Todo" },
  { value: "bot", label: "Bot" },
  { value: "manual", label: "Manual" },
  { value: "resolved", label: "Resuelto" },
]

interface InboxListProps {
  conversations: Conversation[]
  selectedId?: string
  onSelect: (id: string) => void
}

export function InboxList({ conversations, selectedId, onSelect }: InboxListProps) {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<Filter>("all")

  const filtered = conversations.filter((c) => {
    const matchSearch =
      c.contact.name.toLowerCase().includes(search.toLowerCase()) ||
      c.messages.at(-1)?.content.toLowerCase().includes(search.toLowerCase())
    const matchFilter =
      filter === "all" || c.status === filter || (filter === "resolved" && c.status === "resolved")
    return matchSearch && matchFilter
  })

  return (
    <div className="flex flex-col h-full w-[340px] shrink-0 border-r border-border-subtle">
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-[60px] border-b border-border-subtle">
        <h1 className="text-[15px] font-semibold text-ink-primary">Conversaciones</h1>
        <button className="flex items-center justify-center w-8 h-8 rounded-xl hover:bg-bg-elevated transition-colors text-ink-muted hover:text-ink-primary">
          <MessageSquarePlus size={16} />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 pt-3 pb-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-elevated border border-border-subtle focus-within:border-border-strong transition-colors">
          <Search size={14} className="text-ink-muted shrink-0" />
          <input
            type="text"
            placeholder="Buscar conversaciones..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-[13px] text-ink-primary placeholder:text-ink-muted outline-none"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-1 px-3 pb-2">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={cn(
              "flex-1 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-150",
              filter === value
                ? "bg-violet-500/15 text-violet-300 border border-violet-500/25"
                : "text-ink-muted hover:text-ink-secondary hover:bg-bg-elevated"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-ink-muted">
            <MessageSquarePlus size={28} strokeWidth={1.2} />
            <p className="text-[13px]">Sin conversaciones</p>
          </div>
        ) : (
          <ul className="py-1">
            {filtered.map((conv) => (
              <ConversationCard
                key={conv.id}
                conversation={conv}
                isSelected={conv.id === selectedId}
                onClick={() => onSelect(conv.id)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function ConversationCard({
  conversation: c,
  isSelected,
  onClick,
}: {
  conversation: Conversation
  isSelected: boolean
  onClick: () => void
}) {
  const lastMsg = c.messages.at(-1)
  const s = statusConfig[c.status]

  return (
    <li>
      <button
        onClick={onClick}
        className={cn(
          "w-full flex items-start gap-3 px-4 py-3 transition-all duration-150 text-left",
          isSelected ? "active-card" : "hover:bg-bg-elevated"
        )}
      >
        {/* Avatar */}
        <div className="relative shrink-0 mt-0.5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-border-subtle flex items-center justify-center text-[13px] font-semibold text-ink-secondary">
            {c.contact.name.charAt(0)}
          </div>
          {/* Status dot */}
          <span
            className={cn(
              "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-bg-surface",
              s.dot
            )}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1 mb-0.5">
            <span className={cn(
              "text-[13.5px] font-medium truncate",
              c.unreadCount > 0 ? "text-ink-primary" : "text-ink-secondary"
            )}>
              {c.contact.name}
            </span>
            <span className="text-[11px] text-ink-muted shrink-0">{formatTime(c.lastMessageAt)}</span>
          </div>

          <div className="flex items-center justify-between gap-1">
            <p className={cn(
              "text-[12px] truncate flex-1",
              c.unreadCount > 0 ? "text-ink-secondary" : "text-ink-muted"
            )}>
              {c.status === "thinking" ? (
                <span className="flex items-center gap-1 text-accent-purple">
                  <span className="thinking-dot w-1 h-1 rounded-full bg-accent-purple inline-block" />
                  <span className="thinking-dot w-1 h-1 rounded-full bg-accent-purple inline-block" />
                  <span className="thinking-dot w-1 h-1 rounded-full bg-accent-purple inline-block" />
                </span>
              ) : (
                <>
                  {lastMsg?.role === "agent" || lastMsg?.role === "human" ? (
                    <span className="text-ink-muted">Bot: </span>
                  ) : null}
                  {lastMsg?.content}
                </>
              )}
            </p>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-[10px]">{channelIcon[c.channel]}</span>
              {c.unreadCount > 0 && (
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-violet-500 text-white text-[9px] font-bold">
                  {c.unreadCount}
                </span>
              )}
            </div>
          </div>

          {/* Tags */}
          <div className="flex items-center gap-1 mt-1">
            <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-md", {
              "bg-status-bot/10 text-status-bot": c.status === "bot",
              "bg-status-manual/10 text-status-manual": c.status === "manual",
              "bg-status-resolved/10 text-status-resolved": c.status === "resolved",
              "bg-accent-purple/10 text-accent-purple": c.status === "thinking",
            })}>
              {s.label}
            </span>
            {c.category && c.category !== "blocked" && (
              <span className="text-[10px] text-ink-muted px-1.5 py-0.5 rounded-md bg-bg-elevated border border-border-subtle">
                {c.category}
              </span>
            )}
          </div>
        </div>
      </button>
    </li>
  )
}
