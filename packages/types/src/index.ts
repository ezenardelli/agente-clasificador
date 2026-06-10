// Shared types between dashboard and API schemas

export type ConversationStatus = "bot" | "manual" | "resolved" | "thinking"
export type Channel = "whatsapp" | "web" | "instagram"
export type Category = "faq" | "soporte" | "futbol" | "blocked" | ""
export type PlanTier = "starter" | "pro" | "business"

export interface ChatRequest {
  message: string
  tenant_id: string
  conversation_id?: string
  channel?: Channel
}

export interface ChatResponse {
  request_id: string
  response: string
  category: Category
  derive?: string | null
  error?: string | null
}

export interface HealthResponse {
  status: "ok" | "degraded"
  version: string
  checks: {
    vector_store: boolean
    llm_configured: boolean
  }
}
