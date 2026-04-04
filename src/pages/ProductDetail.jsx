import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import clsx from "clsx";
import toast from "react-hot-toast";
import { Container } from "../components/layout/Container";
import { Button } from "../components/ui/Button";
import { getProductById, getProductsByIds } from "../utils/products";
import { useStore } from "../context/StoreContext.jsx";
import { formatMoney } from "../utils/format";
import { ProductCard } from "../components/ProductCard";

function Stars({ value }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full;
        const halfFilled = i === full && half;
        return (
          <Star
            key={i}
            className={clsx(
              "h-4 w-4",
              filled || halfFilled
                ? "fill-amber-400 text-amber-400"
                : "text-zinc-300 dark:text-zinc-700",
            )}
          />
        );
      })}
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { state, addToCart, toggleWishlist, pushRecentlyViewed } = useStore();
  const product = useMemo(() => getProductById(id), [id]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!product) return;
    pushRecentlyViewed(product.id);
    setActiveIdx(0);
  }, [product, pushRecentlyViewed]);

  const wishlisted = product ? !!state.wishlist[product.id] : false;
  const recently = useMemo(
    () => getProductsByIds(state.recentlyViewed).filter((p) => p.id !== id),
    [state.recentlyViewed, id],
  );

  if (!product) {
    return (
      <Container className="py-10">
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Product not found
          </div>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            The product you’re trying to view doesn’t exist.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button onClick={() => nav("/products")} type="button">
              Back to shop
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  const activeImage = product.images[activeIdx] ?? product.images[0];

  return (
    <Container className="space-y-10">
      <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
        <Link
          to="/products"
          className="hover:text-zinc-900 dark:hover:text-white"
        >
          Shop
        </Link>
        <span className="text-zinc-400">/</span>
        <span className="truncate">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <div className="aspect-[4/3] bg-zinc-100 dark:bg-zinc-900">
              <img
                src={activeImage}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
            {product.images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={clsx(
                  "h-20 w-28 flex-none overflow-hidden rounded-2xl border bg-white shadow-sm transition dark:bg-zinc-950",
                  idx === activeIdx
                    ? "border-amber-400"
                    : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700",
                )}
                aria-label={`View image ${idx + 1}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {product.brand} · {product.category}
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              {product.title}
            </h1>
            <div className="mt-3 flex items-center gap-2">
              <Stars value={product.rating} />
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                ({product.ratingCount.toLocaleString()} reviews)
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400">
                  Price
                </div>
                <div className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {formatMoney(product.price)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={clsx(
                    "grid h-11 w-11 place-items-center rounded-2xl border transition",
                    wishlisted
                      ? "border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900/40 dark:bg-rose-950/40"
                      : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900",
                  )}
                  aria-label="Toggle wishlist"
                >
                  <Heart
                    className={clsx("h-5 w-5", wishlisted && "fill-rose-500")}
                  />
                </button>
                <Button
                  variant="amber"
                  className="h-11"
                  onClick={() => {
                    addToCart(product.id, 1);
                    toast.success("Added to cart");
                  }}
                  type="button"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Add to cart
                </Button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Description
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {product.description}
            </p>
            {product.tags?.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {product.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {recently.length ? (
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
          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:px-0">
            {recently.slice(0, 10).map((p) => (
              <div key={p.id} className="w-[280px] flex-none sm:w-[320px]">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </Container>
  );
}
