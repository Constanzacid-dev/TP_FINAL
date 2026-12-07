import React from 'react'
import { Link } from 'react-router'
import meAvatar from '../../assets/avatars/me.svg'

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  focusable: 'false',
  'aria-hidden': true
}

const newChatIcon = (
  <svg {...iconProps}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M12 8v6M9 11h6" />
  </svg>
)

const menuIcon = (
  <svg {...iconProps} fill="currentColor" stroke="none">
    <circle cx="12" cy="5" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="12" cy="19" r="1.7" />
  </svg>
)

export default function SidebarHeader({ onNewChat }) {
  return (
    <header className="sidebar__header">
      <h1 className="sidebar__title">
        <span className="sidebar__title-text">WhatsApp</span>
      </h1>

      <div className="sidebar__actions">
        <button
          type="button"
          className="sidebar__action sidebar__action--menu"
          aria-label="Menú"
        >
          {menuIcon}
        </button>

        <button
          type="button"
          className="sidebar__action"
          aria-label="Nuevo chat"
          onClick={onNewChat}
        >
          {newChatIcon}
        </button>

        <Link
          className="sidebar__action sidebar__profile-action"
          to="/profile"
          aria-label="Mi perfil"
          title="Mi perfil"
        >
          <img className="sidebar__profile-avatar" src={meAvatar} alt="" />
        </Link>
      </div>
    </header>
  )
}
