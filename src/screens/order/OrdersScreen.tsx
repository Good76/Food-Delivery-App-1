import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { showAlert } from "../../components/feedback";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TabScreenProps } from "../../navigation/types";
import { Button, Empty, EmojiBadge } from "../../components/ui";
import { useCart } from "../../context/CartContext";
import { Order } from "../../types";
import { colors, radius } from "../../theme";

export default function OrdersScreen({ navigation }: TabScreenProps<"Orders">) {
  const insets = useSafeAreaInsets();
  const { orders, setOrderStatus, add } = useCart();
  const [tab, setTab] = useState<"ongoing" | "history">("ongoing");
  const list = orders.filter((o) => (tab === "ongoing" ? o.status === "ongoing" : o.status !== "ongoing"));

  const reorder = (o: Order) => {
    o.items.forEach((i) => add(i.dish, i.size, i.qty, i.restaurantName));
    navigation.navigate("Cart");
  };
  const cancel = (o: Order) =>
    showAlert("Cancel order?", `${o.id} from ${o.restaurantName} will be canceled.`, [
      { text: "Keep order", style: "cancel" },
      { text: "Cancel order", style: "destructive", onPress: () => setOrderStatus(o.id, "canceled") },
    ]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <Text style={s.h1}>My Orders</Text>
      <View style={s.tabs}>
        {(["ongoing", "history"] as const).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[s.tab, tab === t && s.tabOn]}>
            <Text style={[s.tabText, tab === t && { color: colors.primary }]}>{t === "ongoing" ? "Ongoing" : "History"}</Text>
          </Pressable>
        ))}
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, flexGrow: 1 }}>
        {list.length === 0 ? (
          <Empty emoji="🧾" title={tab === "ongoing" ? "No ongoing orders" : "No orders yet"} text="Your orders will show up here." />
        ) : (
          list.map((o) => (
            <View key={o.id} style={s.card}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <EmojiBadge emoji={o.items[0].dish.emoji} size={56} bg="#FFEFE4" />
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <Text style={s.name}>{o.restaurantName}</Text>
                    <Text style={s.id}>{o.id}</Text>
                  </View>
                  <Text style={s.meta} numberOfLines={1}>{o.items.map((i) => `${i.dish.name} x${i.qty}`).join(", ")}</Text>
                  <Text style={s.meta}>
                    <Text style={{ fontWeight: "800", color: colors.dark }}>{o.total} ₸</Text>  {o.date}  ·{" "}
                    <Text style={{ color: o.status === "canceled" ? colors.danger : o.status === "completed" ? colors.success : colors.primary, fontWeight: "700" }}>
                      {o.status === "ongoing" ? "On the way" : o.status === "completed" ? "Completed" : "Canceled"}
                    </Text>
                  </Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", gap: 12, marginTop: 14 }}>
                {o.status === "ongoing" ? (
                  <>
                    <Button small title="TRACK ORDER" style={{ flex: 1 }} onPress={() => navigation.navigate("TrackOrder", { orderId: o.id })} />
                    <Button small variant="danger" title="CANCEL" style={{ flex: 1 }} onPress={() => cancel(o)} />
                  </>
                ) : (
                  <Button small title="RE-ORDER" style={{ flex: 1 }} onPress={() => reorder(o)} />
                )}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  h1: { fontSize: 22, fontWeight: "700", color: colors.dark, paddingHorizontal: 20, paddingTop: 14 },
  tabs: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: colors.border, marginTop: 14 },
  tab: { flex: 1, alignItems: "center", paddingVertical: 12, borderBottomWidth: 3, borderBottomColor: "transparent" },
  tabOn: { borderBottomColor: colors.primary },
  tabText: { fontSize: 15, fontWeight: "600", color: colors.muted },
  card: { backgroundColor: colors.white, borderRadius: radius.lg, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
  name: { fontSize: 15, fontWeight: "700", color: colors.dark, flex: 1 },
  id: { fontSize: 12, color: colors.primary, fontWeight: "600" },
  meta: { fontSize: 12, color: colors.muted, marginTop: 4 },
});
