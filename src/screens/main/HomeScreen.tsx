import React, { useEffect, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TabScreenProps } from "../../navigation/types";
import { api } from "../../api/client";
import { useFetch } from "../../api/useFetch";
import { RestaurantCard } from "../../components/Cards";
import { Button, Chip, Empty, ErrorView, Loading, RoundIcon, SectionHeader } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { colors, radius } from "../../theme";

export default function HomeScreen({ navigation }: TabScreenProps<"Home">) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { items, deliveryAddress } = useCart();
  const [cat, setCat] = useState("all");
  const [offer, setOffer] = useState(false);

  const cats = useFetch(() => api.categories(), []);
  const list = useFetch(() => api.restaurants({ category: cat }), [cat]);

  useEffect(() => {
    const t = setTimeout(() => setOffer(true), 900);
    return () => clearTimeout(t);
  }, []);

  const firstName = user?.name.split(" ")[0] ?? "";
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <View style={s.top}>
        <RoundIcon name="menu" />
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={s.deliver}>DELIVER TO</Text>
          <Text style={s.address} numberOfLines={1}>{deliveryAddress} ▾</Text>
        </View>
        <RoundIcon name="bag-outline" dark badge={count} onPress={() => navigation.navigate("Cart")} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        <Text style={s.hey}>Hey {firstName}, <Text style={{ fontWeight: "800" }}>Good Afternoon!</Text></Text>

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
        ) : null}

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

      <Modal visible={offer} transparent animationType="fade" onRequestClose={() => setOffer(false)}>
        <View style={s.overlay}>
          <View style={s.offer}>
            <Pressable style={s.close} onPress={() => setOffer(false)} hitSlop={10}>
              <Ionicons name="close" size={16} color={colors.dark} />
            </Pressable>
            <Text style={s.offerTitle}>Demo Offers!</Text>
            <Text style={s.code}>#1243CD2</Text>
            <Text style={s.offerText}>Example coupon (not a real discount)</Text>
            <Button title="GOT IT" variant="outline" onPress={() => setOffer(false)} style={{ borderColor: colors.white, alignSelf: "stretch", marginTop: 18 }} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 12 },
  deliver: { fontSize: 11, fontWeight: "800", color: colors.primary, letterSpacing: 0.5 },
  address: { fontSize: 14, color: colors.text, marginTop: 2 },
  hey: { fontSize: 16, color: colors.text, marginTop: 8 },
  search: { flexDirection: "row", alignItems: "center", backgroundColor: colors.field, height: 52, borderRadius: radius.md, paddingHorizontal: 16, marginTop: 16 },
  overlay: { flex: 1, backgroundColor: "rgba(24,28,46,0.65)", alignItems: "center", justifyContent: "center", padding: 28 },
  offer: { width: "100%", backgroundColor: colors.primary, borderRadius: radius.xl, padding: 28, alignItems: "center" },
  close: { position: "absolute", top: 14, right: 14, width: 26, height: 26, borderRadius: 13, backgroundColor: "#FFD9C2", alignItems: "center", justifyContent: "center" },
  offerTitle: { color: colors.white, fontSize: 28, fontWeight: "800", marginTop: 12 },
  code: { color: colors.white, fontSize: 30, fontWeight: "800", marginVertical: 8 },
  offerText: { color: "#FFE7D6", fontSize: 14 },
});
