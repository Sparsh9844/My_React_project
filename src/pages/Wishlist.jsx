import { Link } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { ProductCard } from '../components/ProductCard'
import { useStore } from '../context/StoreContext.jsx'
import { products } from '../data/products'
import { Button } from '../components/ui/Button'

export default function Wishlist() {
  const { state } = useStore()
  const items = products.filter((p) => state.wishlist[p.id])

  return (
    <Container className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Wishlist
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Save products for later and keep a short list.
          </p>
        </div>
        <Link to="/products" className="text-sm font-semibold text-zinc-700 hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-white">
          Shop
        </Link>
      </div>

      {!items.length ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">No items yet</div>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Tap the heart on any product to save it here.
          </p>
          <div className="mt-6 flex justify-center">
            <Link to="/products">
              <Button>Browse products</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </Container>
  )
}

