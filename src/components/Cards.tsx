import React, { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, shadow } from "../theme";
import { Dish, RestaurantSummary } from "../types";
import { Rating } from "./ui";

export function DishPhoto({ dish, large = false }: { dish: Dish; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  React.useEffect(() => setFailed(false), [dish.image]);
  return dish.image && !failed ? <Image source={{ uri: dish.image }} onError={() => setFailed(true)} style={{ width: "100%", height: "100%", borderRadius: 12 }} resizeMode="cover" /> : <Text style={{ fontSize: large ? 120 : 58 }}>{dish.emoji}</Text>;
}

export function RestaurantCard({ r, onPress }: { r: RestaurantSummary; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ marginBottom: 20 }}>
      <View style={[c.banner, { backgroundColor: r.color }]}>
        <Text style={{ fontSize: 76 }}>{r.emoji}</Text>
      </View>
      <Text style={c.title}>{r.name}</Text>
      <Text style={c.sub} numberOfLines={1}>{r.cuisines.join("  -  ")}</Text>
      {r.source === "osm" ? <Text style={c.sub}>© OpenStreetMap contributors · Demo menu{r.address ? ` · ${r.address}` : ""}</Text> : <Text style={c.sub}>Demo restaurant</Text>}
      <Rating value={r.rating} free={r.source === "osm" || r.source === "mealdb" ? undefined : r.freeDelivery} minutes={r.deliveryMinutes} />
    </Pressable>
  );
}

export function DishCard({ dish, onPress, onAdd }: { dish: Dish; onPress: () => void; onAdd?: () => void }) {
  return (
    <Pressable onPress={onPress} style={c.dish}>
      <View style={c.dishImg}><DishPhoto dish={dish} /></View>
      <Text style={c.dishName} numberOfLines={1}>{dish.name}</Text>
      <Text style={c.sub}>{dish.category}</Text>
      <View style={c.dishFoot}>
        <Text style={c.price}>{dish.price} ₸</Text>
        <Pressable onPress={onAdd ?? onPress} style={c.plus} hitSlop={6}>
          <Ionicons name="add" size={18} color={colors.white} />
        </Pressable>
      </View>
    </Pressable>
  );
}

const c = StyleSheet.create({
  banner: { height: 150, borderRadius: radius.lg, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  title: { fontSize: 20, fontWeight: "600", color: colors.dark },
  sub: { fontSize: 13, color: colors.muted, marginTop: 2, marginBottom: 8, textTransform: "capitalize" },
  dish: { flex: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: 12, margin: 7, ...shadow, shadowOpacity: 0.08 },
  dishImg: { height: 92, borderRadius: radius.md, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center", marginBottom: 10 },
  dishName: { fontSize: 15, fontWeight: "700", color: colors.dark },
  dishFoot: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  price: { fontSize: 16, fontWeight: "700", color: colors.dark },
  plus: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
});
