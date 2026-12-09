import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { DishPhoto } from "../../components/FoodPhoto";
import { api } from "../../api/client";
import { useFetch } from "../../api/useFetch";
import { Button, EmojiBadge, ErrorView, Loading, Rating, ScreenHeader, Stepper } from "../../components/ui";
import { sizeLabel, unitPrice, useCart } from "../../context/CartContext";
import { Size } from "../../types";
import { colors, radius } from "../../theme";

const SIZES: Size[] = [10, 14, 16];

export default function FoodDetailsScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, "FoodDetails">) {
  const insets = useSafeAreaInsets();
  const { add } = useCart();
  const { id, restaurantName } = route.params;
  // Состав блюда (ingredients) приходит из локального API
  const { data: dish, error, loading, reload } = useFetch((signal) => api.dish(id, signal), [id]);
  const [size, setSize] = useState<Size>(14);
  const [qty, setQty] = useState(1);

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <ScreenHeader title="Details" onBack={() => navigation.goBack()} />
      {loading ? <Loading /> : error || !dish ? (
        <ErrorView message={error ?? "Dish not found"} onRetry={reload} />
      ) : (
        <>
          <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 24 }}>
            <View style={s.hero}><DishPhoto dish={dish} large /></View>
            <View style={{ flexDirection: "row", alignItems: "center", marginTop: 18, gap: 8 }}>
              <View style={s.dot} />
              <Text style={s.rest}>{dish.restaurantName ?? restaurantName}</Text>
            </View>
            <Text style={s.name}>{dish.name}</Text>
            <Text style={s.desc}>{dish.description}</Text>
            {dish.source === "mealdb" ? <Text style={s.desc}>Recipe and image: TheMealDB · Sample price</Text> : null}
            <View style={{ marginVertical: 14 }}><Rating value={dish.rating} /></View>

            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <Text style={s.group}>SIZE:</Text>
              {SIZES.map((z) => (
                <Pressable key={z} onPress={() => setSize(z)} accessibilityRole="button" accessibilityState={{ selected: size === z }} style={[s.size, size === z && s.sizeOn]}>
                  <Text style={[s.sizeText, size === z && { color: colors.white }]}>{sizeLabel(dish, z)}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={[s.group, { marginTop: 22, marginBottom: 12 }]}>INGREDIENTS</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {dish.ingredients.map((i) => (
                <View key={i.id} style={{ alignItems: "center", marginRight: 14, width: 62 }}>
                  <EmojiBadge emoji={i.icon} size={52} bg="#FFEFE4" />
                  <Text style={s.ingName} numberOfLines={1}>{i.name}</Text>
                  {i.measure ? <Text style={s.ingName} numberOfLines={2}>{i.measure}</Text> : null}
                </View>
              ))}
            </ScrollView>
          </ScrollView>

          <View style={[s.footer, { paddingBottom: insets.bottom + 16 }]}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <Text style={s.price}>{unitPrice(dish, size) * qty} ₸</Text>
              <Stepper qty={qty} onChange={(d) => setQty((q) => Math.max(1, q + d))} dark />
            </View>
            <Button
              title="ADD TO CART"
              onPress={() => {
                add(dish, size, qty, dish.restaurantName ?? restaurantName);
                navigation.navigate("Cart");
              }}
            />
          </View>
        </>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  hero: { height: 230, overflow: "hidden", borderRadius: radius.xl, backgroundColor: "#FFD9B8", alignItems: "center", justifyContent: "center" },
  dot: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.primary },
  rest: { fontSize: 14, color: colors.text },
  name: { fontSize: 22, fontWeight: "800", color: colors.dark, marginTop: 10 },
  desc: { fontSize: 14, color: colors.muted, lineHeight: 21, marginTop: 6 },
  group: { fontSize: 13, fontWeight: "700", color: colors.dark, letterSpacing: 0.4 },
  size: { minWidth: 48, paddingHorizontal: 9, height: 46, borderRadius: 23, backgroundColor: colors.field, alignItems: "center", justifyContent: "center" },
  sizeOn: { backgroundColor: colors.primary },
  sizeText: { fontWeight: "700", color: colors.dark, fontSize: 14 },
  ingName: { fontSize: 11, color: colors.muted, marginTop: 6 },
  footer: { backgroundColor: "#F0F5FA", borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: 24 },
  price: { fontSize: 32, fontWeight: "800", color: colors.dark },
});
