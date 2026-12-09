import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { showAlert } from "../../components/feedback";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TabScreenProps } from "../../navigation/types";
import { EmojiBadge } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { colors, radius } from "../../theme";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export default function ProfileScreen({ navigation }: TabScreenProps<"Profile">) {
  const insets = useSafeAreaInsets();
  const { user, signOut } = useAuth();

  const Row = ({ icon, label, onPress, danger }: { icon: IconName; label: string; onPress: () => void; danger?: boolean }) => (
    <Pressable onPress={onPress} style={s.row}>
      <View style={[s.rowIcon, danger && { backgroundColor: "#FFE9EB" }]}>
        <Ionicons name={icon} size={18} color={danger ? colors.danger : colors.primary} />
      </View>
      <Text style={[s.rowText, danger && { color: colors.danger }]}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <Text style={s.h1}>Profile</Text>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 24 }}>
          <EmojiBadge emoji="🧑" size={84} bg="#FFD9B8" />
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={s.name}>{user?.name}</Text>
            <Text style={s.sub}>{user?.bio}</Text>
            <Text style={s.sub}>{user?.email}</Text>
          </View>
        </View>
        <View style={s.group}>
          <Row icon="person-outline" label="Personal Info" onPress={() => navigation.navigate("EditProfile")} />
          <Row icon="location-outline" label="Addresses" onPress={() => navigation.navigate("Addresses")} />
        </View>
        <View style={s.group}>
          <Row icon="bag-outline" label="Cart" onPress={() => navigation.navigate("Cart")} />
          <Row icon="card-outline" label="Payment Method" onPress={() => navigation.navigate("AddCard")} />
        </View>
        <View style={s.group}>
          <Row
            icon="log-out-outline"
            label="Log Out"
            danger
            onPress={() => showAlert("Log out", "Do you want to log out?", [
              { text: "Cancel", style: "cancel" },
              { text: "Log out", style: "destructive", onPress: signOut },
            ])}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  h1: { fontSize: 22, fontWeight: "700", color: colors.dark, paddingHorizontal: 20, paddingTop: 14 },
  name: { fontSize: 20, fontWeight: "700", color: colors.dark },
  sub: { fontSize: 14, color: colors.muted, marginTop: 3 },
  group: { backgroundColor: colors.field, borderRadius: radius.lg, paddingHorizontal: 16, marginBottom: 18 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 16 },
  rowIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.white, alignItems: "center", justifyContent: "center", marginRight: 14 },
  rowText: { flex: 1, fontSize: 15, color: colors.text },
});
