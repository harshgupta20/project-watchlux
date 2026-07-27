'use client';

import { createContext, useContext, useEffect, useReducer, useState, useCallback } from 'react';
import { products } from '@/data/products';

const StoreContext = createContext(null);

const STORAGE_KEY = 'aeterna:store:v1';

const initialState = {
  cart: [], // { id, slug, strap, qty }
  wishlist: [], // [slug]
  compare: [], // [slug]
  recentlyViewed: [], // [slug]
  hydrated: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true };

    case 'ADD_TO_CART': {
      const { slug, strap = 'default', qty = 1 } = action.payload;
      const key = `${slug}__${strap}`;
      const existing = state.cart.find((i) => i.key === key);
      let cart;
      if (existing) {
        cart = state.cart.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      } else {
        cart = [...state.cart, { key, slug, strap, qty }];
      }
      return { ...state, cart };
    }
    case 'UPDATE_QTY': {
      const cart = state.cart
        .map((i) => (i.key === action.payload.key ? { ...i, qty: Math.max(0, action.payload.qty) } : i))
        .filter((i) => i.qty > 0);
      return { ...state, cart };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((i) => i.key !== action.payload.key) };
    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'TOGGLE_WISHLIST': {
      const has = state.wishlist.includes(action.payload);
      return {
        ...state,
        wishlist: has ? state.wishlist.filter((s) => s !== action.payload) : [...state.wishlist, action.payload],
      };
    }
    case 'TOGGLE_COMPARE': {
      const has = state.compare.includes(action.payload);
      if (has) return { ...state, compare: state.compare.filter((s) => s !== action.payload) };
      if (state.compare.length >= 4) return state; // cap at 4
      return { ...state, compare: [...state.compare, action.payload] };
    }
    case 'CLEAR_COMPARE':
      return { ...state, compare: [] };

    case 'VIEW_PRODUCT': {
      const list = [action.payload, ...state.recentlyViewed.filter((s) => s !== action.payload)].slice(0, 8);
      return { ...state, recentlyViewed: list };
    }
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // UI overlay state
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickView, setQuickView] = useState(null); // slug or null
  const [toast, setToast] = useState(null);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        dispatch({ type: 'HYDRATE', payload: parsed });
      } else {
        dispatch({ type: 'HYDRATE', payload: {} });
      }
    } catch {
      dispatch({ type: 'HYDRATE', payload: {} });
    }
  }, []);

  // Persist
  useEffect(() => {
    if (!state.hydrated) return;
    const { cart, wishlist, compare, recentlyViewed } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist, compare, recentlyViewed }));
  }, [state]);

  const showToast = useCallback((message, opts = {}) => {
    setToast({ message, ...opts, id: `${message}-${opts.tag || ''}` });
    // auto-dismiss handled in Toast component
  }, []);

  const addToCart = useCallback(
    (payload, { silent = false } = {}) => {
      dispatch({ type: 'ADD_TO_CART', payload });
      if (!silent) {
        const p = products.find((x) => x.slug === payload.slug);
        showToast(`${p?.name || 'Item'} added to cart`, { tag: 'cart' });
        setCartOpen(true);
      }
    },
    [showToast]
  );

  const toggleWishlist = useCallback(
    (slug) => {
      const has = state.wishlist.includes(slug);
      dispatch({ type: 'TOGGLE_WISHLIST', payload: slug });
      const p = products.find((x) => x.slug === slug);
      showToast(has ? `${p?.name} removed from wishlist` : `${p?.name} saved to wishlist`, { tag: 'wish' });
    },
    [state.wishlist, showToast]
  );

  const toggleCompare = useCallback(
    (slug) => {
      const has = state.compare.includes(slug);
      if (!has && state.compare.length >= 4) {
        showToast('You can compare up to four watches', { tag: 'compare' });
        return;
      }
      dispatch({ type: 'TOGGLE_COMPARE', payload: slug });
    },
    [state.compare, showToast]
  );

  // Derived cart data
  const cartDetailed = state.cart
    .map((item) => {
      const product = products.find((p) => p.slug === item.slug);
      if (!product) return null;
      return { ...item, product, lineTotal: product.price * item.qty };
    })
    .filter(Boolean);

  const cartCount = state.cart.reduce((n, i) => n + i.qty, 0);
  const cartSubtotal = cartDetailed.reduce((sum, i) => sum + i.lineTotal, 0);

  const value = {
    ...state,
    dispatch,
    // cart
    cartDetailed,
    cartCount,
    cartSubtotal,
    addToCart,
    updateQty: (key, qty) => dispatch({ type: 'UPDATE_QTY', payload: { key, qty } }),
    removeFromCart: (key) => dispatch({ type: 'REMOVE_FROM_CART', payload: { key } }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    // wishlist
    toggleWishlist,
    isWishlisted: (slug) => state.wishlist.includes(slug),
    // compare
    toggleCompare,
    isComparing: (slug) => state.compare.includes(slug),
    clearCompare: () => dispatch({ type: 'CLEAR_COMPARE' }),
    // recently viewed
    viewProduct: (slug) => dispatch({ type: 'VIEW_PRODUCT', payload: slug }),
    // UI
    cartOpen,
    setCartOpen,
    searchOpen,
    setSearchOpen,
    menuOpen,
    setMenuOpen,
    quickView,
    setQuickView,
    toast,
    setToast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
