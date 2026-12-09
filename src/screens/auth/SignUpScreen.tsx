import React, { useState } from "react";
import { showAlert } from "../../components/feedback";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import AuthLayout from "../../components/AuthLayout";
import { Button, Field } from "../../components/ui";

export default function SignUpScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "SignUp">) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [pass2, setPass2] = useState("");

  const submit = () => {
    if (!name.trim() || !email.includes("@") || pass.length < 4) {
      showAlert("Check your data", "Fill in your name, a valid email and a password (4+ characters).");
    } else if (pass !== pass2) {
      showAlert("Passwords do not match", "Re-type your password in both fields.");
    } else {
      navigation.navigate("Verification", { email: email.trim(), name: name.trim(), next: "signup" });
    }
  };

  return (
    <AuthLayout title="Sign Up" subtitle="Please sign up to get started" onBack={() => navigation.goBack()}>
      <Field label="NAME" placeholder="John doe" autoCapitalize="words" value={name} onChangeText={setName} />
      <Field label="EMAIL" placeholder="user@example.com" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Field label="PASSWORD" placeholder="• • • • • • • • •" secure value={pass} onChangeText={setPass} />
      <Field label="RE-TYPE PASSWORD" placeholder="• • • • • • • • •" secure value={pass2} onChangeText={setPass2} />
      <Button title="SIGN UP" onPress={submit} style={{ marginTop: 8 }} />
    </AuthLayout>
  );
}
