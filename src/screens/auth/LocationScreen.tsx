import React from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button } from "../../components/ui";
import { colors } from "../../theme";

export default function LocationScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Location">) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.white, alignItems: "center", justifyContent: "center", padding: 24, paddingBottom: insets.bottom + 24 }}>
      <View style={{ width: 240, height: 240, borderRadius: 40, backgroundColor: "#FFF4D6", alignItems: "center", justifyContent: "center", marginBottom: 48 }}>
        <Text style={{ fontSize: 110 }}>📍</Text>
      </View>
      <Button title="BROWSE DEMO MENU" onPress={() => navigation.replace("Main")} style={{ alignSelf: "stretch" }} />
      <Text style={{ color: colors.muted, fontSize: 11, textAlign: "center", marginTop: 20, letterSpacing: 0.3 }}>
        Start with a demo delivery address in Almaty. You can change it from the home screen.
      </Text>
    </View>
  );
}
