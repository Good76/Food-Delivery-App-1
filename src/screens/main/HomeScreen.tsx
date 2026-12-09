import React, { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TabScreenProps } from "../../navigation/types";
import { api } from "../../api/client";
import { useFetch } from "../../api/useFetch";
import { RestaurantCard } from "../../components/Cards";
import { Chip, Empty, ErrorView, Loading, RoundIcon, SectionHeader } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { colors, radius } from "../../theme";

export default function HomeScreen({ navigation }: TabScreenProps<"Home">) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { items, deliveryAddress } = useCart();
  const [cat, setCat] = useState("all");

  const cats = useFetch(api.categories);
  const list = useFetch((signal) => api.restaurants({ category: cat }, signal), [cat]);

  const firstName = user?.name.split(" ")[0] ?? "";
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <View style={s.top}>
        <RoundIcon name="person-outline" onPress={() => navigation.navigate("Profile")} />
        <Pressable accessibilityRole="button" accessibilityLabel="Choose delivery address" onPress={() => navigation.navigate("Addresses")} style={{ flex: 1, marginHorizontal: 14 }}>
          <Text style={s.deliver}>DELIVER TO</Text>
          <Text style={s.address} numberOfLines={1}>{deliveryAddress} ▾</Text>
        </Pressable>
        <RoundIcon name="bag-outline" dark badge={count} onPress={() => navigation.navigate("Cart")} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        <View style={s.hero}>
          <Image source={require("../../../assets/food/catalog.jpg")} style={[StyleSheet.absoluteFill, { width: "100%", height: "100%" }]} resizeMode="cover" />
          <View style={s.heroCopy}>
            <Text style={s.heroTitle}>{firstName ? `Hungry, ${firstName}?` : "What are you craving?"}</Text>
            <Text style={s.heroCaption}>Explore the demo menu</Text>
          </View>
        </View>

        <Pressable style={s.search} onPress={() => navigation.navigate("Search")}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <Text style={{ color: colors.muted, marginLeft: 10 }}>Search dishes, restaurants</Text>
        </Pressable>

        <SectionHeader title="All Categories" />
        {cats.data ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {cats.data.map((c) => (
              <Chip key={c.id} label={c.name} icon={c.icon} active={cat === c.id} onPress={() => setCat(c.id)} />
            ))}
          </ScrollView>
        ) : cats.error ? <View style={{ minHeight: 120 }}><ErrorView message="Could not load categories." onRetry={cats.reload} /></View> : null}

        <SectionHeader title="Restaurants in Almaty / Demo" />
        <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 8 }}>Educational prototype. Menus, prices and ordering are simulated. Data: © OpenStreetMap contributors and TheMealDB.</Text>
        {list.loading ? (
          <View style={{ height: 200 }}><Loading /></View>
        ) : list.error ? (
          <View style={{ height: 320 }}><ErrorView message={list.error} onRetry={list.reload} /></View>
        ) : list.data && list.data.length ? (
          list.data.map((r) => (
            <RestaurantCard key={r.id} r={r} onPress={() => navigation.navigate("RestaurantView", { id: r.id })} />
          ))
        ) : (
          <View style={{ height: 200 }}><Empty emoji="🍽️" title="No restaurants here yet" text="Try another category." /></View>
        )}
      </ScrollView>

    </View>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 12 },
  deliver: { fontSize: 11, fontWeight: "800", color: colors.primary, letterSpacing: 0.5 },
  address: { fontSize: 14, color: colors.text, marginTop: 2 },
  hero: { minHeight: 164, justifyContent: "flex-end", backgroundColor: colors.dark, borderRadius: radius.lg, overflow: "hidden" },
  heroCopy: { paddingHorizontal: 18, paddingVertical: 14, backgroundColor: "rgba(25,23,21,0.72)" },
  heroTitle: { fontSize: 25, fontWeight: "800", color: colors.white },
  heroCaption: { fontSize: 14, color: colors.white, marginTop: 2 },
  search: { flexDirection: "row", alignItems: "center", backgroundColor: colors.field, height: 52, borderRadius: radius.md, paddingHorizontal: 16, marginTop: 16 },

});
