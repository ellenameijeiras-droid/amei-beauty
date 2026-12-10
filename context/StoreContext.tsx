"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  variantId: string;
  productSlug: string;
  productName: string;
  variantName: string;
  pricePix: number;
  priceCard: number;
  quantity: number;
  imageUrl: string;
}

export interface SessionUser {
  userId: string;
  name: string;
  email: string;
  role: string;
  affiliateCode?: string;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: string[];
  user: SessionUser | null;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (variantId: string) => void;
  updateQty: (variantId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  cartCount: number;
  cartTotalPix: number;
  cartTotalCard: number;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<SessionUser | null>(null);

  async function refreshUser() {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || null);
      }
    } catch {}
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  }

  useEffect(() => {
    refreshUser();
    try {
      const savedCart = localStorage.getItem("amei_cart");
      const savedWish = localStorage.getItem("amei_wish");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("amei_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("amei_wish", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  function addToCart(item: Omit<CartItem, "quantity">) {
    setCart((prev) => {
      const existing = prev.find((i) => i.variantId === item.variantId);
      if (existing) {
        return prev.map((i) =>
          i.variantId === item.variantId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }

  function removeFromCart(variantId: string) {
    setCart((prev) => prev.filter((i) => i.variantId !== variantId));
  }

  function updateQty(variantId: string, qty: number) {
    if (qty <= 0) return removeFromCart(variantId);
    setCart((prev) =>
      prev.map((i) => (i.variantId === variantId ? { ...i, quantity: qty } : i))
    );
  }

  function clearCart() {
    setCart([]);
  }

  function toggleWishlist(slug: string) {
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotalPix = cart.reduce((sum, i) => sum + i.pricePix * i.quantity, 0);
  const cartTotalCard = cart.reduce((sum, i) => sum + i.priceCard * i.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        refreshUser,
        logout,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        toggleWishlist,
        cartCount,
        cartTotalPix,
        cartTotalCard,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
