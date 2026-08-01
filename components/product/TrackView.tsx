"use client";

import { useEffect } from "react";
import { trackRecentlyViewed, ViewedProduct } from "@/lib/recently-viewed";

export function TrackView({ product }: { product: ViewedProduct }) {
  useEffect(() => {
    trackRecentlyViewed(product);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  return null;
}
