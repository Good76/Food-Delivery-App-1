import React, { createContext, useContext, useMemo, useState } from "react";
import { CartItem, Dish, Order, Size } from "../types";

export interface Address { id: string; label: "HOME" | "WORK" | "OTHER"; text: string }

export interface SavedCard { holder: string; last4: string; expiry: string }

interface CartValue {
  items: CartItem[];
  subtotal: number;
  add: (dish: Dish, size: Size, qty: number, restaurantName: string) => void;
  changeQty: (key: string, delta: number) => void;
  remove: (key: string) => void;
  orders: Order[];
  placeOrder: () => Order | null;
  setOrderStatus: (id: string, s: Order["status"]) => void;
  addresses: Address[];
  addAddress: (a: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;
  cards: SavedCard[];
  addCard: (c: SavedCard) => void;
  deliveryAddress: string;
  setDeliveryAddress: (v: string) => void;
}

const Ctx = createContext<CartValue>(null as never);
export const useCart = () => useContext(Ctx);

export const sizeFactor = (s: Size) => (s === 10 ? 0.8 : s === 14 ? 1 : 1.25);
export const unitPrice = (dish: Dish, size: Size) => Math.round(dish.price * sizeFactor(size));
export const itemPrice = (i: CartItem) => unitPrice(i.dish, i.size) * i.qty;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cards, setCards] = useState<SavedCard[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState("Almaty, Kazakhstan (demo)");
  const [addresses, setAddresses] = useState<Address[]>([
    { id: "a1", label: "HOME", text: "Almaty, demo home address" },
    { id: "a2", label: "WORK", text: "Almaty, demo work address" },
  ]);

  const value = useMemo<CartValue>(
    () => ({
      items,
      subtotal: items.reduce((s, i) => s + itemPrice(i), 0),
      add: (dish, size, qty, restaurantName) =>
        setItems((prev) => {
          const key = `${dish.id}-${size}`;
          const found = prev.find((i) => i.key === key);
          if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
          return [...prev, { key, dish, size, qty, restaurantName }];
        }),
      changeQty: (key, d) =>
        setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, i.qty + d) } : i))),
      remove: (key) => setItems((prev) => prev.filter((i) => i.key !== key)),
      orders,
      placeOrder: () => {
        if (!items.length) return null;
        const order: Order = {
          id: `#${Math.floor(100000 + Math.random() * 900000)}`,
          restaurantName: items[0].restaurantName,
          items,
          total: items.reduce((s, i) => s + itemPrice(i), 0),
          status: "ongoing",
          date: new Date().toLocaleDateString("ru-RU"),
        };
        setOrders((p) => [order, ...p]);
        setItems([]);
        return order;
      },
      setOrderStatus: (id, s) => setOrders((p) => p.map((o) => (o.id === id ? { ...o, status: s } : o))),
      addresses,
      addAddress: (a) => setAddresses((p) => [...p, { ...a, id: String(Date.now()) }]),
      removeAddress: (id) => setAddresses((p) => p.filter((a) => a.id !== id)),
      cards,
      addCard: (c) => setCards((p) => [...p, c]),
      deliveryAddress,
      setDeliveryAddress,
    }),
    [items, orders, addresses, deliveryAddress, cards]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
