import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { readJson, writeJson } from '../utils/storage'

const STORAGE_KEY = 'auramart.auth.v1'

const initial = {
  user: /** @type {{ email: string, name: string } | null} */ (null),
  users: /** @type {Array<{ email: string, name: string, password: string }>} */ ([]),
}

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload }
    case 'REGISTER': {
      const exists = state.users.some((u) => u.email.toLowerCase() === action.user.email.toLowerCase())
      if (exists) return state
      const users = [action.user, ...state.users]
      return { ...state, users, user: { email: action.user.email, name: action.user.name } }
    }
    case 'LOGIN': {
      const match = state.users.find(
        (u) => u.email.toLowerCase() === action.email.toLowerCase() && u.password === action.password,
      )
      if (!match) return state
      return { ...state, user: { email: match.email, name: match.name } }
    }
    case 'LOGOUT':
      return { ...state, user: null }
    default:
      return state
  }
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial)

  useEffect(() => {
    const saved = readJson(STORAGE_KEY, null)
    if (saved) dispatch({ type: 'HYDRATE', payload: saved })
  }, [])

  useEffect(() => {
    writeJson(STORAGE_KEY, state)
  }, [state])

  const api = useMemo(() => {
    return {
      user: state.user,
      register: ({ name, email, password }) => {
        const user = { name, email, password }
        const exists = state.users.some((u) => u.email.toLowerCase() === email.toLowerCase())
        if (exists) return { ok: false, error: 'Email already registered' }
        dispatch({ type: 'REGISTER', user })
        return { ok: true }
      },
      login: ({ email, password }) => {
        const match = state.users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
        )
        if (!match) return { ok: false, error: 'Invalid email or password' }
        dispatch({ type: 'LOGIN', email, password })
        return { ok: true }
      },
      logout: () => dispatch({ type: 'LOGOUT' }),
    }
  }, [state.user, state.users])

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

