import { Link } from 'react-router-dom'

export function Logo() {
  return (
    <Link to="/" className="group inline-flex items-center gap-2">
      <div className="grid h-9 w-9 place-items-center rounded-2xl bg-zinc-900 text-white shadow-sm transition group-hover:scale-[1.02] dark:bg-white dark:text-zinc-900">
        A
      </div>
      <div className="leading-tight">
        <div className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          AuraMart
        </div>
        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Premium picks</div>
      </div>
    </Link>
  )
}

