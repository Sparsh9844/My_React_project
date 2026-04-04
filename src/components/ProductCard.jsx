import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import clsx from 'clsx'
import { formatMoney } from '../utils/format'
import { useStore } from '../context/StoreContext.jsx'
import toast from 'react-hot-toast'

function Stars({ value }) {
  const full = Math.floor(value)
  const half = value - full >= 0.5
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full
        const halfFilled = i === full && half
        return (
          <Star
            key={i}
            className={clsx('h-4 w-4', filled || halfFilled ? 'fill-amber-400 text-amber-400' : 'text-zinc-300 dark:text-zinc-700')}
          />
        )
      })}
    </div>
  )
}

export function ProductCard({ product, compact = false }) {
  const { state, addToCart, toggleWishlist } = useStore()
  const wishlisted = !!state.wishlist[product.id]

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <Link to={`/product/${product.id}`} className="block">
        <div className={clsx('bg-zinc-100 dark:bg-zinc-900', compact ? 'aspect-[4/3]' : 'aspect-[16/10]')}>
          <img
            src={product.images[0]}
            alt={product.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
      </Link>

      <div className={clsx('p-4', compact && 'p-3')}>
        <div className="flex items-start justify-between gap-3">
          <Link to={`/product/${product.id}`} className="min-w-0">
            <p className="line-clamp-2 text-sm font-medium text-zinc-900 dark:text-zinc-50">
              {product.title}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{product.brand}</p>
          </Link>

          <button
            className={clsx(
              'grid h-9 w-9 place-items-center rounded-xl border transition',
              wishlisted
                ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900/40 dark:bg-rose-950/40'
                : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900',
            )}
            onClick={() => toggleWishlist(product.id)}
            aria-label="Toggle wishlist"
            type="button"
          >
            <Heart className={clsx('h-4 w-4', wishlisted && 'fill-rose-500')} />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Stars value={product.rating} />
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <div className="mt-2 text-base font-semibold text-zinc-900 dark:text-zinc-50">
              {formatMoney(product.price)}
            </div>
          </div>

          <button
            type="button"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-400 px-3 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-amber-300 active:scale-[0.99]"
            onClick={() => {
              addToCart(product.id, 1)
              toast.success('Added to cart')
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

