import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import Sidebar from '../Components/Sidebar/Sidebar'
import Chat from '../Components/Chat/Chat'
import './ContactDetailScreen.css'

export default function ContactDetailScreen() {
  const { contact_selected } = useContext(ContactDetailContext)

  if (!contact_selected) {
    return (
      <div className="contact-detail">
        <Sidebar />
        <main className="contact-detail__missing">
          <p>No encontramos el contacto solicitado.</p>
          <Link to="/">Volver a la lista de contactos</Link>
        </main>
      </div>
    )
  }

  return (
    <div className="contact-detail">
      <Sidebar />
      <Chat key={contact_selected.id} contact={contact_selected} />
    </div>
  )
}
