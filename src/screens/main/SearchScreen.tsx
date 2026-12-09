import React, { useEffect, useMemo, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TabScreenProps } from "../../navigation/types";
import { api } from "../../api/client";
import { useFetch } from "../../api/useFetch";
import { DishCard, RestaurantCard } from "../../components/Cards";
import { Button, Chip, Empty, ErrorView, Loading, RoundIcon, SectionHeader } from "../../components/ui";
import { colors, radius } from "../../theme";

const POPULAR = ["Burger", "Pizza", "Sushi", "Salad"];

export default function SearchScreen({ navigation }: TabScreenProps<"Search">) {
  const insets = useSafeAreaInsets();
  const [text, setText] = useState("");
  const [q, setQ] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [maxMin, setMaxMin] = useState<number | null>(null);
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setQ(text.trim()), 300);
    return () => clearTimeout(t);
  }, [text]);

  const rests = useFetch((signal) => api.restaurants({ q }, signal), [q]);
  const dishes = useFetch((signal) => (q ? api.dishes(q, signal) : Promise.resolve([])), [q]);

  const filtered = useMemo(
    () =>
      (rests.data ?? []).filter(
        (r) => (maxMin === null || (r.deliveryMinutes > 0 && r.deliveryMinutes <= maxMin)) && r.rating >= minRating
      ),
    [rests.data, maxMin, minRating]
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <View style={{ flexDirection: "row", alignItems: "center", padding: 20, gap: 12 }}>
        <View style={s.search}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Search dishes, restaurants"
            placeholderTextColor={colors.muted}
            style={{ flex: 1, marginLeft: 10, color: colors.text }}
            returnKeyType="search"
          />
          {text ? (
            <Pressable onPress={() => setText("")} hitSlop={10}>
              <Ionicons name="close-circle" size={18} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>
        <RoundIcon name="options-outline" dark onPress={() => setFilterOpen(true)} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }} keyboardShouldPersistTaps="handled">
        {!q ? (
          <>
            <SectionHeader title="Popular Searches" />
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {POPULAR.map((k) => <Chip key={k} label={k} onPress={() => setText(k)} />)}
            </ScrollView>
          </>
        ) : null}

        <SectionHeader title={q ? `Restaurants for “${q}”` : "Suggested Restaurants"} />
        {rests.loading ? (
          <View style={{ height: 160 }}><Loading /></View>
        ) : rests.error ? (
          <View style={{ height: 300 }}><ErrorView message={rests.error} onRetry={rests.reload} /></View>
        ) : filtered.length ? (
          filtered.map((r) => (
            <RestaurantCard key={r.id} r={r} onPress={() => navigation.navigate("RestaurantView", { id: r.id })} />
          ))
        ) : (
          <View style={{ height: 180 }}><Empty emoji="🔍" title="Nothing found" text="Try another keyword or reset filters." /></View>
        )}

        {q && dishes.loading ? <View style={{ height: 110 }}><Loading /></View> : null}
        {q && dishes.error ? <View style={{ height: 210 }}><ErrorView message={dishes.error} onRetry={dishes.reload} /></View> : null}
        {q && !!dishes.data?.length ? (
          <>
            <SectionHeader title="Dishes" />
            <View style={{ flexDirection: "row", flexWrap: "wrap", marginHorizontal: -7 }}>
              {dishes.data.map((d) => (
                <View key={d.id} style={{ width: "50%" }}>
                  <DishCard dish={d} onPress={() => navigation.navigate("FoodDetails", { id: d.id, restaurantName: d.restaurantName ?? "" })} />
                </View>
              ))}
            </View>
          </>
        ) : null}
      </ScrollView>

      <Modal visible={filterOpen} transparent animationType="slide" onRequestClose={() => setFilterOpen(false)}>
        <Pressable style={s.overlay} onPress={() => setFilterOpen(false)}>
          <Pressable style={[s.sheet, { paddingBottom: insets.bottom + 20 }]} onPress={() => {}}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <Text style={s.sheetTitle}>Filter your search</Text>
              <RoundIcon name="close" onPress={() => setFilterOpen(false)} />
            </View>
            <Text style={s.group}>DELIVER TIME</Text>
            <View style={{ flexDirection: "row" }}>
              {[10, 20, 30].map((m) => (
                <Chip key={m} label={`${m} min`} active={maxMin === m} onPress={() => setMaxMin(maxMin === m ? null : m)} />
              ))}
            </View>
            <Text style={s.group}>RATING (MIN)</Text>
            <View style={{ flexDirection: "row" }}>
              {[4, 4.5, 4.8].map((r) => (
                <Chip key={r} label={`★ ${r}`} active={minRating === r} onPress={() => setMinRating(minRating === r ? 0 : r)} />
              ))}
            </View>
            <View style={{ flexDirection: "row", gap: 12, marginTop: 24 }}>
              <Button title="RESET" variant="outline" style={{ flex: 1 }} onPress={() => { setMaxMin(null); setMinRating(0); }} />
              <Button title="FILTER" style={{ flex: 1 }} onPress={() => setFilterOpen(false)} />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  search: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: colors.field, height: 52, borderRadius: radius.md, paddingHorizontal: 16 },
  overlay: { flex: 1, backgroundColor: "rgba(24,28,46,0.6)", justifyContent: "flex-end" },
  sheet: { backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: 24 },
  sheetTitle: { fontSize: 18, fontWeight: "700", color: colors.dark },
  group: { fontSize: 12, color: colors.dark, fontWeight: "700", marginTop: 18, marginBottom: 10, letterSpacing: 0.4 },
});
