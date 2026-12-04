import React, { useState } from 'react'
import ContactList from '../ContactList/ContactList'
import './Sidebar.css'

export default function Sidebar() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <aside className="sidebar">
        <h1 className="sidebar__title">Whatsapp Web</h1>
        <form className="sidebar__search" role="search" onSubmit={(event) => event.preventDefault()}>
          <input
            type="search"
            className="sidebar__search-input"
            placeholder="Buscar contactos"
            aria-label="Buscar contactos por nombre"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </form>
        <ContactList searchTerm={searchTerm} />
    </aside>
  )
}
