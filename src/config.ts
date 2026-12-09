import Constants from "expo-constants";
import { Platform } from "react-native";

const PORT = 4000;

/**
 * Адрес локального API.
 * - Expo Go на телефоне: берём IP компьютера из hostUri (тот же, что у Metro).
 * - Android-эмулятор: 10.0.2.2
 * - Веб / iOS-симулятор: localhost
 * Если автоопределение не сработало — впишите IP компьютера в MANUAL_HOST.
 */
const MANUAL_HOST = "";

function resolveHost(): string {
  if (MANUAL_HOST) return MANUAL_HOST;
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) return hostUri.split(":")[0];
  return Platform.OS === "android" ? "10.0.2.2" : "localhost";
}

export const API_URL = `http://${resolveHost()}:${PORT}/api`;
