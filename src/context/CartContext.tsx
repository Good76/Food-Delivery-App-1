import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { CartItem, Dish, Order, Size } from "../types";

export interface Address { id: string; label: "HOME" | "WORK" | "OTHER"; text: string }

export interface SavedCard { holder: string; last4: string; expiry: string }

interface CartValue {
  items: CartItem[];
  deliveryFee: number;
  total: number;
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

export const DEMO_DELIVERY_MS = 25_000;
export const sizeLabel = (dish: Dish, size: Size) => dish.category === "pizza" ? `${size}"` : ({ 10: "Small", 14: "Regular", 16: "Large" })[size];
export const sizeFactor = (s: Size) => (s === 10 ? 0.8 : s === 14 ? 1 : 1.25);
export const unitPrice = (dish: Dish, size: Size) => Math.round(dish.price * sizeFactor(size));
export const itemPrice = (i: CartItem) => unitPrice(i.dish, i.size) * i.qty;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const nextOrderNumber = useRef(100000);
  const [cards, setCards] = useState<SavedCard[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState("Almaty, Kazakhstan (demo)");
  const [addresses, setAddresses] = useState<Address[]>([
    { id: "a1", label: "HOME", text: "Almaty, demo home address" },
    { id: "a2", label: "WORK", text: "Almaty, demo work address" },
  ]);

  useEffect(() => {
    const ongoing = orders.filter((order) => order.status === "ongoing");
    if (!ongoing.length) return;
    const nextDelivery = Math.min(...ongoing.map((order) => order.placedAt + DEMO_DELIVERY_MS));
    const timer = setTimeout(() => {
      const now = Date.now();
      setOrders((previous) => previous.map((order) =>
        order.status === "ongoing" && order.placedAt + DEMO_DELIVERY_MS <= now
          ? { ...order, status: "completed" }
          : order
      ));
    }, Math.max(0, nextDelivery - Date.now()));
    return () => clearTimeout(timer);
  }, [orders]);

  const value = useMemo<CartValue>(
    () => {
      const subtotal = items.reduce((sum, item) => sum + itemPrice(item), 0);
      const fees = new Map(items.map((item) => [item.dish.restaurantId ?? item.restaurantName, item.dish.deliveryFee ?? 0]));
      const deliveryFee = [...fees.values()].reduce((sum, fee) => sum + fee, 0);
      const total = subtotal + deliveryFee;
      return {
        items,
        deliveryFee,
        total,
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
          if (!items.length || !deliveryAddress.trim()) return null;
          const placedAt = Date.now();
          const restaurants = new Set(items.map((item) => item.restaurantName));
          nextOrderNumber.current += 1;
          const order: Order = {
            id: `#${nextOrderNumber.current}`,
            restaurantName: restaurants.size === 1 ? items[0].restaurantName : "Multiple restaurants",
            items,
            total,
            status: "ongoing",
            date: new Date(placedAt).toLocaleDateString("ru-RU"),
            placedAt,
          };
          setOrders((p) => [order, ...p]);
          setItems([]);
          return order;
        },
        setOrderStatus: (id, s) => setOrders((p) => p.map((o) => (o.id === id && o.status === "ongoing" ? { ...o, status: s } : o))),
        addresses,
        addAddress: (a) => setAddresses((p) => [...p, { ...a, id: String(Date.now()) }]),
        removeAddress: (id) => setAddresses((p) => p.filter((a) => a.id !== id)),
        cards,
        addCard: (c) => setCards([c]),
        deliveryAddress,
        setDeliveryAddress,
      };
    },
    [items, orders, addresses, deliveryAddress, cards]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
