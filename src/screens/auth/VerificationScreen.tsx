import React, { useRef, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import AuthLayout from "../../components/AuthLayout";
import { Button } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { colors, radius } from "../../theme";

export default function VerificationScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, "Verification">) {
  const { email, name, next } = route.params;
  const { signIn } = useAuth();
  const [code, setCode] = useState("");
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);

  const verify = () => {
    if (code.length < 4) return Alert.alert("Enter the code", "Type the 4-digit code we sent to your email.");
    if (next === "signup") {
      signIn(email, name);
    } else {
      Alert.alert("Verified", "You can now sign in again.");
      navigation.popTo("Login");
    }
  };

  return (
    <AuthLayout
      title="Verification"
      subtitle={<>We have sent a code to your email{"\n"}<Text style={{ fontWeight: "700", color: colors.white }}>{email}</Text></>}
      onBack={() => navigation.goBack()}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 10 }}>
        <Text style={s.label}>CODE</Text>
        <Text style={{ color: colors.primary, fontSize: 12 }}>Resend in 50 sec</Text>
      </View>
      <Pressable onPress={() => input.current?.focus()} style={s.boxes}>
        {[0, 1, 2, 3].map((k) => (
          <View key={k} style={[s.box, code.length === k && { borderColor: colors.primary }]}>
            <Text style={s.digit}>{code[k] ?? ""}</Text>
          </View>
        ))}
      </Pressable>
      <TextInput
        ref={input}
        value={code}
        onChangeText={(t) => setCode(t.replace(/\D/g, "").slice(0, 4))}
        keyboardType="number-pad"
        maxLength={4}
        autoFocus
        style={{ position: "absolute", opacity: 0, height: 1, width: 1 }}
      />
      <Button title="VERIFY" onPress={verify} style={{ marginTop: 24 }} />
      <Text style={{ textAlign: "center", color: colors.muted, marginTop: 16, fontSize: 12 }}>
        Demo: any 4 digits work.
      </Text>
    </AuthLayout>
  );
}

const s = StyleSheet.create({
  label: { fontSize: 12, color: colors.text, fontWeight: "500" },
  boxes: { flexDirection: "row", gap: 12, justifyContent: "space-between" },
  box: { flex: 1, height: 62, borderRadius: radius.md, backgroundColor: colors.field, alignItems: "center", justifyContent: "center", borderWidth: 1.5, borderColor: "transparent" },
  digit: { fontSize: 22, fontWeight: "700", color: colors.dark },
});
