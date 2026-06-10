"use client"

import { useState } from "react"
import { Bell, Shield, Palette, Plug, ChevronRight, Check } from "lucide-react"

const sections = [
  {
    icon: Bell,
    title: "Notificaciones",
    description: "Alertas cuando el bot derive una conversación a humano",
    action: "toggle",
    defaultValue: true,
  },
  {
    icon: Shield,
    title: "Guardrails",
    description: "Filtros de prompt injection y respuestas sensibles",
    action: "toggle",
    defaultValue: true,
  },
  {
    icon: Plug,
    title: "WhatsApp Business",
    description: "Meta Cloud API — Conectado",
    action: "link",
    defaultValue: false,
  },
  {
    icon: Palette,
    title: "Personalizar agente",
    description: "Nombre, tono y prompts del sistema",
    action: "link",
    defaultValue: false,
  },
]

export default function SettingsPage() {
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    Notificaciones: true,
    Guardrails: true,
  })

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex items-center px-6 h-[60px] border-b border-border-subtle shrink-0">
        <div>
          <h1 className="text-[15px] font-semibold text-ink-primary">Configuración</h1>
          <p className="text-[12px] text-ink-muted">Tu cuenta y agentes</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-3">
        {sections.map(({ icon: Icon, title, description, action, defaultValue }) => (
          <div
            key={title}
            className="flex items-center gap-4 p-4 rounded-2xl bg-bg-surface border border-border-subtle hover:border-border-default transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/15 flex items-center justify-center shrink-0">
              <Icon size={15} className="text-violet-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13.5px] font-medium text-ink-primary">{title}</p>
              <p className="text-[12px] text-ink-muted truncate">{description}</p>
            </div>
            {action === "toggle" ? (
              <button
                onClick={() => setToggles((t) => ({ ...t, [title]: !t[title] }))}
                className={`w-10 h-5.5 rounded-full transition-all duration-200 flex items-center px-0.5 ${
                  toggles[title] ? "bg-violet-600" : "bg-bg-elevated"
                }`}
                style={{ minWidth: "40px", height: "22px" }}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 flex items-center justify-center ${
                    toggles[title] ? "translate-x-[18px]" : "translate-x-0"
                  }`}
                >
                  {toggles[title] && <Check size={8} className="text-violet-600" />}
                </div>
              </button>
            ) : (
              <ChevronRight size={15} className="text-ink-muted shrink-0" />
            )}
          </div>
        ))}

        {/* Plan info */}
        <div className="mt-6 p-5 rounded-2xl bg-gradient-to-br from-violet-500/10 to-cyan-500/5 border border-violet-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13.5px] font-semibold text-ink-primary">Plan Pro</p>
              <p className="text-[12px] text-ink-muted">Renovación: 10 jul 2026</p>
            </div>
            <button className="px-3 py-1.5 rounded-xl text-[12px] font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-90 transition-opacity">
              Gestionar plan
            </button>
          </div>
          <div className="mt-3 pt-3 border-t border-violet-500/15">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-ink-muted">Conversaciones este mes</span>
              <span className="text-ink-secondary font-medium">1.284 / 5.000</span>
            </div>
            <div className="mt-1.5 w-full h-1.5 rounded-full bg-bg-elevated overflow-hidden">
              <div className="h-full w-[25%] rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
