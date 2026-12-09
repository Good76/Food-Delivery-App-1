import { API_URL } from "../config";
import { Category, Dish, Restaurant, RestaurantSummary } from "../types";

async function get<T>(path: string): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`${API_URL}${path}`, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`Server error (${res.status})`);
    return (await res.json()) as T;
  } catch (e) {
    throw new Error(
      `Cannot reach the API (${API_URL}). Is "npm run server" running and are you on the same Wi-Fi?`
    );
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  categories: () => get<Category[]>("/categories"),
  restaurants: (params: { category?: string; q?: string } = {}) => {
    const qs = new URLSearchParams();
    if (params.category) qs.set("category", params.category);
    if (params.q) qs.set("q", params.q);
    const s = qs.toString();
    return get<RestaurantSummary[]>(`/restaurants${s ? `?${s}` : ""}`);
  },
  restaurant: (id: string) => get<Restaurant>(`/restaurants/${id}`),
  dish: (id: string) => get<Dish>(`/dishes/${id}`),
  dishes: (q = "") => get<Dish[]>(`/dishes?q=${encodeURIComponent(q)}`),
};
