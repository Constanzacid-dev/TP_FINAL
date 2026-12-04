import { createContext, useState } from "react";
import { useParams } from "react-router";

//creamos el contecto

export const ContactContext = createContext()

//creamos proveedor de contexto 
export function ContactContextProvider (props){
    

    //variable creada
    const initialContactState = [
    {
        nombre: 'Pepe',
        id: 1,
        ultima_conexion: 'Hoy 17:30',
        estado: 'Baila y se feliz que la vida es una.',
        mensajes: [
            {
                autor: 'YO',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 15:30"
            },
            {
                autor: 'Pepe',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 16:30"
            },
            {
                autor: 'YO',
                contenido: "Que tal?",
                estado: "RECIBIDO",
                fecha: "Hoy a las 19:30"
            }
        ]
     },
          {
            nombre: 'Maria',
            id: 2,
            ultima_conexion: 'Hoy 14:30',
            estado: 'Siempre de dia',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Hola!",
                    estado: "VISTO",
                    fecha: "Hoy a las 15:30"
                },
                {
                    autor: 'Pepe',
                    contenido: "Hola!",
                    estado: "VISTO",
                    fecha: "Hoy a las 16:30"
                },
                {
                    autor: 'YO',
                    contenido: "sigsag?",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 19:30"
                }
            ]
        }
    ]


    const [contacts, setContacts] = useState(initialContactState)

    function getContactById(contact_id){
    for(const contact of contacts){
        if(Number(contact.id) === Number(contact_id)){
            return contact
        }
    }
    return null
}

    function crearMensaje(user_id, content) {
        const contactoExiste = contacts.some(
            (contact) => Number(contact.id) === Number(user_id)
        )

        if (!contactoExiste) {
            return null
        }

        const nuevoMensaje = {
            autor: 'YO',
            contenido: content,
            estado: 'ENVIADO',
            fecha: `Hoy a las ${new Date().toLocaleTimeString('es-AR', {
                hour: '2-digit',
                minute: '2-digit'
            })}`
        }

        setContacts((prevContacts) =>
            prevContacts.map((contact) => {
                if (Number(contact.id) !== Number(user_id)) {
                    return contact
                }
                return {
                    ...contact,
                    mensajes: [...contact.mensajes, nuevoMensaje]
                }
            })
        )

        return nuevoMensaje
    }

    //Este providerValues es el objeto que retorna mi contexto cuando se lo quiera consumir
    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        crearMensaje: crearMensaje
    }
    return (
        <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
    )
}