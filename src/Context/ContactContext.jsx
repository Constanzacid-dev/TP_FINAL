import { createContext, useState } from "react";
import { useParams } from "react-router";

import pepeAvatar from '../assets/avatars/pepe.svg'
import mariaAvatar from '../assets/avatars/maria.svg'
import gloriaAvatar from '../assets/avatars/gloria.svg'
import reynaAvatar from '../assets/avatars/reyna.svg'
import juanAvatar from '../assets/avatars/juan.svg'
import luciaAvatar from '../assets/avatars/lucia.svg'
import carlosAvatar from '../assets/avatars/carlos.svg'
import sofiaAvatar from '../assets/avatars/sofia.svg'
import martinAvatar from '../assets/avatars/martin.svg'
import valentinaAvatar from '../assets/avatars/valentina.svg'

//creamos el contecto

export const ContactContext = createContext()

//creamos proveedor de contexto 
export function ContactContextProvider (props){
    

    //variable creada
    const initialContactState = [
        {
            nombre: 'Pepe',
            avatar: pepeAvatar,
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
            avatar: mariaAvatar,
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
                    autor: 'Maria',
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
        },
        {
            nombre: 'Gloria',
            avatar: gloriaAvatar,
            id: 3,
            ultima_conexion: 'Hoy 16:15',
            estado: 'Amante de los animales',
            mensajes: [
                {
                    autor: 'Gloria',
                    contenido: "Hola! Como estas?",
                    estado: "VISTO",
                    fecha: "Hoy a las 14:10"
                },
                {
                    autor: 'YO',
                    contenido: "Todo bien, y vos?",
                    estado: "VISTO",
                    fecha: "Hoy a las 14:25"
                },
                {
                    autor: 'Gloria',
                    contenido: "Genial, hablamos luego",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 16:15"
                }
            ]
        },
        {
            nombre: 'Reyna',
            avatar: reynaAvatar,
            id: 4,
            ultima_conexion: 'Ayer 21:40',
            estado: 'Viviendo el presente',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Hola Reyna, como va todo?",
                    estado: "VISTO",
                    fecha: "Ayer a las 20:10"
                },
                {
                    autor: 'Reyna',
                    contenido: "Todo tranquilo por suerte",
                    estado: "VISTO",
                    fecha: "Ayer a las 21:00"
                },
                {
                    autor: 'YO',
                    contenido: "Me alegro!",
                    estado: "RECIBIDO",
                    fecha: "Ayer a las 21:40"
                }
            ]
        },
        {
            nombre: 'Juan',
            avatar: juanAvatar,
            id: 5,
            ultima_conexion: 'Hoy 09:05',
            estado: 'Trabajando duro',
            mensajes: [
                {
                    autor: 'Juan',
                    contenido: "Nos vemos manana en la oficina?",
                    estado: "VISTO",
                    fecha: "Hoy a las 08:40"
                },
                {
                    autor: 'YO',
                    contenido: "Si, a las 9 estoy",
                    estado: "VISTO",
                    fecha: "Hoy a las 08:55"
                },
                {
                    autor: 'Juan',
                    contenido: "Perfecto",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 09:05"
                }
            ]
        },
        {
            nombre: 'Lucía',
            avatar: luciaAvatar,
            id: 6,
            ultima_conexion: 'Hoy 12:20',
            estado: 'Café y buenos libros',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Que libro estas leyendo?",
                    estado: "VISTO",
                    fecha: "Hoy a las 11:50"
                },
                {
                    autor: 'Lucía',
                    contenido: "Uno de misterio, esta buenisimo",
                    estado: "VISTO",
                    fecha: "Hoy a las 12:05"
                },
                {
                    autor: 'YO',
                    contenido: "Pasame el titulo despues",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 12:20"
                }
            ]
        },
        {
            nombre: 'Carlos',
            avatar: carlosAvatar,
            id: 7,
            ultima_conexion: 'Ayer 18:50',
            estado: 'Fanático del fútbol',
            mensajes: [
                {
                    autor: 'Carlos',
                    contenido: "Viste el partido de ayer?",
                    estado: "VISTO",
                    fecha: "Ayer a las 18:10"
                },
                {
                    autor: 'YO',
                    contenido: "Si, increible lo que jugaron",
                    estado: "VISTO",
                    fecha: "Ayer a las 18:30"
                },
                {
                    autor: 'Carlos',
                    contenido: "Vamos por la copa",
                    estado: "RECIBIDO",
                    fecha: "Ayer a las 18:50"
                }
            ]
        },
        {
            nombre: 'Sofía',
            avatar: sofiaAvatar,
            id: 8,
            ultima_conexion: 'Hoy 11:10',
            estado: 'Cocinera de corazón',
            mensajes: [
                {
                    autor: 'Sofía',
                    contenido: "Te dejo la receta de las tortas fritas",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:40"
                },
                {
                    autor: 'YO',
                    contenido: "Gracias! Las hago el finde",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:55"
                },
                {
                    autor: 'Sofía',
                    contenido: "Despues contame como salieron",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 11:10"
                }
            ]
        },
        {
            nombre: 'Martín',
            avatar: martinAvatar,
            id: 9,
            ultima_conexion: 'Ayer 20:30',
            estado: 'Música todo el día',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Que tema me recomendas?",
                    estado: "VISTO",
                    fecha: "Ayer a las 19:50"
                },
                {
                    autor: 'Martín',
                    contenido: "Escuchate el ultimo disco de la banda",
                    estado: "VISTO",
                    fecha: "Ayer a las 20:10"
                },
                {
                    autor: 'YO',
                    contenido: "Dale, lo busco",
                    estado: "RECIBIDO",
                    fecha: "Ayer a las 20:30"
                }
            ]
        },
        {
            nombre: 'Valentina',
            avatar: valentinaAvatar,
            id: 10,
            ultima_conexion: 'Hoy 08:45',
            estado: 'Viajera incansable',
            mensajes: [
                {
                    autor: 'Valentina',
                    contenido: "Ya volvi del viaje!",
                    estado: "VISTO",
                    fecha: "Hoy a las 08:20"
                },
                {
                    autor: 'YO',
                    contenido: "Que bueno! Como la pasaste?",
                    estado: "VISTO",
                    fecha: "Hoy a las 08:35"
                },
                {
                    autor: 'Valentina',
                    contenido: "Espectacular, te muestro las fotos",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 08:45"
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

        const horaEnvio = new Date().toLocaleTimeString('es-AR', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        })

        const nuevoMensaje = {
            autor: 'YO',
            contenido: content,
            estado: 'ENVIADO',
            fecha: `Hoy a las ${horaEnvio}`
        }

        setContacts((prevContacts) => {
            const contactoActualizado = prevContacts.find(
                (contact) => Number(contact.id) === Number(user_id)
            )

            if (!contactoActualizado) {
                return prevContacts
            }

            const contactosRestantes = prevContacts.filter(
                (contact) => Number(contact.id) !== Number(user_id)
            )

            return [
                {
                    ...contactoActualizado,
                    ultima_conexion: `Hoy ${horaEnvio}`,
                    mensajes: [...contactoActualizado.mensajes, nuevoMensaje]
                },
                ...contactosRestantes
            ]
        })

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