import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { readJson, writeJson } from '../utils/storage'

const STORAGE_KEY = 'auramart.store.v1'

const initialState = {
  cart: /** @type {Record<string, number>} */ ({}),
  wishlist: /** @type {Record<string, true>} */ ({}),
  recentlyViewed: /** @type {string[]} */ ([]),
  theme: /** @type {'light'|'dark'} */ ('light'),
  query: '',
}

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload }
    case 'SET_QUERY':
      return { ...state, query: action.query }
    case 'TOGGLE_THEME': {
      const next = state.theme === 'dark' ? 'light' : 'dark'
      return { ...state, theme: next }
    }
    case 'CART_ADD': {
      const nextQty = (state.cart[action.id] ?? 0) + (action.qty ?? 1)
      return { ...state, cart: { ...state.cart, [action.id]: nextQty } }
    }
    case 'CART_SET_QTY': {
      const qty = Math.max(0, action.qty)
      const next = { ...state.cart }
      if (qty === 0) delete next[action.id]
      else next[action.id] = qty
      return { ...state, cart: next }
    }
    case 'CART_REMOVE': {
      const next = { ...state.cart }
      delete next[action.id]
      return { ...state, cart: next }
    }
    case 'WISHLIST_TOGGLE': {
      const next = { ...state.wishlist }
      if (next[action.id]) delete next[action.id]
      else next[action.id] = true
      return { ...state, wishlist: next }
    }
    case 'RECENTLY_VIEWED_PUSH': {
      const deduped = [action.id, ...state.recentlyViewed.filter((x) => x !== action.id)]
      return { ...state, recentlyViewed: deduped.slice(0, 12) }
    }
    default:
      return state
  }
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const saved = readJson(STORAGE_KEY, null)
    if (saved) dispatch({ type: 'HYDRATE', payload: saved })
  }, [])

  useEffect(() => {
    writeJson(STORAGE_KEY, {
      cart: state.cart,
      wishlist: state.wishlist,
      recentlyViewed: state.recentlyViewed,
      theme: state.theme,
      query: state.query,
    })
  }, [state.cart, state.wishlist, state.recentlyViewed, state.theme, state.query])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark')
  }, [state.theme])

  const api = useMemo(() => {
    const cartCount = Object.values(state.cart).reduce((a, b) => a + b, 0)
    return {
      state,
      dispatch,
      cartCount,
      setQuery: (query) => dispatch({ type: 'SET_QUERY', query }),
      toggleTheme: () => dispatch({ type: 'TOGGLE_THEME' }),
      addToCart: (id, qty = 1) => dispatch({ type: 'CART_ADD', id, qty }),
      setCartQty: (id, qty) => dispatch({ type: 'CART_SET_QTY', id, qty }),
      removeFromCart: (id) => dispatch({ type: 'CART_REMOVE', id }),
      toggleWishlist: (id) => dispatch({ type: 'WISHLIST_TOGGLE', id }),
      pushRecentlyViewed: (id) => dispatch({ type: 'RECENTLY_VIEWED_PUSH', id }),
    }
  }, [state])

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

