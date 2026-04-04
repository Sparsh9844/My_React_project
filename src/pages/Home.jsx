import { Container } from '../components/layout/Container'
import { products, categories } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { Link } from 'react-router-dom'
import { Carousel } from '../components/ui/Carousel'

const heroSlides = [
  {
    title: 'Premium picks. Fast decisions.',
    subtitle: 'A cleaner, faster Amazon-inspired shopping UI—frontend only.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=2000&q=80',
    badge: 'AuraMart · premium demo store',
    actions: [
      { label: 'Shop now', href: '/products', variant: 'primary' },
      { label: 'View wishlist', href: '/wishlist', variant: 'secondary' },
    ],
  },
  {
    title: 'Build your wishlist.',
    subtitle: 'Save items, compare later, and keep momentum.',
    image:
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=2000&q=80',
    badge: 'Micro-interactions · smooth UI',
    actions: [
      { label: 'Explore categories', href: '/products', variant: 'primary' },
      { label: 'Open cart', href: '/cart', variant: 'secondary' },
    ],
  },
]

function Hero() {
  return <Carousel slides={heroSlides} />
}

function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {categories.map((c) => (
        <Link
          key={c.id}
          to={`/products?category=${encodeURIComponent(c.id)}`}
          className="group rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            {c.name}
          </div>
          <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Browse deals
          </div>
          <div className="mt-4 h-1.5 w-10 rounded-full bg-amber-400/80 transition group-hover:w-14" />
        </Link>
      ))}
    </div>
  )
}

function ProductRow({ title, items }) {
  return (
    <div>
      <div className="mb-3 flex items-end justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h2>
        <Link to="/products" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white">
          See all
        </Link>
      </div>
      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:px-0">
        {items.map((p) => (
          <div key={p.id} className="w-[280px] flex-none sm:w-[320px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const featured = products.slice(0, 6)
  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 6)

  return (
    <Container className="space-y-10">
      <Hero />

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Shop by category
          </h2>
          <Link to="/products" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white">
            Browse all
          </Link>
        </div>
        <CategoryGrid />
      </section>

      <ProductRow title="Featured for you" items={featured} />
      <ProductRow title="Top rated" items={topRated} />
    </Container>
  )
}

