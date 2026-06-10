"use client"

import { Bot, Zap, MessageSquare, CheckCircle2, Clock, ChevronRight, Plus } from "lucide-react"
import { mockAgent, mockStats } from "@/lib/mock-data"

export default function AgentsPage() {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 h-[60px] border-b border-border-subtle shrink-0">
        <div>
          <h1 className="text-[15px] font-semibold text-ink-primary">Agentes</h1>
          <p className="text-[12px] text-ink-muted">Tu equipo de IA</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12.5px] font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:from-violet-500 hover:to-cyan-500 transition-all shadow-glow-soft">
          <Plus size={13} />
          Nuevo agente
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Agent card */}
        <div className="p-[1px] rounded-2xl bg-gradient-to-br from-violet-500/30 via-transparent to-cyan-500/20 hover:from-violet-500/50 hover:to-cyan-500/35 transition-all cursor-pointer group">
          <div className="bg-bg-surface rounded-2xl p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600/25 to-cyan-500/25 border border-violet-500/20 flex items-center justify-center">
                  <Bot size={18} className="text-violet-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-[14px] font-semibold text-ink-primary">{mockAgent.name}</h3>
                    <span className="flex items-center gap-1 text-[11px] text-status-bot bg-status-bot/10 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-status-bot status-dot-active" />
                      Activo
                    </span>
                  </div>
                  <p className="text-[12.5px] text-ink-muted mt-0.5">{mockAgent.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[11px] text-ink-muted bg-bg-elevated px-2 py-0.5 rounded-lg border border-border-subtle">
                      💬 WhatsApp
                    </span>
                    <span className="text-[11px] text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-lg border border-violet-500/20">
                      FAQ · Soporte · Fútbol
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight size={16} className="text-ink-muted group-hover:text-ink-secondary transition-colors mt-1 shrink-0" />
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-3 mt-5 pt-4 border-t border-border-subtle">
              {[
                { icon: MessageSquare, label: "Hoy", value: mockAgent.conversationsToday, color: "text-violet-400" },
                { icon: CheckCircle2, label: "Resueltas", value: mockAgent.resolvedToday, color: "text-status-bot" },
                { icon: Zap, label: "Resp. prom.", value: `${(mockAgent.avgResponseMs / 1000).toFixed(1)}s`, color: "text-accent-cyan" },
                { icon: Clock, label: "Tasa resolución", value: `${mockStats.resolutionRate}%`, color: "text-status-manual" },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <Icon size={11} className={color} />
                    <span className="text-[10px] text-ink-muted">{label}</span>
                  </div>
                  <span className="text-[18px] font-bold text-ink-primary">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Add agent prompt */}
        <div className="mt-4 p-[1px] rounded-2xl bg-gradient-to-br from-border-subtle to-transparent">
          <button className="w-full bg-bg-surface rounded-2xl p-5 flex items-center gap-3 hover:bg-bg-elevated transition-colors group">
            <div className="w-10 h-10 rounded-xl border-2 border-dashed border-border-strong flex items-center justify-center group-hover:border-violet-500/40 transition-colors">
              <Plus size={16} className="text-ink-muted group-hover:text-violet-400 transition-colors" />
            </div>
            <div className="text-left">
              <p className="text-[13.5px] font-medium text-ink-muted group-hover:text-ink-secondary transition-colors">
                Agregar nuevo agente
              </p>
              <p className="text-[11.5px] text-ink-disabled">Conectá un canal adicional o crea un agente especializado</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
