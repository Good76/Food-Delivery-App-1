import React, { useState } from "react";
import {
  ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export function Button({
  title, onPress, variant = "primary", disabled, style, small,
}: {
  title: string; onPress?: () => void; variant?: "primary" | "outline" | "danger";
  disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean;
}) {
  const outline = variant !== "primary";
  const c = variant === "danger" ? colors.danger : colors.primary;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        s.btn, small && s.btnSmall,
        outline ? { borderWidth: 1.5, borderColor: c, backgroundColor: "transparent" } : { backgroundColor: c },
        (pressed || disabled) && { opacity: disabled ? 0.5 : 0.85 }, style,
      ]}
    >
      <Text style={[s.btnText, small && { fontSize: 12 }, outline && { color: c }]}>{title}</Text>
    </Pressable>
  );
}

export function Field({
  label, icon, secure, style, ...rest
}: TextInputProps & { label?: string; icon?: IconName; secure?: boolean; style?: StyleProp<ViewStyle> }) {
  const [hidden, setHidden] = useState(!!secure);
  return (
    <View style={[{ marginBottom: 16 }, style]}>
      {label ? <Text style={s.label}>{label}</Text> : null}
      <View style={s.field}>
        {icon ? <Ionicons name={icon} size={18} color={colors.muted} style={{ marginRight: 8 }} /> : null}
        <TextInput
          placeholderTextColor={colors.muted}
          style={s.input}
          secureTextEntry={hidden}
          autoCapitalize="none"
          {...rest}
        />
        {secure ? (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
            <Ionicons name={hidden ? "eye-off-outline" : "eye-outline"} size={18} color={colors.muted} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

export function RoundIcon({
  name, onPress, dark, size = 22, badge,
}: { name: IconName; onPress?: () => void; dark?: boolean; size?: number; badge?: number }) {
  return (
    <Pressable onPress={onPress} style={[s.round, dark && { backgroundColor: colors.darkCard }]}>
      <Ionicons name={name} size={size} color={dark ? colors.white : colors.dark} />
      {badge ? (
        <View style={s.badge}><Text style={s.badgeText}>{badge}</Text></View>
      ) : null}
    </Pressable>
  );
}

export function ScreenHeader({
  title, onBack, right, dark,
}: { title?: string; onBack?: () => void; right?: React.ReactNode; dark?: boolean }) {
  return (
    <View style={s.header}>
      {onBack ? <RoundIcon name="chevron-back" onPress={onBack} dark={dark} /> : <View style={{ width: 42 }} />}
      <Text style={[s.headerTitle, dark && { color: colors.white }]} numberOfLines={1}>{title}</Text>
      <View style={{ minWidth: 42, alignItems: "flex-end" }}>{right}</View>
    </View>
  );
}

export function Chip({
  label, active, onPress, icon,
}: { label: string; active?: boolean; onPress?: () => void; icon?: string }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, active && { backgroundColor: colors.primary, borderColor: colors.primary }]}>
      {icon ? <Text style={{ marginRight: 6 }}>{icon}</Text> : null}
      <Text style={[s.chipText, active && { color: colors.white }]}>{label}</Text>
    </Pressable>
  );
}

export function Rating({ value, minutes, free }: { value: number; minutes?: number; free?: boolean }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Ionicons name="star-outline" size={15} color={colors.primary} />
      <Text style={s.meta}> {value > 0 ? value.toFixed(1) : "Not rated"}</Text>
      {free !== undefined ? (
        <>
          <Ionicons name="bicycle-outline" size={16} color={colors.primary} style={{ marginLeft: 14 }} />
          <Text style={s.meta}> {free ? "Free" : "500 ₸ (demo)"}</Text>
        </>
      ) : null}
      {minutes ? (
        <>
          <Ionicons name="time-outline" size={15} color={colors.primary} style={{ marginLeft: 14 }} />
          <Text style={s.meta}> {minutes} min</Text>
        </>
      ) : null}
    </View>
  );
}

export function Stepper({
  qty, onChange, dark,
}: { qty: number; onChange: (delta: number) => void; dark?: boolean }) {
  return (
    <View style={[s.stepper, dark && { backgroundColor: colors.darkCard }]}>
      <Pressable onPress={() => onChange(-1)} hitSlop={8}>
        <Ionicons name="remove" size={18} color={dark ? colors.white : colors.dark} />
      </Pressable>
      <Text style={[s.stepQty, dark && { color: colors.white }]}>{qty}</Text>
      <Pressable onPress={() => onChange(1)} hitSlop={8}>
        <Ionicons name="add" size={18} color={dark ? colors.white : colors.dark} />
      </Pressable>
    </View>
  );
}

export function EmojiBadge({
  emoji, size = 56, bg = colors.primarySoft,
}: { emoji: string; size?: number; bg?: string }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: size * 0.5 }}>{emoji}</Text>
    </View>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{title}</Text>
      {action ? (
        <Pressable onPress={onAction}><Text style={s.meta}>{action}</Text></Pressable>
      ) : null}
    </View>
  );
}

export function Loading() {
  return <View style={s.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
}

export function ErrorView({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View style={s.center}>
      <Text style={{ fontSize: 40, marginBottom: 8 }}>🛰️</Text>
      <Text style={[s.sectionTitle, { textAlign: "center" }]}>Something went wrong</Text>
      <Text style={[s.meta, { textAlign: "center", marginVertical: 10 }]}>{message}</Text>
      {onRetry ? <Button title="TRY AGAIN" onPress={onRetry} style={{ alignSelf: "stretch" }} /> : null}
    </View>
  );
}

export function Empty({ emoji, title, text }: { emoji: string; title: string; text?: string }) {
  return (
    <View style={s.center}>
      <Text style={{ fontSize: 48 }}>{emoji}</Text>
      <Text style={[s.sectionTitle, { marginTop: 8 }]}>{title}</Text>
      {text ? <Text style={[s.meta, { textAlign: "center", marginTop: 4 }]}>{text}</Text> : null}
    </View>
  );
}

const s = StyleSheet.create({
  btn: { height: 56, borderRadius: radius.md, alignItems: "center", justifyContent: "center", paddingHorizontal: 20 },
  btnSmall: { height: 38, borderRadius: radius.sm, paddingHorizontal: 14 },
  btnText: { color: colors.white, fontWeight: "700", fontSize: 15, letterSpacing: 0.4 },
  label: { fontSize: 12, color: colors.text, marginBottom: 8, fontWeight: "500" },
  field: {
    flexDirection: "row", alignItems: "center", backgroundColor: colors.field,
    borderRadius: radius.md, paddingHorizontal: 16, height: 54,
  },
  input: { flex: 1, fontSize: 14, color: colors.text, height: "100%" },
  round: { width: 42, height: 42, borderRadius: 21, backgroundColor: "#ECF0F4", alignItems: "center", justifyContent: "center" },
  badge: {
    position: "absolute", top: -2, right: -2, minWidth: 18, height: 18, borderRadius: 9,
    backgroundColor: colors.primary, alignItems: "center", justifyContent: "center", paddingHorizontal: 4,
  },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: "700" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 10 },
  headerTitle: { flex: 1, textAlign: "center", fontSize: 17, fontWeight: "600", color: colors.dark, marginHorizontal: 8 },
  chip: {
    flexDirection: "row", alignItems: "center", paddingHorizontal: 16, height: 42, borderRadius: radius.pill,
    borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.white, marginRight: 10,
  },
  chipText: { fontSize: 14, fontWeight: "500", color: colors.text },
  meta: { fontSize: 13, color: colors.text },
  stepper: {
    flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#EEF1F5",
    paddingHorizontal: 14, height: 40, borderRadius: radius.pill,
  },
  stepQty: { fontSize: 15, fontWeight: "700", color: colors.dark, minWidth: 14, textAlign: "center" },
  section: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 22, marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: colors.dark },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32 },
});
