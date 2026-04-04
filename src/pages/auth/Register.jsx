import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Container } from '../../components/layout/Container'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../context/AuthContext.jsx'
import { useState } from 'react'

export default function Register() {
  const nav = useNavigate()
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Create account
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          This is a local demo auth (saved in your browser only).
        </p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            if (name.trim().length < 2) return toast.error('Please enter your name')
            if (!email.includes('@')) return toast.error('Please enter a valid email')
            if (password.length < 6) return toast.error('Password must be at least 6 characters')
            const res = register({ name: name.trim(), email: email.trim(), password })
            if (!res.ok) return toast.error(res.error)
            toast.success('Account created')
            nav('/', { replace: true })
          }}
        >
          <div>
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Name</label>
            <input
              className="mt-2 h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
            />
          </div>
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
              placeholder="Create a password"
              autoComplete="new-password"
            />
          </div>

          <Button className="w-full" type="submit">
            Create account
          </Button>

          <div className="text-center text-sm text-zinc-600 dark:text-zinc-300">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-zinc-900 hover:underline dark:text-zinc-50">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </Container>
  )
}

