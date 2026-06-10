"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  MessageSquare,
  Bot,
  BarChart3,
  Settings,
  Zap,
  LogOut,
  ChevronDown,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/conversations", icon: MessageSquare, label: "Conversaciones", badge: 3 },
  { href: "/agents", icon: Bot, label: "Agentes" },
  { href: "/metrics", icon: BarChart3, label: "Métricas" },
  { href: "/settings", icon: Settings, label: "Configuración" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex flex-col w-[240px] h-full bg-bg-surface border-r border-border-subtle shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 h-[60px] border-b border-border-subtle">
        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 shadow-glow-violet">
          <Zap size={14} className="text-white" />
        </div>
        <span className="font-semibold text-[15px] gradient-text tracking-tight">
          agentes.ar
        </span>
      </div>

      {/* Tenant selector */}
      <div className="px-3 pt-3 pb-2">
        <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-bg-elevated transition-colors group">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-border-subtle flex items-center justify-center text-[11px] font-bold text-ink-secondary">
            RE
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-[13px] font-medium text-ink-primary truncate">RappiExpress</p>
            <p className="text-[11px] text-ink-muted">Plan Pro</p>
          </div>
          <ChevronDown size={14} className="text-ink-muted group-hover:text-ink-secondary transition-colors" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        <p className="px-3 pt-2 pb-1 text-[10px] font-semibold text-ink-muted uppercase tracking-widest">
          Panel
        </p>
        {navItems.map(({ href, icon: Icon, label, badge }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/")
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-150",
                isActive
                  ? "nav-active text-ink-primary"
                  : "text-ink-secondary hover:bg-bg-elevated hover:text-ink-primary"
              )}
            >
              <Icon
                size={16}
                className={cn(
                  "shrink-0 transition-colors",
                  isActive ? "text-accent-violet" : "text-ink-muted"
                )}
              />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 text-[10px] font-bold">
                  {badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="px-3 py-3 border-t border-border-subtle">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-bg-elevated transition-colors cursor-pointer group">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-[11px] font-bold text-white shadow-glow-violet">
            EZ
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-medium text-ink-primary truncate">Eze Nardelli</p>
            <p className="text-[10px] text-ink-muted truncate">Admin</p>
          </div>
          <LogOut
            size={13}
            className="text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    </aside>
  )
}
