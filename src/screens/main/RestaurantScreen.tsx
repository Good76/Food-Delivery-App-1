import React, { useMemo, useState } from "react";
import { FlatList, Linking, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { api } from "../../api/client";
import { useFetch } from "../../api/useFetch";
import { DishCard } from "../../components/Cards";
import { RestaurantPhoto } from "../../components/FoodPhoto";
import { Chip, Empty, ErrorView, Loading, Rating, RoundIcon, ScreenHeader } from "../../components/ui";
import { useCart } from "../../context/CartContext";
import { colors, radius } from "../../theme";

export default function RestaurantScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, "RestaurantView">) {
  const insets = useSafeAreaInsets();
  const { items } = useCart();
  const { data: r, error, loading, reload } = useFetch((signal) => api.restaurant(route.params.id, signal), [route.params.id]);
  const [cat, setCat] = useState("all");

  const cats = useMemo(() => (r ? ["all", ...Array.from(new Set(r.dishes.map((d) => d.category)))] : []), [r]);
  const dishes = useMemo(() => (r ? r.dishes.filter((d) => cat === "all" || d.category === cat) : []), [r, cat]);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <ScreenHeader
        title="Restaurant View"
        onBack={() => navigation.goBack()}
        right={<RoundIcon name="bag-outline" badge={count} onPress={() => navigation.navigate("Cart")} />}
      />
      {loading ? <Loading /> : error || !r ? (
        <ErrorView message={error ?? "Restaurant not found"} onRetry={reload} />
      ) : (
        <FlatList
          data={dishes}
          keyExtractor={(d) => d.id}
          numColumns={2}
          contentContainerStyle={{ paddingHorizontal: 13, paddingBottom: insets.bottom + 24 }}
          ListEmptyComponent={<Empty emoji="🍽️" title="No dishes in this category" />}
          ListHeaderComponent={
            <View style={{ paddingHorizontal: 7 }}>
              <View style={[s.banner, { backgroundColor: r.color }]}><RestaurantPhoto restaurant={r} /></View>
              <Text style={s.name}>{r.name}</Text>
              <View style={{ marginVertical: 8 }}><Rating value={r.rating} free={r.source === "osm" || r.source === "mealdb" ? undefined : r.freeDelivery} minutes={r.deliveryMinutes} /></View>
              <Text style={s.desc}>{r.description}</Text>
              {r.address ? <Text style={s.desc}>{r.address}</Text> : null}
              {r.phone ? <Text style={s.desc}>{r.phone}</Text> : null}
              {r.openingHours ? <Text style={s.desc}>{r.openingHours}</Text> : null}
              {r.latitude != null && r.longitude != null ? <Text style={{ color: colors.primary, marginTop: 8 }} onPress={() => Linking.openURL(`https://www.openstreetmap.org/?mlat=${r.latitude}&mlon=${r.longitude}#map=17/${r.latitude}/${r.longitude}`).catch(() => {})}>View on OpenStreetMap · © OpenStreetMap contributors</Text> : null}
              <View style={{ marginVertical: 18 }}>
                <FlatList
                  horizontal
                  data={cats}
                  keyExtractor={(c) => c}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({ item: c }) => (
                    <Chip label={c === "all" ? "All" : c[0].toUpperCase() + c.slice(1)} active={cat === c} onPress={() => setCat(c)} />
                  )}
                />
              </View>
              <Text style={s.count}>{cat === "all" ? "All dishes" : cat[0].toUpperCase() + cat.slice(1)} ({dishes.length})</Text>
            </View>
          }
          renderItem={({ item: d }) => (
            <DishCard dish={d} onPress={() => navigation.navigate("FoodDetails", { id: d.id, restaurantName: r.name })} />
          )}
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  banner: { height: 170, overflow: "hidden", borderRadius: radius.lg, alignItems: "center", justifyContent: "center", marginTop: 4 },
  name: { fontSize: 22, fontWeight: "700", color: colors.dark, marginTop: 16 },
  desc: { fontSize: 14, color: colors.muted, lineHeight: 21 },
  count: { fontSize: 18, fontWeight: "600", color: colors.dark, marginBottom: 6 },
});
