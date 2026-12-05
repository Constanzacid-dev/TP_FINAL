import React from 'react'
import { Link } from 'react-router'
import './ContactCard.css'

export default function ContactCard({ contact }) {
  return (
    <main className="contact-card" aria-label={`Información de ${contact.nombre}`}>
      <section className="contact-card__panel">
        <header className="contact-card__header">
          <Link
            className="contact-card__back"
            to={`/contact/${contact.id}`}
            aria-label="Volver al chat"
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
          <h2 className="contact-card__title">Info. del contacto</h2>
        </header>

        <img className="contact-card__avatar" src={contact.avatar} alt="" />
        <h1 className="contact-card__name">{contact.nombre}</h1>
        <p className="contact-card__estado">{contact.estado}</p>

        <dl className="contact-card__meta">
          <div className="contact-card__meta-item">
            <dt>Última conexión</dt>
            <dd>{contact.ultima_conexion}</dd>
          </div>
          <div className="contact-card__meta-item">
            <dt>Mensajes</dt>
            <dd>{contact.mensajes.length}</dd>
          </div>
        </dl>

        <Link className="contact-card__cta" to={`/contact/${contact.id}`}>
          Volver al chat
        </Link>
      </section>
    </main>
  )
}
