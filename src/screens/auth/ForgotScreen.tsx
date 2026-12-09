import React, { useState } from "react";
import { Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import AuthLayout from "../../components/AuthLayout";
import { Button, Field } from "../../components/ui";

export default function ForgotScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Forgot">) {
  const [email, setEmail] = useState("");
  const send = () => {
    if (!email.includes("@")) return Alert.alert("Check your email", "Enter the email you used to register.");
    navigation.navigate("Verification", { email: email.trim(), next: "reset" });
  };
  return (
    <AuthLayout title="Forgot Password" subtitle="Please sign in to your existing account" onBack={() => navigation.goBack()}>
      <Field label="EMAIL" placeholder="user@example.com" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Button title="SEND CODE" onPress={send} style={{ marginTop: 8 }} />
    </AuthLayout>
  );
}
