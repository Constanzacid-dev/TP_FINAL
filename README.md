# WhatsApp Web — TP Final PWI

Clon de la interfaz de WhatsApp Web desarrollado como trabajo práctico final de la
materia **PWI (UTN)**. Construida con React, React Router, Vite y CSS.

- **Deploy:** https://tp-final-ivory-eta.vercel.app
- **Repositorio:** https://github.com/Constanzacid-dev/TP_FINAL

## Desafío elegido

Replicar la experiencia de WhatsApp Web: autenticación local, listado de contactos
con búsqueda, conversaciones con burbujas y envío de mensajes, perfil de usuario y
perfil de contacto, con un diseño oscuro fiel al original y navegación por rutas.
No hay backend: los usuarios se guardan en `localStorage` y los contactos/mensajes
viven en memoria mediante un contexto.

## Funcionalidades

- Registro y login con nombre, email y teléfono (sin contraseña, es un TP).
- Sesión persistente en `localStorage` y cierre de sesión con confirmación.
- Listado de 10 contactos con avatar, último mensaje y hora.
- Búsqueda de contactos por nombre (ignora acentos y mayúsculas) usando `?q=`.
- Chat con burbujas propias/ajenas, separadores de día, hora y estado (visto/recibido/enviado).
- Envío de mensajes que actualiza la conversación y la posición en la lista.
- Perfil propio (`/profile`) y perfil de cada contacto.
- Página 404 personalizada y rutas protegidas (redirigen a `/login`).
- Responsive de 320px a 2000px y estilos accesibles.

## Librerías usadas

| Librería | Versión | Uso |
|---|---|---|
| `react` / `react-dom` | 19.3.1 | UI y render |
| `react-router` | 8.5.1 | Enrutamiento SPA, rutas anidadas, query params |
| `vite` | 8.3.6 | Bundler y servidor de desarrollo |
| `@vitejs/plugin-react` | 6.1.2 | Soporte JSX/Fast Refresh |

**Estilos:** CSS con **Flexbox** para el layout, variables, `clamp()`, media queries y
`:focus-visible`.

## Estructura del proyecto

```
src/
  Components/   Navbar, Sidebar, SidebarHeader, SidebarRail, ContactList,
                ContactCard, Chat, EmptyChat, RouteGuards
  Context/      AuthContext, ContactContext, ContactDetailContext
  Screens/      LoginScreen, RegisterScreen, HomeScreen, ProfileScreen,
                ContactDetailScreen, ContactProfileScreen, NotFoundScreen
  assets/       avatares SVG, logo y wallpaper
```

## Rutas y navegación

| Ruta | Pantalla | Acceso |
|---|---|---|
| `/login` | Login | Público (redirige si hay sesión) |
| `/register` | Registro | Público (redirige si hay sesión) |
| `/` y `/home` | Lista de contactos | Requiere sesión |
| `/contact/:contact_id` | Chat del contacto | Requiere sesión |
| `/contact/:contact_id/profile` | Perfil del contacto | Requiere sesión |
| `/profile` | Mi perfil | Requiere sesión |
| `*` | 404 | Siempre |

**Parámetros de búsqueda:** el buscador del sidebar escribe `?q=<texto>` con
`useSearchParams`. El término se mantiene al entrar y salir de un chat
(`useLocation` + `Link` con `search`), así que al volver la lista sigue filtrada.

**Rutas anidadas:** `ContactDetailContextProvider` actúa como layout route: lee
`:contact_id` con `useParams`, busca el contacto en `ContactContext` y expone el
resultado vía `Outlet`.

## Estados y contextos

- `AuthContext`: usuario de sesión, `login`, `register`, `logout` (persistido).
- `ContactContext`: contactos, `getContactById` y `crearMensaje`.
- `ContactDetailContext`: contacto seleccionado según la URL.
- Estados locales con `useState`: formularios de login/registro, texto del chat,
  buscador, menú de cierre de sesión y errores de validación.

## Responsividad

- Breakpoints en 900px, 1000px, 480px y 380px.
- En móvil el rail y el panel vacío se ocultan y el sidebar ocupa el 100%.
- Uso de `clamp()` para tipografías y anchos, y `text-overflow: ellipsis` para
  nombres y mensajes largos.
- Probado en anchos de 320, 375, 768, 1024, 1440 y 2000px.

## Accesibilidad

- `:focus-visible` con outline visible en todos los controles.
- HTML semántico (`header`, `main`, `nav`, `aside`) y `lang="es"`.
- `aria-label` en iconos, `aria-hidden` en SVG decorativos, `role="alert"` en
  errores, `aria-current` en navegación y `aria-expanded` en el menú.
- Labels reales en los formularios y contraste AA verificado.

## Botones decorativos (no interactivos)

Parte de la interfaz replica elementos de WhatsApp Web con fines **solo visuales**.
Estos botones existen, se ven y reciben foco, pero **no ejecutan ninguna acción**
porque no forman parte del alcance del TP:

| Ubicación | Botón | Comportamiento |
|---|---|---|
| Rail lateral | Chats, Estados, Canales, Comunidades | Decorativos |
| Sidebar (cabecera) | Menú (⋮) | Decorativo |
| Chat (composer) | Adjuntar archivo | Decorativo |
| Chat (composer) | Enviar sticker | Decorativo |
| Chat (composer) | Grabar audio | Decorativo |

Sí son funcionales: "Nuevo chat" (filtra/enfoca el buscador), "Mi perfil",
"Cerrar sesión" (con confirmación), "Enviar mensaje" y todos los enlaces de
navegación.

## Instalación

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción en /dist
npm run preview  # previsualiza el build
```
