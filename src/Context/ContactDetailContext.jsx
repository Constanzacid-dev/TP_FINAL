import { createContext, useContext } from "react";
import { Outlet, useParams } from "react-router";
import { ContactContext } from "./ContactContext";


export const ContactDetailContext = createContext()

export function ContactDetailContextProvider() {
    console.log("Contexto de detalle de contacto ACTIVADO")

    const parametros_url = useParams()
    console.log("Los parametros de esta URL son", parametros_url)

    const contactContextValues = useContext(ContactContext)
    const contact_selected = contactContextValues.getContactById(parametros_url.contact_id)

console.log(contact_selected)

    const providerValues = {
        contact_selected: contact_selected
    }
    return (
        <ContactDetailContext.Provider
        value={providerValues}
        >
            <Outlet/>
        </ContactDetailContext.Provider>

    )
    
}