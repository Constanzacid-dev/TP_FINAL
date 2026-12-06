import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'
import { AuthContext } from '../Context/AuthContext'
import './AuthScreen.css'

export default function LoginScreen() {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const result = login(nombre, email)

    if (!result.ok) {
      setError(result.error)
      return
    }

    navigate('/', { replace: true })
  }

  return (
    <div className="auth-screen">
      <Navbar actionLabel="Crear cuenta" actionTo="/register" />

      <main className="auth-screen__main">
        <section className="auth-card" aria-labelledby="login-title">
          <h1 className="auth-card__title" id="login-title">Iniciar sesión</h1>
          <p className="auth-card__subtitle">
            Ingresá con tu nombre y email para continuar.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-field">
              <span className="auth-field__label">Nombre</span>
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                autoComplete="name"
                value={nombre}
                onChange={(event) => setNombre(event.target.value)}
                required
              />
            </label>

            <label className="auth-field">
              <span className="auth-field__label">Correo electrónico</span>
              <input
                type="email"
                name="email"
                placeholder="tu@email.com"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>

            {error && (
              <p className="auth-form__error" role="alert">
                {error}
              </p>
            )}

            <button className="auth-form__submit" type="submit">
              Iniciar sesión
            </button>
          </form>

          <p className="auth-card__switch">
            ¿No tenés cuenta? <Link to="/register">Crear una</Link>
          </p>
        </section>
      </main>
    </div>
  )
}
