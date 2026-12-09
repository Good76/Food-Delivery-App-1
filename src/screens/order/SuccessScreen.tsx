import React from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button } from "../../components/ui";
import { colors } from "../../theme";

export default function SuccessScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, "Success">) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: "#FFF8F2", alignItems: "center", justifyContent: "center", padding: 28, paddingBottom: insets.bottom + 24 }}>
      <Text style={{ fontSize: 110 }}>🎉</Text>
      <Text style={{ fontSize: 28, fontWeight: "800", color: colors.dark, marginTop: 20 }}>Demo order confirmed</Text>
      <Text style={{ fontSize: 15, color: colors.muted, textAlign: "center", marginTop: 8, lineHeight: 22 }}>
        Follow demo order {route.params.orderId} in the tracker.
      </Text>
      <Button title="TRACK ORDER" onPress={() => navigation.navigate("TrackOrder", { orderId: route.params.orderId })} style={{ alignSelf: "stretch", marginTop: 40 }} />
      <Pressable onPress={() => navigation.reset({ index: 0, routes: [{ name: "Main" }] })} style={{ padding: 16 }}>
        <Text style={{ color: colors.muted }}>Back to home</Text>
      </Pressable>
    </View>
  );
}
