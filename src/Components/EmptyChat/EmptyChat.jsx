import React from 'react'
import './EmptyChat.css'

const iconProps = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
}

const phoneHandsetPath =
  'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z'

const heroIcon = (
  <svg
    width="76"
    height="76"
    viewBox="0 0 72 72"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="70"
      height="70"
      rx="35"
      fill="rgba(0, 168, 132, 0.12)"
    />
    <g
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="translate(12 27) scale(0.95)">
        <path d={phoneHandsetPath} />
      </g>
      <g transform="translate(37 30)">
        <rect x="0" y="2.5" width="14" height="12" rx="3" />
        <path d="M14 7 22 3.5v10L14 10" />
      </g>
    </g>
  </svg>
)

const actions = [
  {
    id: 'documento',
    label: 'Enviar documento',
    icon: (
      <svg {...iconProps}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8M8 17h5" />
      </svg>
    )
  },
  {
    id: 'contacto',
    label: 'Añadir contacto',
    icon: (
      <svg {...iconProps}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M19 8v6M22 11h-6" />
      </svg>
    )
  },
  {
    id: 'invitar',
    label: 'Invitar a un amigo',
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m2 7 10 6 10-6" />
      </svg>
    )
  },
  {
    id: 'llamada',
    label: 'Nueva llamada',
    icon: (
      <svg {...iconProps}>
        <path d={phoneHandsetPath} />
        <path d="M19 2v6M22 5h-6" />
      </svg>
    )
  },
  {
    id: 'meta-ai',
    label: 'Pregúntale a Meta AI',
    icon: (
      <svg {...iconProps} width="26" height="26" viewBox="0 0 24 24">
        <defs>
          <linearGradient
            id="empty-chat-meta-gradient"
            x1="2"
            y1="22"
            x2="22"
            y2="2"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#0064e0" />
            <stop offset="0.5" stopColor="#8b3dff" />
            <stop offset="1" stopColor="#ff4d8f" />
          </linearGradient>
        </defs>
        <path
          d="M6.8 12c0-1.8 1.1-3 2.7-3 2.4 0 3.5 6 5.9 6 1.6 0 2.7-1.2 2.7-3s-1.1-3-2.7-3c-2.4 0-3.5 6-5.9 6-1.6 0-2.7-1.2-2.7-3Z"
          stroke="url(#empty-chat-meta-gradient)"
          strokeWidth="1.7"
        />
      </svg>
    )
  }
]

export default function EmptyChat() {
  return (
    <main className="empty-chat" aria-label="Panel de chat">
      <section className="empty-chat__card">
        <div className="empty-chat__hero">{heroIcon}</div>
        <h2 className="empty-chat__title">
          Las llamadas y videollamadas ya están disponibles
        </h2>
        <p className="empty-chat__subtitle">
          Ahora puedes hacer llamadas y unirte a ellas en WhatsApp Web.
        </p>
        <button type="button" className="empty-chat__cta">
          Ir a llamadas
        </button>
      </section>

      <div className="empty-chat__actions">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            className="empty-chat__action"
          >
            <span className="empty-chat__action-icon" aria-hidden="true">
              {action.icon}
            </span>
            <span className="empty-chat__action-label">{action.label}</span>
          </button>
        ))}
      </div>
    </main>
  )
}
