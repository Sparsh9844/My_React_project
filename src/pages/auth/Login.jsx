import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Container } from '../../components/layout/Container'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../context/AuthContext.jsx'
import { useState } from 'react'

export default function Login() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          Sign in to keep your wishlist and cart across sessions. (Frontend-only demo)
        </p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            const res = login({ email, password })
            if (!res.ok) {
              toast.error(res.error)
              return
            }
            toast.success('Signed in')
            const returnTo = params.get('returnTo')
            nav(returnTo || '/', { replace: true })
          }}
        >
          <div>
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Email</label>
            <input
              className="mt-2 h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Password</label>
            <input
              type="password"
              className="mt-2 h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          <Button className="w-full" type="submit">
            Sign in
          </Button>

          <div className="text-center text-sm text-zinc-600 dark:text-zinc-300">
            New here?{' '}
            <Link to="/register" className="font-semibold text-zinc-900 hover:underline dark:text-zinc-50">
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </Container>
  )
}

