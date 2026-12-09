import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Empty, EmojiBadge, ScreenHeader } from "../../components/ui";
import { useCart } from "../../context/CartContext";
import { colors, radius, shadow } from "../../theme";

const STEPS = [
  { at: 0, label: "Order placed" },
  { at: 0.2, label: "Restaurant is cooking" },
  { at: 0.45, label: "Courier is on the way" },
  { at: 0.85, label: "Almost there" },
  { at: 1, label: "Delivered" },
];

/** Симуляция трекинга: курьер едет от ресторана к вам (без нативных карт, чтобы работало в Expo Go без ключей). */
export default function TrackOrderScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "TrackOrder">) {
  const insets = useSafeAreaInsets();
  const { orders, setOrderStatus } = useCart();
  const order = orders.find((o) => o.status === "ongoing") ?? orders[0];
  const [p, setP] = useState(order?.status === "completed" ? 1 : 0);
  const done = useRef(false);

  useEffect(() => {
    if (!order || order.status !== "ongoing") return;
    const t = setInterval(() => setP((v) => Math.min(1, v + 0.04)), 1000);
    return () => clearInterval(t);
  }, [order?.id, order?.status]);

  useEffect(() => {
    if (order && p >= 1 && !done.current) {
      done.current = true;
      setOrderStatus(order.id, "completed");
    }
  }, [p, order, setOrderStatus]);

  if (!order) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
        <ScreenHeader title="Track Order" onBack={() => navigation.goBack()} />
        <Empty emoji="🛵" title="No active orders" text="Place an order to follow your courier." />
      </View>
    );
  }

  const step = [...STEPS].reverse().find((x) => p >= x.at)!;
  const left = 14 + 62 * p;
  const top = 18 + 56 * p;
  const mins = Math.max(0, Math.round(20 * (1 - p)));

  return (
    <View style={{ flex: 1, backgroundColor: "#E8F3E3" }}>
      <View style={{ paddingTop: insets.top }}>
        <ScreenHeader title="Track Order" onBack={() => navigation.goBack()} />
      </View>
      <View style={{ flex: 1 }}>
        <View style={[s.blob, { top: "8%", left: "-10%", width: 200, height: 150 }]} />
        <View style={[s.blob, { top: "45%", right: "-12%", width: 220, height: 170 }]} />
        <View style={[s.road, { top: "30%" }]} />
        <View style={[s.road, { top: "62%" }]} />
        {Array.from({ length: 12 }).map((_, k) => (
          <View key={k} style={[s.dotLine, { left: `${14 + (62 * k) / 11}%`, top: `${18 + (56 * k) / 11}%` }]} />
        ))}
        <Text style={[s.pin, { left: "10%", top: "14%" }]}>🍽️</Text>
        <Text style={[s.pin, { left: "76%", top: "74%" }]}>📍</Text>
        <Text style={[s.pin, { left: `${left}%`, top: `${top}%`, fontSize: 30 }]}>🛵</Text>
      </View>
      <View style={[s.card, { paddingBottom: insets.bottom + 18 }]}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <EmojiBadge emoji={order.items[0].dish.emoji} size={56} bg="#FFD9B8" />
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={s.title}>{order.restaurantName}</Text>
            <Text style={s.sub}>{order.id} · {order.items.reduce((a, i) => a + i.qty, 0)} items · {order.total} ₸</Text>
          </View>
        </View>
        <View style={s.bar}><View style={[s.fill, { width: `${p * 100}%` }]} /></View>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={s.step}>{step.label}</Text>
          <Text style={s.sub}>{p >= 1 ? "Enjoy your meal!" : `~${mins} min`}</Text>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  blob: { position: "absolute", backgroundColor: "#BFE0A8", borderRadius: 90 },
  road: { position: "absolute", left: 0, right: 0, height: 16, backgroundColor: "#FFFFFF", opacity: 0.8 },
  dotLine: { position: "absolute", width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary },
  pin: { position: "absolute", fontSize: 28 },
  card: { backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: 22, ...shadow },
  title: { fontSize: 17, fontWeight: "700", color: colors.dark },
  sub: { fontSize: 13, color: colors.muted, marginTop: 2 },
  bar: { height: 8, borderRadius: 4, backgroundColor: colors.field, marginVertical: 16, overflow: "hidden" },
  fill: { height: "100%", backgroundColor: colors.primary, borderRadius: 4 },
  step: { fontSize: 15, fontWeight: "700", color: colors.primary },
});
