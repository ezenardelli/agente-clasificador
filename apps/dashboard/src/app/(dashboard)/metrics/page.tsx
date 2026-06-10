"use client"

import { TrendingUp, MessageSquare, CheckCircle2, UserCheck, Zap } from "lucide-react"
import { mockStats } from "@/lib/mock-data"

const statCards = [
  {
    icon: MessageSquare,
    label: "Conversaciones hoy",
    value: mockStats.totalConversations,
    change: "+12%",
    positive: true,
    gradient: "from-violet-500/15 to-violet-500/5",
    border: "border-violet-500/20",
    iconColor: "text-violet-400",
  },
  {
    icon: CheckCircle2,
    label: "Resueltas por bot",
    value: mockStats.resolvedByBot,
    change: "+8%",
    positive: true,
    gradient: "from-emerald-500/15 to-emerald-500/5",
    border: "border-emerald-500/20",
    iconColor: "text-emerald-400",
  },
  {
    icon: UserCheck,
    label: "Derivadas a humano",
    value: mockStats.derivedToHuman,
    change: "-3%",
    positive: true,
    gradient: "from-amber-500/15 to-amber-500/5",
    border: "border-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Zap,
    label: "Tiempo de respuesta",
    value: `${(mockStats.avgResponseMs / 1000).toFixed(1)}s`,
    change: "-0.3s",
    positive: true,
    gradient: "from-cyan-500/15 to-cyan-500/5",
    border: "border-cyan-500/20",
    iconColor: "text-cyan-400",
  },
]

export default function MetricsPage() {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between px-6 h-[60px] border-b border-border-subtle shrink-0">
        <div>
          <h1 className="text-[15px] font-semibold text-ink-primary">Métricas</h1>
          <p className="text-[12px] text-ink-muted">Rendimiento de hoy</p>
        </div>
        <span className="text-[11.5px] text-ink-muted bg-bg-elevated px-3 py-1.5 rounded-xl border border-border-subtle">
          Hoy · 10 jun 2026
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {statCards.map(({ icon: Icon, label, value, change, positive, gradient, border, iconColor }) => (
            <div
              key={label}
              className={`p-5 rounded-2xl bg-gradient-to-br ${gradient} border ${border}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-8 h-8 rounded-xl bg-bg-surface border ${border} flex items-center justify-center`}>
                  <Icon size={14} className={iconColor} />
                </div>
                <span className={`text-[11px] font-semibold flex items-center gap-0.5 ${positive ? "text-emerald-400" : "text-red-400"}`}>
                  <TrendingUp size={10} />
                  {change}
                </span>
              </div>
              <p className="text-[28px] font-bold text-ink-primary leading-none mb-1">{value}</p>
              <p className="text-[12px] text-ink-muted">{label}</p>
            </div>
          ))}
        </div>

        {/* Resolution rate */}
        <div className="p-5 rounded-2xl bg-bg-surface border border-border-subtle">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[13.5px] font-semibold text-ink-primary">Tasa de resolución del bot</p>
              <p className="text-[12px] text-ink-muted">Últimos 7 días</p>
            </div>
            <span className="text-[22px] font-bold gradient-text">{mockStats.resolutionRate}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-bg-elevated overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all"
              style={{ width: `${mockStats.resolutionRate}%` }}
            />
          </div>
          <p className="text-[11.5px] text-ink-muted mt-2">
            {mockStats.resolvedByBot} de {mockStats.totalConversations} conversaciones resueltas sin intervención humana
          </p>
        </div>

        {/* Coming soon */}
        <div className="mt-4 p-5 rounded-2xl bg-bg-surface border border-border-subtle flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
            <TrendingUp size={14} className="text-violet-400" />
          </div>
          <div>
            <p className="text-[13px] font-medium text-ink-secondary">Gráficos históricos</p>
            <p className="text-[11.5px] text-ink-muted">Disponibles en la próxima versión</p>
          </div>
        </div>
      </div>
    </div>
  )
}
