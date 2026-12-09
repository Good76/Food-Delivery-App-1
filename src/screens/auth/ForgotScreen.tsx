import React, { useState } from "react";
import { showAlert } from "../../components/feedback";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import AuthLayout from "../../components/AuthLayout";
import { Button, Field } from "../../components/ui";

export default function ForgotScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Forgot">) {
  const [email, setEmail] = useState("");
  const send = () => {
    if (!email.includes("@")) return showAlert("Check your email", "Enter the email you used to register.");
    navigation.navigate("Verification", { email: email.trim(), next: "reset" });
  };
  return (
    <AuthLayout title="Forgot Password" subtitle="Try the demo verification flow" onBack={() => navigation.goBack()}>
      <Field label="EMAIL" placeholder="user@example.com" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Button title="CONTINUE TO DEMO VERIFICATION" onPress={send} style={{ marginTop: 8 }} />
    </AuthLayout>
  );
}
