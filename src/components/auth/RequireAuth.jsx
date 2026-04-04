import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

export function RequireAuth({ children }) {
  const { user } = useAuth()
  const loc = useLocation()

  if (!user) {
    const returnTo = loc.pathname + (loc.search ?? '')
    return <Navigate to={`/login?returnTo=${encodeURIComponent(returnTo)}`} replace />
  }

  return children
}

