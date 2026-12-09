import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { colors, radius } from "../theme";
import { RoundIcon } from "./ui";

/** Тёмная шапка + белый «лист» с формой — как на экранах Log In / Sign Up в макете. */
export default function AuthLayout({
  title, subtitle, onBack, children,
}: { title: string; subtitle?: React.ReactNode; onBack?: () => void; children: React.ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.dark }}>
      <StatusBar style="light" />
      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20 }}>
        {onBack ? <RoundIcon name="chevron-back" onPress={onBack} dark /> : <View style={{ height: 42 }} />}
        <Text style={s.title}>{title}</Text>
        {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          style={s.sheet}
          contentContainerStyle={{ padding: 24, paddingBottom: insets.bottom + 24 }}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const s = StyleSheet.create({
  title: { color: colors.white, fontSize: 30, fontWeight: "700", textAlign: "center", marginTop: 4 },
  subtitle: { color: "#C9CCDB", fontSize: 15, textAlign: "center", marginTop: 8, marginBottom: 28 },
  sheet: { flex: 1, backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl },
});
