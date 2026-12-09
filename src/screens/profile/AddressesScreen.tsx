import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { showAlert } from "../../components/feedback";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button, Empty, ScreenHeader } from "../../components/ui";
import { useCart } from "../../context/CartContext";
import { colors, radius } from "../../theme";

export default function AddressesScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Addresses">) {
  const insets = useSafeAreaInsets();
  const { addresses, removeAddress, deliveryAddress, setDeliveryAddress } = useCart();
  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <ScreenHeader title="My Address" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 20, flexGrow: 1 }}>
        {addresses.length === 0 ? <Empty emoji="📍" title="No saved addresses" text="Add your home or work address." /> : null}
        {addresses.map((a) => {
          const active = a.text === deliveryAddress;
          return (
            <Pressable key={a.id} onPress={() => setDeliveryAddress(a.text)} style={[s.card, active && { borderColor: colors.primary }]}>
              <View style={s.icon}><Ionicons name={a.label === "HOME" ? "home-outline" : a.label === "WORK" ? "briefcase-outline" : "location-outline"} size={20} color={colors.primary} /></View>
              <View style={{ flex: 1, marginHorizontal: 14 }}>
                <Text style={s.label}>{a.label}{active ? "  (deliver here)" : ""}</Text>
                <Text style={s.text}>{a.text}</Text>
              </View>
              <Pressable
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel={`Delete ${a.label.toLowerCase()} address`}
                onPress={(event) => { event.stopPropagation(); showAlert("Delete address?", a.text, [
                  { text: "Cancel", style: "cancel" },
                  { text: "Delete", style: "destructive", onPress: () => removeAddress(a.id) },
                ]); }}
              >
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
              </Pressable>
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={{ padding: 24, paddingBottom: insets.bottom + 16 }}>
        <Button title="ADD NEW ADDRESS" onPress={() => navigation.navigate("AddAddress")} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", backgroundColor: colors.field, borderRadius: radius.lg, padding: 16, marginBottom: 14, borderWidth: 1.5, borderColor: "transparent" },
  icon: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  label: { fontSize: 14, fontWeight: "700", color: colors.dark },
  text: { fontSize: 13, color: colors.muted, marginTop: 4, lineHeight: 18 },
});
