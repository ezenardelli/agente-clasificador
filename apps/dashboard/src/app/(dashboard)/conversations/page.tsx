"use client"

import { useState } from "react"
import { InboxList } from "@/components/conversations/inbox-list"
import { ChatView } from "@/components/conversations/chat-view"
import { mockConversations } from "@/lib/mock-data"
import { MessageSquare } from "lucide-react"

export default function ConversationsPage() {
  const [selectedId, setSelectedId] = useState<string | undefined>(mockConversations[0]?.id)

  const selected = mockConversations.find((c) => c.id === selectedId)

  return (
    <div className="flex h-full w-full overflow-hidden">
      <InboxList
        conversations={mockConversations}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />

      <div className="flex-1 min-w-0">
        {selected ? (
          <ChatView
            key={selected.id}
            conversation={selected}
          />
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-ink-muted">
      <div className="w-16 h-16 rounded-2xl bg-gradient-brand-soft border border-border-subtle flex items-center justify-center">
        <MessageSquare size={28} strokeWidth={1.2} className="text-violet-400" />
      </div>
      <div className="text-center">
        <p className="text-[14px] text-ink-secondary font-medium mb-1">Seleccioná una conversación</p>
        <p className="text-[12.5px] text-ink-muted">Elegí una del panel izquierdo para empezar</p>
      </div>
    </div>
  )
}
