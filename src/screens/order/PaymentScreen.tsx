import React, { useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button, ScreenHeader } from "../../components/ui";
import { useCart } from "../../context/CartContext";
import { colors, radius } from "../../theme";

const METHODS = [
  { id: "Cash", icon: "💵" },
  { id: "Demo card", icon: "💳" },
] as const;
type Method = typeof METHODS[number]["id"];

export default function PaymentScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Payment">) {
  const insets = useSafeAreaInsets();
  const { items, total, cards, deliveryAddress, placeOrder } = useCart();
  const [method, setMethod] = useState<Method>("Cash");
  const needsCard = method !== "Cash";
  const blocked = (needsCard && cards.length === 0) || !items.length || !deliveryAddress.trim();
  const submitting = useRef(false);

  const pay = () => {
    if (blocked || submitting.current) return;
    const order = placeOrder();
    if (order) submitting.current = true;
    if (order) navigation.reset({ index: 1, routes: [{ name: "Main" }, { name: "Success", params: { orderId: order.id } }] });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <ScreenHeader title="Demo payment" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={{ color: colors.muted, marginBottom: 14 }}>Simulation only. Try checkout with cash or the built-in demo card. No charge is made.</Text>
        <View style={{ flexDirection: "row", gap: 10 }}>
          {METHODS.map((m) => (
            <Pressable key={m.id} onPress={() => setMethod(m.id)} style={[s.tile, method === m.id && s.tileOn]}>
              {method === m.id ? (
                <View style={s.check}><Ionicons name="checkmark" size={12} color={colors.white} /></View>
              ) : null}
              <Text style={{ fontSize: 24 }}>{m.icon}</Text>
              <Text style={s.tileText}>{m.id}</Text>
            </Pressable>
          ))}
        </View>

        {!needsCard ? (
          <View style={s.box}><Text style={s.boxTitle}>Pay with cash</Text><Text style={s.boxText}>No money will be charged. This is a training order.</Text></View>
        ) : cards.length === 0 ? (
          <View style={s.box}>
            <Text style={{ fontSize: 44 }}>💳</Text>
            <Text style={s.boxTitle}>No card added</Text>
            <Text style={s.boxText}>Add the built-in test card to try card checkout.</Text>
          </View>
        ) : (
          cards.map((c, i) => (
            <View key={i} style={[s.box, { alignItems: "flex-start" }]}>
              <Text style={s.boxTitle}>{method} •••• {c.last4}</Text>
              <Text style={s.boxText}>{c.holder} · expires {c.expiry}</Text>
            </View>
          ))
        )}

        {needsCard && !cards.length ? (
          <Pressable onPress={() => navigation.navigate("AddCard")} style={s.add}>
            <Text style={{ color: colors.primary, fontWeight: "700" }}>+ ADD DEMO CARD</Text>
          </Pressable>
        ) : null}
      </ScrollView>

      <View style={[s.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Text style={s.total}><Text style={{ fontSize: 13, color: colors.muted, fontWeight: "500" }}>TOTAL: </Text>{total} ₸</Text>
        <Button title="CONFIRM DEMO ORDER" onPress={pay} disabled={blocked} style={{ marginTop: 12 }} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  tile: { flex: 1, height: 82, borderRadius: radius.md, backgroundColor: colors.field, alignItems: "center", justifyContent: "center", gap: 6, borderWidth: 2, borderColor: "transparent" },
  tileOn: { backgroundColor: colors.white, borderColor: colors.primary },
  tileText: { fontSize: 11, color: colors.text, fontWeight: "500" },
  check: { position: "absolute", top: 6, right: 6, width: 18, height: 18, borderRadius: 9, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  box: { backgroundColor: colors.field, borderRadius: radius.lg, padding: 24, alignItems: "center", marginTop: 18 },
  boxTitle: { fontSize: 16, fontWeight: "700", color: colors.dark, marginTop: 6 },
  boxText: { fontSize: 13, color: colors.muted, marginTop: 4, textAlign: "center" },
  add: { height: 56, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border, alignItems: "center", justifyContent: "center", marginTop: 16 },
  footer: { padding: 24, borderTopWidth: 1, borderTopColor: colors.border },
  total: { fontSize: 28, fontWeight: "800", color: colors.dark },
});
