import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Container } from "../components/layout/Container";
import { ProductCard } from "../components/ProductCard";
import { Skeleton } from "../components/ui/Skeleton";
import { categories, products } from "../data/products";
import { matchesQuery } from "../utils/products";
import { clamp } from "../utils/format";
import { useStore } from "../context/StoreContext.jsx";

function parseNum(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function Filters({ value, onChange }) {
  const { category, minPrice, maxPrice, minRating, sort } = value;

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        Filters
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
            Category
          </label>
          <select
            className="mt-2 h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700"
            value={category}
            onChange={(e) => onChange({ category: e.target.value })}
          >
            <option value="">All</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
              Min price
            </label>
            <input
              inputMode="decimal"
              className="mt-2 h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700"
              value={minPrice}
              onChange={(e) => onChange({ minPrice: e.target.value })}
              placeholder="₹0"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
              Max price
            </label>
            <input
              inputMode="decimal"
              className="mt-2 h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700"
              value={maxPrice}
              onChange={(e) => onChange({ maxPrice: e.target.value })}
              placeholder="₹50000"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
            Minimum rating
          </label>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={minRating}
              onChange={(e) => onChange({ minRating: e.target.value })}
              className="w-full accent-amber-400"
            />
            <div className="w-12 rounded-xl bg-zinc-100 px-2 py-1 text-center text-xs font-semibold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
              {Number(minRating).toFixed(1)}
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
            Sort
          </label>
          <select
            className="mt-2 h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700"
            value={sort}
            onChange={(e) => onChange({ sort: e.target.value })}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating-desc">Rating: high to low</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const nav = useNavigate();
  const [params, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const { state } = useStore();

  const filterState = useMemo(() => {
    return {
      category: params.get("category") ?? "",
      minPrice: params.get("minPrice") ?? "",
      maxPrice: params.get("maxPrice") ?? "",
      minRating: params.get("minRating") ?? "0",
      sort: params.get("sort") ?? "featured",
    };
  }, [params]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, [params]);

  const filtered = useMemo(() => {
    const minPrice = clamp(parseNum(filterState.minPrice, 0), 0, 999999);
    const maxPrice = clamp(parseNum(filterState.maxPrice, 999999), 0, 999999);
    const minRating = clamp(parseNum(filterState.minRating, 0), 0, 5);
    const category = filterState.category;

    let items = products
      .filter((p) => matchesQuery(p, state.query))
      .filter((p) => (category ? p.category === category : true))
      .filter((p) => {
        const priceInINR = p.price * 83;
        return priceInINR >= minPrice && priceInINR <= maxPrice;
      })
      .filter((p) => p.rating >= minRating);

    switch (filterState.sort) {
      case "price-asc":
        items = [...items].sort((a, b) => a.price * 83 - b.price * 83);
        break;
      case "price-desc":
        items = [...items].sort((a, b) => b.price * 83 - a.price * 83);
        break;
      case "rating-desc":
        items = [...items].sort((a, b) => b.rating - a.rating);
        break;
      default:
        items = [...items].sort((a, b) => b.ratingCount - a.ratingCount);
        break;
    }
    return items;
  }, [filterState, state.query]);

  function patchParams(patch) {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (v === "" || v == null) next.delete(k);
      else next.set(k, String(v));
    }
    setLoading(true);
    setParams(next, { replace: true });
  }

  return (
    <Container>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Shop
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Filter, sort, and discover premium picks.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            nav("/products", { replace: true });
            setParams(new URLSearchParams(), { replace: true });
          }}
          className="hidden rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 sm:inline-flex"
        >
          Reset
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
        <div className="lg:sticky lg:top-[92px] lg:self-start">
          <Filters
            value={filterState}
            onChange={(patch) => patchParams(patch)}
          />
        </div>

        <div>
          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <Skeleton className="aspect-[16/10] w-full" />
                  <Skeleton className="mt-4 h-4 w-5/6" />
                  <Skeleton className="mt-2 h-3 w-2/3" />
                  <Skeleton className="mt-4 h-10 w-full" />
                </div>
              ))}
            </div>
          ) : filtered.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                No results
              </div>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                Try adjusting filters or resetting to see more products.
              </p>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
