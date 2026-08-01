"use client";

import { useEffect, useState } from "react";

export interface ViewedProduct {
  id: string;
  name: string;
  price: number;
  image: string;
}

const STORAGE_KEY = "airnet-recently-viewed";
const MAX_ITEMS = 6;

export function trackRecentlyViewed(product: ViewedProduct) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const existing: ViewedProduct[] = raw ? JSON.parse(raw) : [];
    const next = [product, ...existing.filter((p) => p.id !== product.id)].slice(0, MAX_ITEMS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // localStorage unavailable, silently ignore
  }
}

export function useRecentlyViewed(excludeId?: string): ViewedProduct[] {
  const [items, setItems] = useState<ViewedProduct[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const existing: ViewedProduct[] = raw ? JSON.parse(raw) : [];
      setItems(existing.filter((p) => p.id !== excludeId));
    } catch {
      setItems([]);
    }
  }, [excludeId]);

  return items;
}
