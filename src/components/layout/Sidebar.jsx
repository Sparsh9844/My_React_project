import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import clsx from 'clsx'
import { categories } from '../../data/products'

function SidebarContent({ onNavigate }) {
  return (
    <nav className="p-3">
      <NavLink
        to="/account"
        onClick={onNavigate}
        className={({ isActive }) =>
          clsx(
            'block rounded-xl px-3 py-2 text-sm font-medium transition',
            isActive
              ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50'
              : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900',
          )
        }
      >
        Account
      </NavLink>
      <NavLink
        to="/products"
        onClick={onNavigate}
        className={({ isActive }) =>
          clsx(
            'block rounded-xl px-3 py-2 text-sm font-medium transition',
            isActive
              ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50'
              : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900',
          )
        }
      >
        All products
      </NavLink>

      <div className="mt-4 px-3 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Categories
      </div>
      <div className="mt-2 space-y-1">
        {categories.map((c) => (
          <NavLink
            key={c.id}
            to={`/products?category=${encodeURIComponent(c.id)}`}
            onClick={onNavigate}
            className={({ isActive }) =>
              clsx(
                'block rounded-xl px-3 py-2 text-sm transition',
                isActive
                  ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50'
                  : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900',
              )
            }
          >
            {c.name}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export function Sidebar({ open, onClose, variant = 'overlay' }) {
  if (variant === 'static') {
    return (
      <aside className="rounded-3xl border border-zinc-200 bg-white p-2 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="px-3 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Browse</div>
        <SidebarContent onNavigate={() => {}} />
      </aside>
    )
  }

  return (
    <>
      <div
        className={clsx(
          'fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={clsx(
          'fixed left-0 top-0 z-50 h-full w-[320px] max-w-[85vw] transform border-r border-zinc-200 bg-white shadow-xl transition duration-300 dark:border-zinc-800 dark:bg-zinc-950',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="Sidebar"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Browse</div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-xl border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <SidebarContent onNavigate={onClose} />
      </aside>
    </>
  )
}

