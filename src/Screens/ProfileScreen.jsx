import React, { useContext } from 'react'
import { AuthContext } from '../Context/AuthContext'
import Sidebar from '../Components/Sidebar/Sidebar'
import ContactCard from '../Components/ContactCard/ContactCard'
import meAvatar from '../assets/avatars/me.svg'

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext)

  if (!user) {
    return null
  }

  const profile = {
    nombre: user.nombre,
    avatar: meAvatar,
    email: user.email,
    telefono: user.telefono,
    estado: 'Disponible'
  }

  return (
    <div className="contact-detail">
      <Sidebar />
      <ContactCard
        contact={profile}
        title="Mi perfil"
        backTo="/"
        ctaTo="/"
        ctaLabel="Volver a los chats"
        meta={[
          { label: 'Email', value: profile.email || 'No especificado' },
          { label: 'Teléfono', value: profile.telefono || 'No especificado' }
        ]}
        secondaryAction={{ label: 'Cerrar sesión', onClick: logout }}
      />
    </div>
  )
}
