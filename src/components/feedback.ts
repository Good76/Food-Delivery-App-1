import { Alert, AlertButton, Platform } from "react-native";

export function showAlert(title: string, message: string, buttons?: AlertButton[]) {
  if (Platform.OS !== "web") {
    Alert.alert(title, message, buttons);
    return;
  }

  const text = `${title}\n\n${message}`;
  if (!buttons?.length) {
    window.alert(text);
    return;
  }
  const confirmButton = buttons.find((button) => button.style !== "cancel");
  const cancelButton = buttons.find((button) => button.style === "cancel");
  if (window.confirm(text)) confirmButton?.onPress?.();
  else cancelButton?.onPress?.();
}
