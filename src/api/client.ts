import { API_URL } from "../config";
import { Category, Dish, Restaurant, RestaurantSummary } from "../types";

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  signal?.addEventListener("abort", abort, { once: true });
  const timer = setTimeout(abort, 8000);

  try {
    const response = await fetch(`${API_URL}${path}`, { signal: controller.signal });
    if (response.status === 404) throw new Error("This item is no longer available.");
    if (!response.ok) throw new Error(`The server returned an error (${response.status}). Try again.`);
    try {
      return (await response.json()) as T;
    } catch {
      throw new Error("The API returned a response the app could not read.");
    }
  } catch (error) {
    if (signal?.aborted) throw error;
    if (controller.signal.aborted) throw new Error("The server took too long to respond. Try again.");
    if (error instanceof TypeError) {
      throw new Error(`Cannot reach the API (${API_URL}). Start "npm run server" and check your connection.`);
    }
    throw error;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
  }
}

export const api = {
  categories: (signal?: AbortSignal) => get<Category[]>("/categories", signal),
  restaurants: (params: { category?: string; q?: string } = {}, signal?: AbortSignal) => {
    const query = new URLSearchParams();
    if (params.category) query.set("category", params.category);
    if (params.q) query.set("q", params.q);
    const search = query.toString();
    return get<RestaurantSummary[]>(`/restaurants${search ? `?${search}` : ""}`, signal);
  },
  restaurant: (id: string, signal?: AbortSignal) =>
    get<Restaurant>(`/restaurants/${encodeURIComponent(id)}`, signal),
  dish: (id: string, signal?: AbortSignal) =>
    get<Dish>(`/dishes/${encodeURIComponent(id)}`, signal),
  dishes: (q: string, signal?: AbortSignal) =>
    get<Dish[]>(`/dishes?q=${encodeURIComponent(q)}`, signal),
};
