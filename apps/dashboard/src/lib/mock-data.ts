import type { Conversation, Agent, Tenant, DashboardStats } from "@/types"

const now = new Date()
const m = (minutes: number) => new Date(now.getTime() - minutes * 60 * 1000)

export const mockConversations: Conversation[] = [
  {
    id: "conv-001",
    contact: { id: "c1", name: "Marta González", phone: "+54 911 4523 8871" },
    channel: "whatsapp",
    status: "bot",
    category: "faq",
    lastMessageAt: m(2),
    unreadCount: 2,
    agentId: "agent-001",
    tenantId: "tenant-001",
    messages: [
      { id: "m1", role: "user", content: "Hola! Quisiera saber si hacen envíos a Rosario", timestamp: m(8) },
      {
        id: "m2",
        role: "agent",
        content:
          "¡Hola Marta! Sí, realizamos envíos a toda Argentina incluyendo Rosario. Los plazos y costos dependen del peso y destino. ¿Te puedo ayudar con algo más específico?",
        timestamp: m(8),
        category: "faq",
      },
      { id: "m3", role: "user", content: "Perfecto! ¿Cuánto tarda el envío y cuánto sale?", timestamp: m(5) },
      {
        id: "m4",
        role: "agent",
        content:
          "Los envíos a Rosario tienen un plazo de 2 a 3 días hábiles con nuestro servicio estándar, o 24 hs con envío express. El costo estándar es $2.500 para paquetes hasta 5kg. ¿Necesitás algo más?",
        timestamp: m(5),
        category: "faq",
      },
      { id: "m5", role: "user", content: "¿Y tienen seguimiento del paquete?", timestamp: m(2) },
      {
        id: "m6",
        role: "agent",
        content:
          "¡Claro! Todos los envíos incluyen seguimiento en tiempo real. Una vez despachado te llegará un número de tracking por WhatsApp y también podés ver el estado desde nuestra web.",
        timestamp: m(2),
        category: "faq",
      },
    ],
  },
  {
    id: "conv-002",
    contact: { id: "c2", name: "Carlos Ruiz", phone: "+54 9 351 6089 442" },
    channel: "whatsapp",
    status: "manual",
    category: "soporte",
    lastMessageAt: m(15),
    unreadCount: 0,
    agentId: "agent-001",
    tenantId: "tenant-001",
    derive: "human",
    messages: [
      { id: "m1", role: "user", content: "Hice un pedido hace 5 días y no llegó, el número de orden es #A4892", timestamp: m(45) },
      {
        id: "m2",
        role: "agent",
        content: "Tu consulta será derivada a un agente de soporte técnico. Un representante te contactará pronto.",
        timestamp: m(44),
        category: "soporte",
      },
      {
        id: "m3",
        role: "system",
        content: "Lucas Torres tomó control de la conversación",
        timestamp: m(40),
      },
      {
        id: "m4",
        role: "human",
        content: "Hola Carlos, soy Lucas del equipo de soporte. Ya estoy revisando tu pedido #A4892.",
        timestamp: m(38),
      },
      { id: "m5", role: "user", content: "Gracias Lucas. ¿Hay algún problema con el envío?", timestamp: m(35) },
      {
        id: "m6",
        role: "human",
        content:
          "Sí, hubo un inconveniente en el depósito de Córdoba. El paquete salió esta mañana y llega mañana antes del mediodía. Te mando el tracking ahora.",
        timestamp: m(30),
      },
      { id: "m7", role: "user", content: "Perfecto, muchas gracias por la info!", timestamp: m(15) },
    ],
  },
  {
    id: "conv-003",
    contact: { id: "c3", name: "Valentina Moreno", phone: "+54 911 2034 9981" },
    channel: "whatsapp",
    status: "bot",
    category: "futbol",
    lastMessageAt: m(28),
    unreadCount: 0,
    agentId: "agent-001",
    tenantId: "tenant-001",
    messages: [
      { id: "m1", role: "user", content: "¿Cuántos mundiales ganó Argentina?", timestamp: m(35) },
      {
        id: "m2",
        role: "agent",
        content:
          "Argentina ganó 3 Copas del Mundo: en 1978 (como local en Argentina), en 1986 (con el mítico Maradona en México) y en 2022 (con Messi en Qatar). ¡La Scaloneta escribió la tercera estrella!",
        timestamp: m(35),
        category: "futbol",
      },
      { id: "m3", role: "user", content: "¿Y cuántos goles metió Messi en el último mundial?", timestamp: m(28) },
      {
        id: "m4",
        role: "agent",
        content:
          "Lionel Messi anotó 7 goles en el Mundial de Qatar 2022, siendo el goleador del torneo junto a Kylian Mbappé. Además dio 3 asistencias. Fue nombrado Mejor Jugador del Mundial por segunda vez en su carrera.",
        timestamp: m(28),
        category: "futbol",
      },
    ],
  },
  {
    id: "conv-004",
    contact: { id: "c4", name: "Diego Fernández", phone: "+54 9 11 5543 2210" },
    channel: "web",
    status: "resolved",
    category: "faq",
    lastMessageAt: m(90),
    unreadCount: 0,
    agentId: "agent-001",
    tenantId: "tenant-001",
    messages: [
      { id: "m1", role: "user", content: "¿Cuáles son los medios de pago disponibles?", timestamp: m(100) },
      {
        id: "m2",
        role: "agent",
        content:
          "Aceptamos todos los medios de pago: tarjetas de crédito (Visa, Mastercard, Amex) y débito, Mercado Pago, transferencia bancaria y efectivo a través de Rapipago/Pago Fácil. Para compras en cuotas, el mínimo es $5.000.",
        timestamp: m(100),
        category: "faq",
      },
      { id: "m3", role: "user", content: "Perfecto, con eso alcanza. Gracias!", timestamp: m(95) },
      {
        id: "m4",
        role: "agent",
        content: "¡De nada Diego! Si necesitás algo más, no dudes en escribirnos. ¡Que tengas un excelente día! 👋",
        timestamp: m(94),
        category: "faq",
      },
    ],
  },
  {
    id: "conv-005",
    contact: { id: "c5", name: "Lucía Pérez", phone: "+54 9 11 4422 7789" },
    channel: "whatsapp",
    status: "thinking",
    category: "",
    lastMessageAt: m(1),
    unreadCount: 1,
    agentId: "agent-001",
    tenantId: "tenant-001",
    messages: [
      { id: "m1", role: "user", content: "Buen día! Quiero hacer una devolución de un producto", timestamp: m(1) },
    ],
  },
  {
    id: "conv-006",
    contact: { id: "c6", name: "Martín Sosa", phone: "+54 9 351 4411 9900" },
    channel: "whatsapp",
    status: "bot",
    category: "faq",
    lastMessageAt: m(55),
    unreadCount: 0,
    agentId: "agent-001",
    tenantId: "tenant-001",
    messages: [
      { id: "m1", role: "user", content: "Hola, ¿cuál es el horario de atención?", timestamp: m(60) },
      {
        id: "m2",
        role: "agent",
        content:
          "¡Hola Martín! Nuestro horario de atención presencial es de lunes a viernes de 9 a 18 hs, y sábados de 9 a 13 hs. Pero podés contactarnos por WhatsApp o la web las 24 hs. 😊",
        timestamp: m(60),
        category: "faq",
      },
      { id: "m3", role: "user", content: "Genial! Y el local está en Córdoba capital?", timestamp: m(55) },
      {
        id: "m4",
        role: "agent",
        content:
          "Sí, estamos en Av. Colón 1234, Córdoba Capital. A dos cuadras del peatonal. También tenemos sucursal en Villa María y Río Cuarto.",
        timestamp: m(55),
        category: "faq",
      },
    ],
  },
  {
    id: "conv-007",
    contact: { id: "c7", name: "Ana Rodríguez", phone: "+54 9 11 3344 5566" },
    channel: "whatsapp",
    status: "resolved",
    category: "soporte",
    lastMessageAt: m(180),
    unreadCount: 0,
    agentId: "agent-001",
    tenantId: "tenant-001",
    messages: [
      { id: "m1", role: "user", content: "No me llegó el mail de confirmación de compra", timestamp: m(200) },
      {
        id: "m2",
        role: "agent",
        content: "Tu consulta será derivada a un agente de soporte técnico. Un representante te contactará pronto.",
        timestamp: m(199),
        category: "soporte",
      },
      {
        id: "m3",
        role: "system",
        content: "Sofía Castro tomó control de la conversación",
        timestamp: m(195),
      },
      {
        id: "m4",
        role: "human",
        content:
          "Hola Ana! Te reenvié el mail de confirmación a la casilla registrada. Si no llegó fijate en spam. El número de orden es #B2371.",
        timestamp: m(190),
      },
      { id: "m5", role: "user", content: "Perfecto, llegó! Gracias", timestamp: m(180) },
    ],
  },
]

export const mockAgent: Agent = {
  id: "agent-001",
  name: "Agente Principal",
  description: "Clasificador y asistente de atención al cliente",
  status: "active",
  channel: "whatsapp",
  tenantId: "tenant-001",
  conversationsToday: 47,
  resolvedToday: 38,
  avgResponseMs: 1240,
  createdAt: new Date("2025-01-15"),
}

export const mockTenant: Tenant = {
  id: "tenant-001",
  name: "RappiExpress",
  plan: "pro",
  agents: [mockAgent],
}

export const mockStats: DashboardStats = {
  totalConversations: 47,
  resolvedByBot: 31,
  derivedToHuman: 7,
  avgResponseMs: 1240,
  resolutionRate: 81,
}
