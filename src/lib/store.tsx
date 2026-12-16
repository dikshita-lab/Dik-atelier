"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductBySlug, type Product } from "@/data/products";

export type BagItem = { slug: string; size: string; quantity: number };
export type BagLine = BagItem & { product: Product };

type StoreContextValue = {
  ready: boolean;
  bag: BagLine[];
  bagCount: number;
  subtotal: number;
  addToBag: (slug: string, size: string, quantity?: number) => void;
  updateQuantity: (slug: string, size: string, quantity: number) => void;
  removeFromBag: (slug: string, size: string) => void;
  clearBag: () => void;
  wishlist: string[];
  isWishlisted: (slug: string) => boolean;
  toggleWishlist: (slug: string) => void;
  notice: string | null;
};

const BAG_KEY = "dik-atelier:bag";
const WISHLIST_KEY = "dik-atelier:wishlist";
const MAX_QTY = 10;

const StoreContext = createContext<StoreContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Load saved bag and wishlist once, in the browser.
  useEffect(() => {
    setItems(readStorage<BagItem[]>(BAG_KEY, []));
    setWishlist(readStorage<string[]>(WISHLIST_KEY, []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(BAG_KEY, JSON.stringify(items));
  }, [items, ready]);

  useEffect(() => {
    if (ready) window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist, ready]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(t);
  }, [notice]);

  const addToBag = useCallback((slug: string, size: string, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i === existing ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + quantity) } : i
        );
      }
      return [...prev, { slug, size, quantity }];
    });
    const name = getProductBySlug(slug)?.name ?? "Item";
    setNotice(`${name} added to your bag`);
  }, []);

  const updateQuantity = useCallback((slug: string, size: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => !(i.slug === slug && i.size === size))
        : prev.map((i) =>
            i.slug === slug && i.size === size ? { ...i, quantity: Math.min(MAX_QTY, quantity) } : i
          )
    );
  }, []);

  const removeFromBag = useCallback((slug: string, size: string) => {
    setItems((prev) => prev.filter((i) => !(i.slug === slug && i.size === size)));
  }, []);

  const clearBag = useCallback(() => setItems([]), []);

  const toggleWishlist = useCallback(
    (slug: string) => {
      const has = wishlist.includes(slug);
      setWishlist((prev) =>
        has ? prev.filter((s) => s !== slug) : prev.includes(slug) ? prev : [...prev, slug]
      );
      const name = getProductBySlug(slug)?.name ?? "Item";
      setNotice(has ? `${name} removed from your wishlist` : `${name} saved to your wishlist`);
    },
    [wishlist]
  );

  const value = useMemo<StoreContextValue>(() => {
    // Drop any saved items whose product no longer exists in the catalogue.
    const bag: BagLine[] = items.flatMap((i) => {
      const product = getProductBySlug(i.slug);
      return product ? [{ ...i, product }] : [];
    });
    return {
      ready,
      bag,
      bagCount: bag.reduce((n, l) => n + l.quantity, 0),
      subtotal: bag.reduce((n, l) => n + l.quantity * l.product.price, 0),
      addToBag,
      updateQuantity,
      removeFromBag,
      clearBag,
      wishlist: wishlist.filter((s) => getProductBySlug(s)),
      isWishlisted: (slug: string) => wishlist.includes(slug),
      toggleWishlist,
      notice,
    };
  }, [items, wishlist, ready, notice, addToBag, updateQuantity, removeFromBag, clearBag, toggleWishlist]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
