import Constants from "expo-constants";
import { Platform } from "react-native";

function resolveHost(): string {
  if (Platform.OS === "web" && typeof window !== "undefined") return window.location.hostname;

  const hostUri = Constants.expoConfig?.hostUri;
  const host = hostUri?.match(/^(\[[^\]]+\]|[^:]+)/)?.[1];
  if (Platform.OS === "android" && (!host || host === "localhost" || host === "127.0.0.1")) {
    return "10.0.2.2";
  }
  return host ?? "localhost";
}

export const API_URL = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, "")
  || `http://${resolveHost()}:4000/api`;
