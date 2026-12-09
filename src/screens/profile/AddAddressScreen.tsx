import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { showAlert } from "../../components/feedback";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button, Chip, Field, ScreenHeader } from "../../components/ui";
import { Address, useCart } from "../../context/CartContext";
import { colors } from "../../theme";

const LABELS: Address["label"][] = ["HOME", "WORK", "OTHER"];

export default function AddAddressScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "AddAddress">) {
  const insets = useSafeAreaInsets();
  const { addAddress } = useCart();
  const [street, setStreet] = useState("");
  const [post, setPost] = useState("");
  const [apt, setApt] = useState("");
  const [label, setLabel] = useState<Address["label"]>("HOME");

  const save = () => {
    if (!street.trim()) return showAlert("Address is required", "Enter a street or address.");
    addAddress({ label, text: [street.trim(), apt.trim() && `apt ${apt.trim()}`, post.trim()].filter(Boolean).join(", ") });
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <ScreenHeader title="Add New Address" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Field label="ADDRESS" icon="location-outline" placeholder="Street, city" value={street} onChangeText={setStreet} autoCapitalize="words" />
        <View style={{ flexDirection: "row", gap: 14 }}>
          <Field style={{ flex: 1 }} label="POST CODE" value={post} onChangeText={setPost} keyboardType="number-pad" />
          <Field style={{ flex: 1 }} label="APARTMENT" value={apt} onChangeText={setApt} />
        </View>
        <Text style={{ fontSize: 12, color: colors.text, marginBottom: 10 }}>LABEL AS</Text>
        <View style={{ flexDirection: "row" }}>
          {LABELS.map((l) => <Chip key={l} label={l[0] + l.slice(1).toLowerCase()} active={label === l} onPress={() => setLabel(l)} />)}
        </View>
      </ScrollView>
      <View style={{ padding: 24, paddingBottom: insets.bottom + 16 }}>
        <Button title="SAVE LOCATION" onPress={save} />
      </View>
    </View>
  );
}
