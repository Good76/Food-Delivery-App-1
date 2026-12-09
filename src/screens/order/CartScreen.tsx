import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button, Empty, ScreenHeader, Stepper } from "../../components/ui";
import { DishPhoto } from "../../components/FoodPhoto";
import { itemPrice, sizeLabel, unitPrice, useCart } from "../../context/CartContext";
import { colors, radius } from "../../theme";

export default function CartScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Cart">) {
  const insets = useSafeAreaInsets();
  const { items, total, deliveryFee, changeQty, remove, deliveryAddress, setDeliveryAddress } = useCart();
  const [editAddr, setEditAddr] = useState(false);
  const [breakdown, setBreakdown] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: colors.dark, paddingTop: insets.top }}>
      <StatusBar style="light" />
      <ScreenHeader title="Cart" dark onBack={() => navigation.goBack()} />
      {items.length === 0 ? (
        <View style={{ flex: 1, backgroundColor: colors.white, marginTop: 12, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl }}>
          <Empty emoji="🛒" title="Your cart is empty" text="Add a dish from any restaurant to get started." />
          <Button title="BROWSE RESTAURANTS" onPress={() => navigation.navigate("Main")} style={{ margin: 24, marginBottom: insets.bottom + 24 }} />
        </View>
      ) : (
        <>
          <ScrollView contentContainerStyle={{ padding: 20 }}>
            {items.map((i) => (
              <View key={i.key} style={s.row}>
                <View style={s.photo}><DishPhoto dish={i.dish} /></View>
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <Text style={s.name} numberOfLines={1}>{i.dish.name}</Text>
                    <Pressable onPress={() => remove(i.key)} hitSlop={10} style={s.x}>
                      <Ionicons name="close" size={14} color={colors.white} />
                    </Pressable>
                  </View>
                  <Text style={s.price}>{unitPrice(i.dish, i.size)} ₸</Text>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <Text style={s.size}>{sizeLabel(i.dish, i.size)}</Text>
                    <Stepper qty={i.qty} onChange={(d) => changeQty(i.key, d)} dark />
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={[s.sheet, { paddingBottom: insets.bottom + 16 }]}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
              <Text style={s.cap}>DELIVERY ADDRESS</Text>
              <Pressable onPress={() => setEditAddr((e) => !e)}><Text style={s.link}>{editAddr ? "DONE" : "EDIT"}</Text></Pressable>
            </View>
            <TextInput
              value={deliveryAddress}
              onChangeText={setDeliveryAddress}
              editable={editAddr}
              style={[s.addr, editAddr && { borderColor: colors.primary, borderWidth: 1.5 }]}
            />
            <Pressable onPress={() => setBreakdown((b) => !b)} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 16 }}>
              <Text style={s.total}><Text style={s.cap}>TOTAL: </Text>{total} ₸</Text>
              <Text style={s.link}>Breakdown {breakdown ? "▴" : "▾"}</Text>
            </Pressable>
            {breakdown ? (
              <View style={{ marginBottom: 12 }}>
                {items.map((i) => (
                  <View key={i.key} style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 4 }}>
                    <Text style={s.cap}>{i.dish.name} x{i.qty}</Text>
                    <Text style={s.cap}>{itemPrice(i)} ₸</Text>
                  </View>
                ))}
                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                  <Text style={s.cap}>Delivery</Text><Text style={s.cap}>{deliveryFee ? `${deliveryFee} ₸` : "Free"}</Text>
                </View>
              </View>
            ) : null}
            <Button title="PLACE ORDER" disabled={!deliveryAddress.trim()} onPress={() => navigation.navigate("Payment")} />
          </View>
        </>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  photo: { width: 72, height: 72, overflow: "hidden", borderRadius: radius.md, alignItems: "center", justifyContent: "center", backgroundColor: colors.primarySoft },
  row: { flexDirection: "row", marginBottom: 22 },
  name: { color: colors.white, fontSize: 16, fontWeight: "600", flex: 1, marginRight: 8 },
  price: { color: colors.white, fontSize: 20, fontWeight: "800", marginVertical: 4 },
  size: { color: "#C9CCDB", fontSize: 15 },
  x: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.danger, alignItems: "center", justifyContent: "center" },
  sheet: { backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: 24 },
  cap: { fontSize: 13, color: colors.muted, fontWeight: "500" },
  link: { fontSize: 13, color: colors.primary, fontWeight: "700" },
  addr: { backgroundColor: colors.field, borderRadius: radius.md, height: 54, paddingHorizontal: 16, color: colors.text, fontSize: 14 },
  total: { fontSize: 28, fontWeight: "800", color: colors.dark },
});
