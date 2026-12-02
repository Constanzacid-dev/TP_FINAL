import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link } from 'react-router'

export default function ContactList() {
const result = useContext(ContactContext)

const contacts = result.contacts

const contactListJSX = []
for(const contact of contacts){
let ultimo_mensaje = contact.mensajes[contact.mensajes.length -1].contenido
    contactListJSX.push(
      
<Link key={contact.id} to={'/contact/' + contact.id}>
    <h2>{contact.nombre}</h2>
    <p>{ultimo_mensaje}</p>
    <div>{contact.ultima_conexion}</div>
</Link>)
}
  return (
    <div>
        {contactListJSX}
    </div>
  )
}
