import React from 'react'
import { Link } from 'react-router'
import './NotFoundScreen.css'

export default function NotFoundScreen() {
  return (
    <main className="not-found">
      <p className="not-found__code" aria-hidden="true">404</p>
      <h1 className="not-found__title">Página no encontrada</h1>
      <p className="not-found__text">
        La página que buscás no existe o fue movida.
      </p>
      <Link className="not-found__link" to="/">
        Volver al inicio
      </Link>
    </main>
  )
}
