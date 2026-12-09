export interface Category { id: string; name: string; icon: string }
export interface Ingredient { id: string; name: string; icon: string; measure?: string | null }

export interface Dish {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  emoji: string;
  description: string;
  ingredients: Ingredient[];
  image?: string | null;
  source?: string;
  sourceId?: string | null;
  restaurantId?: string;
  restaurantName?: string;
  deliveryFee?: number;
}

export interface RestaurantSummary {
  id: string;
  name: string;
  emoji: string;
  color: string;
  cuisines: string[];
  rating: number;
  freeDelivery: boolean;
  deliveryMinutes: number;
  description: string;
  categories: string[];
  source?: string;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  phone?: string | null;
  openingHours?: string | null;
  website?: string | null;
  dishesCount: number;
}
export interface Restaurant extends Omit<RestaurantSummary, "dishesCount"> { dishes: Dish[] }

export type Size = 10 | 14 | 16;
export interface CartItem {
  key: string;
  dish: Dish;
  size: Size;
  qty: number;
  restaurantName: string;
}
export interface Order {
  id: string;
  restaurantName: string;
  items: CartItem[];
  total: number;
  status: "ongoing" | "completed" | "canceled";
  date: string;
  placedAt: number;
}
