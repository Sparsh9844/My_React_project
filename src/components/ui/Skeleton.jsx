import clsx from 'clsx'

export function Skeleton({ className }) {
  return (
    <div
      className={clsx(
        'animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70',
        className,
      )}
    />
  )
}

