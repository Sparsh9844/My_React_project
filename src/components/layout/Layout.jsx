import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { TopNav } from './TopNav'
import { Sidebar } from './Sidebar'

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-full">
      <TopNav onOpenSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} variant="overlay" />
      <main className="py-6">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
            <div className="hidden lg:block">
              <div className="sticky top-[92px]">
                <Sidebar open={true} onClose={() => {}} variant="static" />
              </div>
            </div>
            <div className="min-w-0">
              <Outlet />
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t border-zinc-200 py-10 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 text-sm text-zinc-500 dark:text-zinc-400 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} AuraMart</div>
            <div className="flex gap-3">
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs dark:bg-zinc-900">
                Frontend-only demo
              </span>
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs dark:bg-zinc-900">
                React + Tailwind
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

