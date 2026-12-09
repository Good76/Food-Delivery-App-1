import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button, ScreenHeader } from "../../components/ui";
import { useCart } from "../../context/CartContext";
import { colors, radius } from "../../theme";

const DEMO_CARD = { holder: "Demo User", last4: "4242", expiry: "12/99" };

export default function AddCardScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "AddCard">) {
  const insets = useSafeAreaInsets();
  const { cards, addCard } = useCart();
  const added = cards.length > 0;

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <ScreenHeader title="Demo card" onBack={() => navigation.goBack()} />
      <View style={{ padding: 20 }}>
        <View style={styles.card}>
          <Text style={styles.name}>Demo card •••• {DEMO_CARD.last4}</Text>
          <Text style={styles.details}>Use this preset card to try the checkout flow.</Text>
        </View>
        <Button
          title={added ? "DONE" : "USE DEMO CARD"}
          onPress={() => {
            if (!added) addCard(DEMO_CARD);
            navigation.goBack();
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, marginBottom: 18, backgroundColor: colors.field, borderRadius: radius.lg },
  name: { fontSize: 19, fontWeight: "700", color: colors.dark },
  details: { fontSize: 14, marginTop: 6, color: colors.muted },
});
