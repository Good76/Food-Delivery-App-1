import React from "react";
import { Text, View } from "react-native";
import { colors } from "../../theme";

export default function Logo({ size = 48, light }: { size?: number; light?: boolean }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Text style={{ fontSize: size, fontWeight: "800", color: light ? colors.white : colors.dark, letterSpacing: -1 }}>F</Text>
      <Text style={{ fontSize: size * 0.9 }}>🍳</Text>
      <Text style={{ fontSize: size, fontWeight: "800", color: light ? colors.white : colors.dark, letterSpacing: -1 }}>od</Text>
    </View>
  );
}
