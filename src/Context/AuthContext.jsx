import { createContext, useCallback, useEffect, useMemo, useState } from 'react'

export const AuthContext = createContext()

const PROFILES_KEY = 'wa_profiles'
const LEGACY_USERS_KEY = 'wa_users'
const SESSION_KEY = 'wa_session'

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function createUserId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return String(Date.now())
}

function toSessionUser(profile) {
  return {
    id: profile.id,
    nombre: profile.nombre,
    email: profile.email,
    telefono: profile.telefono
  }
}

function upsertProfile({ nombre, email, telefono }) {
  const profiles = readStorage(PROFILES_KEY, [])
  const normalizedEmail = email.trim().toLowerCase()
  const existingProfile = profiles.find(
    (candidate) => candidate.email === normalizedEmail
  )

  const profile = {
    id: existingProfile?.id ?? createUserId(),
    nombre: nombre.trim(),
    email: normalizedEmail,
    telefono:
      telefono === undefined
        ? existingProfile?.telefono ?? ''
        : telefono.trim()
  }

  const nextProfiles = existingProfile
    ? profiles.map((candidate) =>
        candidate.email === normalizedEmail ? profile : candidate
      )
    : [...profiles, profile]

  writeStorage(PROFILES_KEY, nextProfiles)

  return profile
}

export function AuthContextProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(SESSION_KEY, null))

  // La versión anterior guardaba contraseñas en esta clave; ya no se usan.
  useEffect(() => {
    localStorage.removeItem(LEGACY_USERS_KEY)
  }, [])

  const startSession = useCallback((profile) => {
    const sessionUser = toSessionUser(profile)
    writeStorage(SESSION_KEY, sessionUser)
    setUser(sessionUser)
  }, [])

  const login = useCallback(
    (nombre, email) => {
      const cleanName = nombre.trim()

      if (!cleanName || !email.trim()) {
        return { ok: false, error: 'Completá tu nombre y tu email.' }
      }

      const profile = upsertProfile({ nombre: cleanName, email })
      startSession(profile)

      return { ok: true }
    },
    [startSession]
  )

  const register = useCallback(
    ({ nombre, email, telefono }) => {
      const cleanName = nombre.trim()

      if (!cleanName || !email.trim()) {
        return { ok: false, error: 'Completá tu nombre y tu email.' }
      }

      const profile = upsertProfile({
        nombre: cleanName,
        email,
        telefono
      })
      startSession(profile)

      return { ok: true }
    },
    [startSession]
  )

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout
    }),
    [user, login, register, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
