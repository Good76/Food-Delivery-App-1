import React, { useState } from "react";
import { Image, ImageSourcePropType, StyleSheet, Text } from "react-native";
import { Dish, RestaurantSummary } from "../types";

const dishPhotos: Partial<Record<string, ImageSourcePropType>> = {
  d1: require("../../assets/food/d1.jpg"),
  d2: require("../../assets/food/d2.jpg"),
  d3: require("../../assets/food/d3.jpg"),
  d4: require("../../assets/food/d4.jpg"),
  d5: require("../../assets/food/d5.jpg"),
  d6: require("../../assets/food/d6.jpg"),
  d7: require("../../assets/food/d7.jpg"),
  d8: require("../../assets/food/d8.jpg"),
  d9: require("../../assets/food/d9.jpg"),
  d10: require("../../assets/food/d10.jpg"),
  d11: require("../../assets/food/d11.jpg"),
  d12: require("../../assets/food/d12.jpg"),
  d13: require("../../assets/food/d13.jpg"),
  d14: require("../../assets/food/d14.jpg"),
};

const restaurantPhotos: Partial<Record<string, ImageSourcePropType>> = {
  r1: dishPhotos.d3,
  r2: dishPhotos.d4,
  r3: dishPhotos.d8,
  r4: dishPhotos.d11,
  r5: dishPhotos.d14,
  "mealdb-demo": require("../../assets/food/catalog.jpg"),
};

function Photo({ source, emoji, fallbackSize }: {
  source?: ImageSourcePropType;
  emoji: string;
  fallbackSize: number;
}) {
  const [failed, setFailed] = useState(false);
  return source && !failed
    ? <Image source={source} style={[StyleSheet.absoluteFill, { width: "100%", height: "100%" }]} resizeMode="cover" onError={() => setFailed(true)} />
    : <Text style={{ fontSize: fallbackSize }}>{emoji}</Text>;
}

export function DishPhoto({ dish, large = false }: { dish: Dish; large?: boolean }) {
  const bundled = dish.source === "demo" ? dishPhotos[dish.id] : undefined;
  return <Photo key={`${dish.id}:${dish.image ?? ""}`} source={bundled ?? (dish.image ? { uri: dish.image } : undefined)} emoji={dish.emoji} fallbackSize={large ? 88 : 36} />;
}

export function RestaurantPhoto({ restaurant }: { restaurant: Pick<RestaurantSummary, "id" | "emoji"> }) {
  return <Photo key={restaurant.id} source={restaurantPhotos[restaurant.id]} emoji={restaurant.emoji} fallbackSize={68} />;
}
