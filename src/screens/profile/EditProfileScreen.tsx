import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { Button, EmojiBadge, Field, ScreenHeader } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { colors } from "../../theme";

export default function EditProfileScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "EditProfile">) {
  const insets = useSafeAreaInsets();
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");

  return (
    <View style={{ flex: 1, backgroundColor: colors.white, paddingTop: insets.top }}>
      <ScreenHeader title="Edit Profile" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <View style={{ alignItems: "center", marginBottom: 24 }}><EmojiBadge emoji="🧑" size={110} bg="#FFD9B8" /></View>
        <Field label="FULL NAME" value={name} onChangeText={setName} autoCapitalize="words" />
        <Field label="EMAIL" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Field label="PHONE NUMBER" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Field label="BIO" value={bio} onChangeText={setBio} />
      </ScrollView>
      <View style={{ padding: 24, paddingBottom: insets.bottom + 16 }}>
        <Button title="SAVE" onPress={() => { updateUser({ name: name.trim() || user?.name, email, phone, bio }); navigation.goBack(); }} />
      </View>
    </View>
  );
}
