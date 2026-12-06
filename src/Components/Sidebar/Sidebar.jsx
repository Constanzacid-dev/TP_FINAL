import React, { useRef } from 'react'
import { useSearchParams } from 'react-router'
import ContactList from '../ContactList/ContactList'
import SidebarRail from './SidebarRail'
import SidebarHeader from './SidebarHeader'
import './Sidebar.css'

export default function Sidebar() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchInputRef = useRef(null)
  const searchTerm = searchParams.get('q') ?? ''

  function updateSearch(value) {
    setSearchParams(
      (prevParams) => {
        const nextParams = new URLSearchParams(prevParams)

        if (value) {
          nextParams.set('q', value)
        } else {
          nextParams.delete('q')
        }

        return nextParams
      },
      { replace: true }
    )
  }

  const handleSearchChange = (event) => {
    updateSearch(event.target.value)
  }

  const handleNewChat = () => {
    if (searchTerm) {
      updateSearch('')
    }

    searchInputRef.current?.focus()
  }

  return (
    <>
      <SidebarRail />
      <aside className="sidebar">
        <SidebarHeader onNewChat={handleNewChat} />
        <form className="sidebar__search" role="search" onSubmit={(event) => event.preventDefault()}>
          <input
            ref={searchInputRef}
            type="search"
            className="sidebar__search-input"
            placeholder="Buscar contactos"
            aria-label="Buscar contactos por nombre"
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </form>
        <ContactList searchTerm={searchTerm} />
      </aside>
    </>
  )
}
