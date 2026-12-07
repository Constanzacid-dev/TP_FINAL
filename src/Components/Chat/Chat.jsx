import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'
import './Chat.css'

const ESTADO_LABELS = {
  ENVIADO: 'Enviado',
  RECIBIDO: 'Recibido',
  VISTO: 'Visto'
}

function getDia(fecha) {
  const texto = String(fecha || '')

  if (texto.startsWith('Hoy')) {
    return 'Hoy'
  }

  if (texto.startsWith('Ayer')) {
    return 'Ayer'
  }

  return ''
}

function getHora(fecha) {
  const coincidencia = String(fecha || '').match(/a las (\d{1,2}:\d{2})/)
  return coincidencia ? coincidencia[1] : ''
}

function MessageStatus({ estado }) {
  const leido = estado === 'VISTO'
  const doble = estado === 'VISTO' || estado === 'RECIBIDO'
  const etiqueta = ESTADO_LABELS[estado] || 'Enviado'

  return (
    <span
      className={`chat__ticks${leido ? ' chat__ticks--read' : ''}`}
      title={etiqueta}
      aria-label={etiqueta}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 6 9 17l-5-5" />
        {doble && <path d="m22 10-7.5 7.5L13 16" />}
      </svg>
    </span>
  )
}

export default function Chat({ contact }) {
  const { crearMensaje } = useContext(ContactContext)
  const location = useLocation()
  const [texto, setTexto] = useState('')
  const messagesRef = useRef(null)
  const inputRef = useRef(null)
  let diaAnterior = ''

  useEffect(() => {
    const container = messagesRef.current
    if (container) {
      container.scrollTop = container.scrollHeight
    }
  }, [contact.id, contact.mensajes.length])

  // Ajusta el alto del input al contenido (estilo WhatsApp) hasta un máximo.
  useEffect(() => {
    const input = inputRef.current
    if (!input) return
    input.style.height = 'auto'
    input.style.height = `${Math.min(input.scrollHeight, 142)}px`
  }, [texto])

  function enviar(event) {
    event?.preventDefault()

    const contenido = texto.trim()
    if (!contenido) {
      return
    }

    const mensaje = crearMensaje(contact.id, contenido)
    if (mensaje) {
      setTexto('')
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      enviar()
    }
  }

  return (
    <main className="chat" aria-label={`Chat con ${contact.nombre}`}>
      <header className="chat__header">
        <Link
          className="chat__back"
          to={{ pathname: '/', search: location.search }}
          aria-label="Volver a la lista de contactos"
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

        <Link
          className="chat__identity"
          to={{ pathname: `/contact/${contact.id}/profile`, search: location.search }}
          aria-label={`Ver información de ${contact.nombre}`}
          title="Info. del contacto"
        >
          <img className="chat__avatar" src={contact.avatar} alt="" />
          <div className="chat__identity-text">
            <h2 className="chat__name">{contact.nombre}</h2>
            <p
              className="chat__status"
              title={`${contact.estado} · Últ. vez ${contact.ultima_conexion}`}
            >
              <span className="chat__estado">{contact.estado}</span>
              <span className="chat__status-sep" aria-hidden="true">·</span>
              <span className="chat__last-seen">Últ. vez {contact.ultima_conexion}</span>
            </p>
          </div>
        </Link>
      </header>

      <div className="chat__messages" ref={messagesRef}>
        {contact.mensajes.map((mensaje, index) => {
          const propio = mensaje.autor === 'YO'
          const dia = getDia(mensaje.fecha)
          const mostrarDia = dia !== '' && dia !== diaAnterior
          const hora = getHora(mensaje.fecha)
          const siguiente = contact.mensajes[index + 1]
          const esUltimoDelGrupo = !siguiente || (siguiente.autor === 'YO') !== propio

          if (dia !== '') {
            diaAnterior = dia
          }

          const clases = [
            'chat__message',
            propio ? 'chat__message--own' : '',
            esUltimoDelGrupo ? 'chat__message--tail' : ''
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <React.Fragment key={`${contact.id}-${index}`}>
              {mostrarDia && (
                <div className="chat__day">
                  <span>{dia}</span>
                </div>
              )}

              <div className={clases}>
                <p className="chat__message-text">{mensaje.contenido}</p>
                {(hora || propio) && (
                  <span className="chat__message-meta">
                    {hora && <span className="chat__message-time">{hora}</span>}
                    {propio && <MessageStatus estado={mensaje.estado} />}
                  </span>
                )}
              </div>
            </React.Fragment>
          )
        })}
      </div>

      <form className="chat__composer" onSubmit={enviar}>
        <button
          type="button"
          className="chat__icon-button"
          aria-label="Adjuntar archivo"
          title="Adjuntar archivo"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
          </svg>
        </button>
        <button
          type="button"
          className="chat__icon-button chat__icon-button--sticker"
          aria-label="Enviar sticker"
          title="Enviar sticker"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" />
            <path d="M15 3v6h6" />
            <path d="M10 14a3 3 0 0 0 4 0" />
          </svg>
        </button>
        <textarea
          ref={inputRef}
          className="chat__input"
          value={texto}
          onChange={(event) => setTexto(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe un mensaje"
          aria-label="Escribir mensaje"
          rows={1}
        />
        <button
          type="button"
          className="chat__icon-button"
          aria-label="Grabar audio"
          title="Grabar audio"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <path d="M12 19v3" />
          </svg>
        </button>
        <button
          type="submit"
          className="chat__send"
          aria-label="Enviar mensaje"
          disabled={!texto.trim()}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 2 11 13" />
            <path d="M22 2 15 22l-4-9-9-4 20-7z" />
          </svg>
        </button>
      </form>
    </main>
  )
}
