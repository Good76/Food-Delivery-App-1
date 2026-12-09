import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { CartProvider } from "./src/context/CartContext";
import Navigation from "./src/navigation";

function Session() {
  const { user } = useAuth();
  return (
    <CartProvider key={user ? "signed-in" : "signed-out"}>
      <StatusBar style="auto" />
      <Navigation />
    </CartProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Session />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
