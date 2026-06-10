import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "agentes.ar — Panel de control",
  description: "Administrá tus agentes de IA desde un solo lugar",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
