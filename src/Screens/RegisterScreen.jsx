import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'
import { AuthContext } from '../Context/AuthContext'
import './AuthScreen.css'

const initialForm = {
  nombre: '',
  email: '',
  telefono: ''
}

export default function RegisterScreen() {
  const { register } = useContext(AuthContext)
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prevForm) => ({ ...prevForm, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!form.nombre.trim()) {
      setError('Ingresá tu nombre.')
      return
    }

    if (!form.email.trim()) {
      setError('Ingresá tu email.')
      return
    }

    if (!form.telefono.trim()) {
      setError('Ingresá tu teléfono.')
      return
    }

    const result = register({
      nombre: form.nombre,
      email: form.email,
      telefono: form.telefono
    })

    if (!result.ok) {
      setError(result.error)
      return
    }

    navigate('/', { replace: true })
  }

  return (
    <div className="auth-screen">
      <Navbar actionLabel="Iniciar sesión" actionTo="/login" />

      <main className="auth-screen__main">
        <section className="auth-card" aria-labelledby="register-title">
          <h1 className="auth-card__title" id="register-title">Crear cuenta</h1>
          <p className="auth-card__subtitle">
            Completá tus datos para empezar a usar WhatsApp.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-field">
              <span className="auth-field__label">Nombre</span>
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                autoComplete="name"
                value={form.nombre}
                onChange={handleChange}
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
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="auth-field">
              <span className="auth-field__label">Teléfono</span>
              <input
                type="tel"
                name="telefono"
                placeholder="+54 9 11 1234-5678"
                autoComplete="tel"
                value={form.telefono}
                onChange={handleChange}
                required
              />
            </label>

            {error && (
              <p className="auth-form__error" role="alert">
                {error}
              </p>
            )}

            <button className="auth-form__submit" type="submit">
              Crear cuenta
            </button>
          </form>

          <p className="auth-card__switch">
            ¿Ya tenés cuenta? <Link to="/login">Iniciar sesión</Link>
          </p>
        </section>
      </main>
    </div>
  )
}
