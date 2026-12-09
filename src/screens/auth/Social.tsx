import React from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme";

export default function Social({ onPress }: { onPress: () => void }) {
  const items: { name: React.ComponentProps<typeof Ionicons>["name"]; bg: string }[] = [
    { name: "logo-facebook", bg: "#395998" },
    { name: "logo-twitter", bg: "#169CE8" },
    { name: "logo-apple", bg: "#1B1F2E" },
  ];
  return (
    <View style={{ flexDirection: "row", justifyContent: "center", gap: 18, marginTop: 8 }}>
      {items.map((i) => (
        <Pressable key={i.name} onPress={onPress} style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: i.bg, alignItems: "center", justifyContent: "center" }}>
          <Ionicons name={i.name} size={24} color={colors.white} />
        </Pressable>
      ))}
    </View>
  );
}
