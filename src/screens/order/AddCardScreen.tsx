import React, { useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button, Field, ScreenHeader } from "../../components/ui";
import { useCart } from "../../context/CartContext";
import { colors } from "../../theme";

export default function AddCardScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "AddCard">) {
  const insets = useSafeAreaInsets();
  const { addCard } = useCart();
  const [holder, setHolder] = useState("");
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  const fmtNumber = (t: string) => t.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const fmtExpiry = (t: string) => {
    const d = t.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const save = () => {
    const digits = number.replace(/\s/g, "");
    if (!holder.trim() || digits.length < 16 || expiry.length < 5 || cvc.length < 3) {
      return Alert.alert("Check card details", "Fill in the holder name, 16-digit number, expiry date and CVC.");
    }
    addCard({ holder: holder.trim(), last4: digits.slice(-4), expiry });
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <ScreenHeader title="Add Card" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Field label="CARD HOLDER NAME" placeholder="Demo User" autoCapitalize="words" value={holder} onChangeText={setHolder} />
        <Field label="CARD NUMBER" placeholder="2134 0000 0000 0000" keyboardType="number-pad" value={number} onChangeText={(t) => setNumber(fmtNumber(t))} />
        <View style={{ flexDirection: "row", gap: 14 }}>
          <Field style={{ flex: 1 }} label="EXPIRE DATE" placeholder="mm/yy" keyboardType="number-pad" value={expiry} onChangeText={(t) => setExpiry(fmtExpiry(t))} />
          <Field style={{ flex: 1 }} label="CVC" placeholder="•••" secure keyboardType="number-pad" maxLength={4} value={cvc} onChangeText={setCvc} />
        </View>
      </ScrollView>
      <View style={{ padding: 24, paddingBottom: insets.bottom + 16 }}>
        <Button title="ADD & MAKE PAYMENT" onPress={save} />
      </View>
    </View>
  );
}
