import React from 'react'
import ContactList from '../ContactList/ContactList'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
        <h1 className="sidebar__title">Whatsapp Web</h1>
        <ContactList/>
    </aside>
  )
}
