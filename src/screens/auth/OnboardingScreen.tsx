import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button } from "../../components/ui";
import { colors } from "../../theme";

const slides = [
  { emoji: "🧑‍💻🍔", bg: "#FFF1E8", title: "All your favorites", text: "Get all your loved foods in one once place, you just place the order we do the rest" },
  { emoji: "👨‍🍳🍳", bg: "#FFF6D9", title: "Order from chosen chef", text: "Get all your loved foods in one once place, you just place the order we do the rest" },
  { emoji: "🛵📦", bg: "#E9F7EE", title: "Free delivery offers", text: "Get all your loved foods in one once place, you just place the order we do the rest" },
];

export default function OnboardingScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Onboarding">) {
  const [i, setI] = useState(0);
  const insets = useSafeAreaInsets();
  const last = i === slides.length - 1;
  const go = () => navigation.replace("Login");
  return (
    <View style={[s.root, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 20 }]}>
      <View style={[s.art, { backgroundColor: slides[i].bg }]}>
        <Text style={{ fontSize: 84 }}>{slides[i].emoji}</Text>
      </View>
      <Text style={s.title}>{slides[i].title}</Text>
      <Text style={s.text}>{slides[i].text}</Text>
      <View style={s.dots}>
        {slides.map((_, k) => (
          <View key={k} style={[s.dot, k === i && { backgroundColor: colors.primary, width: 22 }]} />
        ))}
      </View>
      <View style={{ flex: 1 }} />
      <Button title={last ? "GET STARTED" : "NEXT"} onPress={() => (last ? go() : setI(i + 1))} style={{ alignSelf: "stretch" }} />
      <Pressable onPress={go} style={{ padding: 16, opacity: last ? 0 : 1 }} disabled={last}>
        <Text style={{ color: colors.muted, fontSize: 15 }}>Skip</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white, paddingHorizontal: 24, alignItems: "center" },
  art: { width: "100%", aspectRatio: 1, maxHeight: 340, borderRadius: 200, alignItems: "center", justifyContent: "center", marginBottom: 32 },
  title: { fontSize: 26, fontWeight: "800", color: colors.dark, marginBottom: 12 },
  text: { fontSize: 15, color: colors.muted, textAlign: "center", lineHeight: 22, paddingHorizontal: 10 },
  dots: { flexDirection: "row", gap: 6, marginTop: 24 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#FFC9A8" },
});
