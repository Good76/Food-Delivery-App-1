import React, { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { showAlert } from "../../components/feedback";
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
    if (code.length < 4) return showAlert("Enter the code", "Enter any four digits for this demo.");
    if (next === "signup") {
      signIn(email, name);
    } else {
      showAlert("Demo verified", "You can return to demo sign-in.");
      navigation.popTo("Login");
    }
  };

  return (
    <AuthLayout
      title="Verification"
      subtitle={<>Demo verification for <Text style={{ fontWeight: "700", color: colors.white }}>{email}</Text>. Use any four digits.</>}
      onBack={() => navigation.goBack()}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 10 }}>
        <Text style={s.label}>CODE</Text>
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
    </AuthLayout>
  );
}

const s = StyleSheet.create({
  label: { fontSize: 12, color: colors.text, fontWeight: "500" },
  boxes: { flexDirection: "row", gap: 12, justifyContent: "space-between" },
  box: { flex: 1, height: 62, borderRadius: radius.md, backgroundColor: colors.field, alignItems: "center", justifyContent: "center", borderWidth: 1.5, borderColor: "transparent" },
  digit: { fontSize: 22, fontWeight: "700", color: colors.dark },
});
