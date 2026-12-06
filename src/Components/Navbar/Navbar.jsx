import React from 'react'
import { Link } from 'react-router'
import whatsappLogo from '../../assets/whatsapp.svg'
import './Navbar.css'

export default function Navbar({ title = 'WhatsApp', actionLabel, actionTo }) {
  return (
    <header className="navbar">
      <Link className="navbar__brand" to="/" aria-label="Ir al inicio">
        <img className="navbar__logo" src={whatsappLogo} alt="" />
        <span className="navbar__title">{title}</span>
      </Link>

      {actionLabel && actionTo && (
        <Link className="navbar__action" to={actionTo}>
          {actionLabel}
        </Link>
      )}
    </header>
  )
}
