import { Link } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { Button } from '../components/ui/Button'

export default function NotFound() {
  return (
    <Container className="py-12">
      <div className="mx-auto max-w-xl rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">404</div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
          The page you’re looking for doesn’t exist. Head back to the store.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/">
            <Button>Go home</Button>
          </Link>
          <Link to="/products">
            <Button variant="outline">Shop</Button>
          </Link>
        </div>
      </div>
    </Container>
  )
}

