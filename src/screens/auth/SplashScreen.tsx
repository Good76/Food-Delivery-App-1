import React, { useEffect } from "react";
import { View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import Logo from "./Logo";

export default function SplashScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Splash">) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace("Onboarding"), 1800);
    return () => clearTimeout(t);
  }, [navigation]);
  return (
    <View style={{ flex: 1, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}>
      <Logo size={56} />
    </View>
  );
}
