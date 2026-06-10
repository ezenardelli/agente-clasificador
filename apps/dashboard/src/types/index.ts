export type ConversationStatus = "bot" | "manual" | "resolved" | "thinking"
export type Channel = "whatsapp" | "web" | "instagram"
export type Category = "faq" | "soporte" | "futbol" | "blocked" | ""

export interface Contact {
  id: string
  name: string
  phone?: string
  avatar?: string
}

export interface Message {
  id: string
  role: "user" | "agent" | "human" | "system"
  content: string
  timestamp: Date
  category?: Category
}

export interface Conversation {
  id: string
  contact: Contact
  channel: Channel
  status: ConversationStatus
  category: Category
  messages: Message[]
  lastMessageAt: Date
  unreadCount: number
  agentId: string
  tenantId: string
  derive?: string
}

export interface Agent {
  id: string
  name: string
  description: string
  status: "active" | "inactive" | "error"
  channel: Channel
  tenantId: string
  conversationsToday: number
  resolvedToday: number
  avgResponseMs: number
  createdAt: Date
}

export interface Tenant {
  id: string
  name: string
  logo?: string
  plan: "starter" | "pro" | "business"
  agents: Agent[]
}

export interface DashboardStats {
  totalConversations: number
  resolvedByBot: number
  derivedToHuman: number
  avgResponseMs: number
  resolutionRate: number
}
