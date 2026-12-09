import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { showAlert } from "../../components/feedback";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import AuthLayout from "../../components/AuthLayout";
import { Button, Field } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { colors } from "../../theme";
import Social from "./Social";

export default function LoginScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Login">) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = () => {
    if (!email.includes("@") || password.length < 4) {
      showAlert("Check your data", "Enter a valid email and a password with at least 4 characters.");
      return;
    }
    signIn(email.trim());
  };

  return (
    <AuthLayout title="Log In" subtitle="Try the demo with a sample email and password.">
      <Field label="EMAIL" placeholder="user@example.com" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Field label="PASSWORD" placeholder="• • • • • • • • •" secure value={password} onChangeText={setPassword} />
      <View style={{ flexDirection: "row", justifyContent: "flex-end", marginBottom: 24 }}>
        <Pressable onPress={() => navigation.navigate("Forgot")}>
          <Text style={{ color: colors.primary, fontSize: 13 }}>Forgot Password</Text>
        </Pressable>
      </View>
      <Button title="LOG IN" onPress={submit} />
      <View style={{ flexDirection: "row", justifyContent: "center", marginVertical: 24 }}>
        <Text style={{ color: colors.muted }}>Don’t have an account? </Text>
        <Pressable onPress={() => navigation.navigate("SignUp")}><Text style={{ color: colors.primary, fontWeight: "700" }}>SIGN UP</Text></Pressable>
      </View>
      <Text style={{ textAlign: "center", color: colors.muted, marginBottom: 12 }}>Or</Text>
      <Social onPress={() => signIn("social@example.com")} />
    </AuthLayout>
  );
}
