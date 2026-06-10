"use client"

import { useState } from "react"
import { Zap, Eye, EyeOff, ArrowRight } from "lucide-react"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-base px-4">
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-violet-600/8 blur-[100px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full bg-cyan-500/6 blur-[80px]" />
      </div>

      <div className="relative w-full max-w-[380px] animate-fade-scale">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-glow-violet mb-4">
            <Zap size={22} className="text-white" />
          </div>
          <h1 className="text-[22px] font-bold gradient-text">agentes.ar</h1>
          <p className="text-[13px] text-ink-muted mt-1">Panel de control</p>
        </div>

        {/* Card */}
        <div className="p-[1px] rounded-2xl bg-gradient-to-br from-violet-500/25 via-transparent to-cyan-500/15">
          <div className="bg-bg-surface rounded-2xl p-7">
            <h2 className="text-[16px] font-semibold text-ink-primary mb-1">Bienvenido</h2>
            <p className="text-[13px] text-ink-muted mb-6">Ingresá con tu cuenta</p>

            <div className="space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-ink-secondary mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vos@empresa.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-bg-elevated border border-border-subtle text-[13.5px] text-ink-primary placeholder:text-ink-muted outline-none focus:border-border-strong transition-colors"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-ink-secondary mb-1.5">
                  Contraseña
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 pr-10 rounded-xl bg-bg-elevated border border-border-subtle text-[13.5px] text-ink-primary placeholder:text-ink-muted outline-none focus:border-border-strong transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-secondary transition-colors"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <button
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-[13.5px] font-semibold hover:from-violet-500 hover:to-cyan-500 transition-all shadow-glow-soft hover:shadow-glow-violet mt-2"
              >
                Ingresar
                <ArrowRight size={14} />
              </button>
            </div>

            <p className="text-center text-[11.5px] text-ink-muted mt-5">
              ¿Problemas para ingresar?{" "}
              <span className="text-violet-400 cursor-pointer hover:text-violet-300 transition-colors">
                Contactá soporte
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
