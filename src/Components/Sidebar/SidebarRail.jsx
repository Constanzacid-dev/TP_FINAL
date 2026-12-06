import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import profilePhoto from '../../assets/avatars/me.svg'
import { AuthContext } from '../../Context/AuthContext'
import './SidebarRail.css'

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

const chatsIcon = (
  <svg {...iconProps}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <path d="M8 9h8M8 13h5" />
  </svg>
)

const statusIcon = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="8.6" strokeDasharray="2.4 3.2" />
    <circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none" />
  </svg>
)

const channelsIcon = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    <path d="M8.4 8.4a5.1 5.1 0 0 0 0 7.2M15.6 8.4a5.1 5.1 0 0 1 0 7.2" />
    <path d="M5.4 5.4a9.3 9.3 0 0 0 0 13.2M18.6 5.4a9.3 9.3 0 0 1 0 13.2" />
  </svg>
)

const communitiesIcon = (
  <svg {...iconProps}>
    <circle cx="9" cy="8" r="3.1" />
    <path d="M3.8 19.2a5.2 5.2 0 0 1 10.4 0" />
    <circle cx="17.2" cy="9.3" r="2.3" />
    <path d="M15.6 15.1a4.2 4.2 0 0 1 4.6 4.1" />
  </svg>
)

const settingsIcon = (
  <svg {...iconProps}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const navigationItems = [
  { id: 'chats', label: 'Chats', icon: chatsIcon, active: true },
  { id: 'estados', label: 'Estados', icon: statusIcon },
  { id: 'canales', label: 'Canales', icon: channelsIcon },
  { id: 'comunidades', label: 'Comunidades', icon: communitiesIcon }
]

export default function SidebarRail() {
  const { logout } = useContext(AuthContext)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const confirmRef = useRef(null)

  useEffect(() => {
    if (!isConfirmOpen) {
      return undefined
    }

    function handlePointerDown(event) {
      if (confirmRef.current && !confirmRef.current.contains(event.target)) {
        setIsConfirmOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsConfirmOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isConfirmOpen])

  function handleLogout() {
    setIsConfirmOpen(false)
    logout()
  }

  return (
    <nav className="sidebar-rail" aria-label="Navegación principal de WhatsApp">
      <div className="sidebar-rail__group">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar-rail__item${item.active ? ' sidebar-rail__item--active' : ''}`}
            aria-label={item.label}
            aria-current={item.active ? 'page' : undefined}
          >
            {item.icon}
          </button>
        ))}
      </div>

      <div className="sidebar-rail__group sidebar-rail__group--bottom">
        <div className="sidebar-rail__settings" ref={confirmRef}>
          <button
            type="button"
            className={`sidebar-rail__item${isConfirmOpen ? ' sidebar-rail__item--confirming' : ''}`}
            aria-label="Cerrar sesión"
            aria-haspopup="dialog"
            aria-expanded={isConfirmOpen}
            onClick={() => setIsConfirmOpen((open) => !open)}
          >
            {settingsIcon}
          </button>

          {isConfirmOpen && (
            <div
              className="sidebar-rail__confirm"
              role="dialog"
              aria-modal="false"
              aria-label="Confirmar cierre de sesión"
            >
              <p className="sidebar-rail__confirm-text">¿Cerrar sesión?</p>
              <div className="sidebar-rail__confirm-actions">
                <button
                  type="button"
                  className="sidebar-rail__confirm-button"
                  onClick={() => setIsConfirmOpen(false)}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="sidebar-rail__confirm-button sidebar-rail__confirm-button--danger"
                  onClick={handleLogout}
                >
                  Cerrar sesión
                </button>
              </div>
            </div>
          )}
        </div>

        <Link
          className="sidebar-rail__profile"
          to="/profile"
          aria-label="Mi perfil"
        >
          <span className="sidebar-rail__avatar" aria-hidden="true">
            <img className="sidebar-rail__avatar-img" src={profilePhoto} alt="" />
          </span>
        </Link>
      </div>
    </nav>
  )
}
