import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Container } from '../components/layout/Container'
import { Button } from '../components/ui/Button'
import { useAuth } from '../context/AuthContext.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { getProductsByIds } from '../utils/products'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'

export default function Account() {
  const nav = useNavigate()
  const { user, logout } = useAuth()
  const { state } = useStore()

  const wishlist = products.filter((p) => state.wishlist[p.id]).slice(0, 6)
  const recently = getProductsByIds(state.recentlyViewed).slice(0, 6)

  return (
    <Container className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Account
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Manage your demo profile and saved items.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            logout()
            toast.success('Signed out')
            nav('/', { replace: true })
          }}
          type="button"
        >
          Sign out
        </Button>
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Profile</div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-900">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Name</div>
            <div className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {user?.name}
            </div>
          </div>
          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-900">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Email</div>
            <div className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {user?.email}
            </div>
          </div>
        </div>
        <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
          Auth is frontend-only and stored in your browser.
        </div>
      </div>

      <section className="space-y-3">
        <div className="flex items-end justify-between">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Wishlist
          </h2>
          <Link
            to="/wishlist"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            View all
          </Link>
        </div>
        {wishlist.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {wishlist.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            No wishlist items yet. Tap the heart on any product to save it.
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="flex items-end justify-between">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Recently viewed
          </h2>
          <Link
            to="/products"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            Shop more
          </Link>
        </div>
        {recently.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {recently.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            Nothing viewed yet. Open a product to see it here.
          </div>
        )}
      </section>
    </Container>
  )
}

