import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link, useLocation } from 'react-router'

const normalize = (text) =>
  text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export default function ContactList({ searchTerm = '' }) {
const location = useLocation()
const result = useContext(ContactContext)

const contacts = result.contacts

const normalizedSearch = normalize(searchTerm.trim())

const filteredContacts = normalizedSearch
  ? contacts.filter((contact) => normalize(contact.nombre).includes(normalizedSearch))
  : contacts

if (filteredContacts.length === 0) {
  return (
    <div>
      <p className="sidebar__empty">No se encontraron contactos</p>
    </div>
  )
}

const contactListJSX = []
for(const contact of filteredContacts){
let ultimo_mensaje = contact.mensajes[contact.mensajes.length -1].contenido
    contactListJSX.push(
      
<Link
  key={contact.id}
  to={{ pathname: '/contact/' + contact.id, search: location.search }}
>
    <img className="sidebar__avatar" src={contact.avatar} alt="" />
    <div className="sidebar__contact-body">
      <h2>{contact.nombre}</h2>
      <p>{ultimo_mensaje}</p>
    </div>
    <div className="sidebar__contact-time">{contact.ultima_conexion}</div>
</Link>)
}
  return (
    <div>
        {contactListJSX}
    </div>
  )
}
