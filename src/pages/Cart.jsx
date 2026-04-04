import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Button } from '../components/ui/Button'
import { useStore } from '../context/StoreContext.jsx'
import { products } from '../data/products'
import { formatMoney } from '../utils/format'

function getProductMap() {
  return new Map(products.map((p) => [p.id, p]))
}

export default function Cart() {
  const { state, setCartQty, removeFromCart } = useStore()
  const map = getProductMap()

  const items = Object.entries(state.cart)
    .map(([id, qty]) => {
      const p = map.get(id)
      if (!p) return null
      return { product: p, qty }
    })
    .filter(Boolean)

  const subtotal = items.reduce((sum, it) => sum + it.product.price * it.qty, 0)
  const shipping = subtotal > 0 ? 4.99 : 0
  const tax = subtotal > 0 ? subtotal * 0.08 : 0
  const total = subtotal + shipping + tax

  return (
    <Container className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Cart
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Review items, adjust quantities, and check totals.
          </p>
        </div>
        <Link to="/products" className="text-sm font-semibold text-zinc-700 hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-white">
          Continue shopping
        </Link>
      </div>

      {!items.length ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Your cart is empty</div>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Add something premium and come back here.
          </p>
          <div className="mt-6 flex justify-center">
            <Link to="/products">
              <Button>Shop products</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3">
            {items.map((it) => (
              <div
                key={it.product.id}
                className="flex gap-4 rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
              >
                <Link to={`/product/${it.product.id}`} className="h-24 w-28 overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
                  <img src={it.product.images[0]} alt={it.product.title} className="h-full w-full object-cover" />
                </Link>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        to={`/product/${it.product.id}`}
                        className="line-clamp-2 text-sm font-semibold text-zinc-900 hover:underline dark:text-zinc-50"
                      >
                        {it.product.title}
                      </Link>
                      <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{it.product.brand}</div>
                    </div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {formatMoney(it.product.price * it.qty)}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-2 py-1 dark:border-zinc-800 dark:bg-zinc-950">
                      <button
                        type="button"
                        onClick={() => setCartQty(it.product.id, Math.max(0, it.qty - 1))}
                        className="grid h-9 w-9 place-items-center rounded-xl text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <div className="w-10 text-center text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                        {it.qty}
                      </div>
                      <button
                        type="button"
                        onClick={() => setCartQty(it.product.id, it.qty + 1)}
                        className="grid h-9 w-9 place-items-center rounded-xl text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(it.product.id)}
                      className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-[92px] lg:self-start">
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Summary</div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-zinc-600 dark:text-zinc-300">
                  <span>Subtotal</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">{formatMoney(subtotal)}</span>
                </div>
                <div className="flex justify-between text-zinc-600 dark:text-zinc-300">
                  <span>Shipping</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">{formatMoney(shipping)}</span>
                </div>
                <div className="flex justify-between text-zinc-600 dark:text-zinc-300">
                  <span>Estimated tax</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">{formatMoney(tax)}</span>
                </div>
                <div className="my-3 border-t border-zinc-200 dark:border-zinc-800" />
                <div className="flex justify-between">
                  <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Total</span>
                  <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{formatMoney(total)}</span>
                </div>
              </div>

              <Button className="mt-5 w-full" onClick={() => alert('Demo checkout (no backend).')} type="button">
                Checkout
              </Button>
              <div className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                This is a frontend-only demo. Checkout is not connected to a backend.
              </div>
            </div>
          </div>
        </div>
      )}
    </Container>
  )
}

