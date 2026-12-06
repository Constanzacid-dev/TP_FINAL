import React from 'react'
import { Link, useLocation } from 'react-router'
import './ContactCard.css'

export default function ContactCard({
  contact,
  title = 'Info. del contacto',
  backTo,
  meta,
  ctaTo,
  ctaLabel = 'Volver al chat',
  secondaryAction
}) {
  const location = useLocation()
  const contactPath = `/contact/${contact.id}`
  const search = location.search
  const metaItems = meta ?? [
    { label: 'Última conexión', value: contact.ultima_conexion },
    { label: 'Mensajes', value: contact.mensajes.length }
  ]

  return (
    <main className="contact-card" aria-label={`Información de ${contact.nombre}`}>
      <section className="contact-card__panel">
        <header className="contact-card__header">
          <Link
            className="contact-card__back"
            to={{ pathname: backTo ?? contactPath, search }}
            aria-label="Volver"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </Link>
          <h2 className="contact-card__title">{title}</h2>
        </header>

        <img className="contact-card__avatar" src={contact.avatar} alt="" />
        <h1 className="contact-card__name">{contact.nombre}</h1>
        <p className="contact-card__estado">{contact.estado}</p>

        <dl className="contact-card__meta">
          {metaItems.map((item) => (
            <div className="contact-card__meta-item" key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        <Link className="contact-card__cta" to={{ pathname: ctaTo ?? contactPath, search }}>
          {ctaLabel}
        </Link>

        {secondaryAction && (
          <button
            type="button"
            className="contact-card__secondary"
            onClick={secondaryAction.onClick}
          >
            {secondaryAction.label}
          </button>
        )}
      </section>
    </main>
  )
}
