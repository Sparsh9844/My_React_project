import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Menu, Moon, Search, ShoppingCart, Sun, User } from 'lucide-react'
import clsx from 'clsx'
import { useMemo, useState } from 'react'
import { useStore } from '../../context/StoreContext.jsx'
import { products, categories } from '../../data/products'
import { matchesQuery } from '../../utils/products'
import { Button } from '../ui/Button'
import { useAuth } from '../../context/AuthContext.jsx'

function SuggestionList({ query, onPick }) {
  const items = useMemo(() => {
    const q = query.trim()
    if (!q) return []
    return products.filter((p) => matchesQuery(p, q)).slice(0, 6)
  }, [query])

  if (!items.length) return null

  return (
    <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
      <div className="px-3 py-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
        Suggestions
      </div>
      <div className="max-h-80 overflow-auto">
        {items.map((p) => (
          <button
            key={p.id}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onPick(p)}
            className="flex w-full items-center gap-3 px-3 py-2 text-left transition hover:bg-zinc-50 dark:hover:bg-zinc-900"
          >
            <div className="h-10 w-10 overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900">
              <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">
                {p.title}
              </div>
              <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                {p.brand} · {categories.find((c) => c.id === p.category)?.name ?? p.category}
              </div>
            </div>
          </button>
        ))}
      </div>
      <div className="border-t border-zinc-200 px-3 py-2 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        Press Enter to view all results
      </div>
    </div>
  )
}

export function TopNav({ onOpenSidebar }) {
  const nav = useNavigate()
  const { state, cartCount, setQuery, toggleTheme } = useStore()
  const { user, logout } = useAuth()
  const [focus, setFocus] = useState(false)

  return (
    <div className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/75 backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-950/60">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="grid h-10 w-10 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link to="/" className="hidden sm:block">
          <span className="sr-only">Home</span>
          <span className="inline-flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
              A
            </span>
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">AuraMart</span>
          </span>
        </Link>

        <div className="relative flex-1">
          <div className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 shadow-sm focus-within:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus-within:border-zinc-700">
            <Search className="h-4 w-4 text-zinc-500" />
            <input
              value={state.query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocus(true)}
              onBlur={() => setFocus(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') nav('/products')
              }}
              placeholder="Search products, brands, categories..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
            />
            <Button
              variant="subtle"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => nav('/products')}
              type="button"
            >
              Search
            </Button>
          </div>

          {focus && (
            <SuggestionList
              query={state.query}
              onPick={(p) => {
                nav(`/product/${p.id}`)
              }}
            />
          )}
        </div>

        <nav className="hidden items-center gap-2 lg:flex">
          <NavLink
            to="/products"
            className={({ isActive }) =>
              clsx(
                'rounded-xl px-3 py-2 text-sm font-medium transition',
                isActive
                  ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50'
                  : 'text-zinc-600 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900',
              )
            }
          >
            Shop
          </NavLink>
          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              clsx(
                'rounded-xl px-3 py-2 text-sm font-medium transition',
                isActive
                  ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50'
                  : 'text-zinc-600 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900',
              )
            }
          >
            Wishlist
          </NavLink>
        </nav>

        {user ? (
          <div className="hidden items-center gap-2 lg:flex">
            <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
              <User className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
              <Link to="/account" className="max-w-[140px] truncate hover:underline">
                {user.name}
              </Link>
            </div>
            <button
              type="button"
              onClick={() => {
                logout()
                nav('/', { replace: true })
              }}
              className="grid h-10 w-10 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="hidden h-10 items-center rounded-xl border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 lg:inline-flex"
          >
            Sign in
          </Link>
        )}

        <button
          type="button"
          onClick={toggleTheme}
          className="grid h-10 w-10 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
          aria-label="Toggle theme"
        >
          {state.theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <Link
          to="/cart"
          className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          <ShoppingCart className="h-5 w-5" />
          <span className="hidden sm:inline">Cart</span>
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-amber-400 px-1 text-[11px] font-bold text-zinc-900">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  )
}

