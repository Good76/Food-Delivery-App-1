export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  SignUp: undefined;
  Forgot: undefined;
  Verification: { email: string; name?: string; next: "signup" | "reset" };
  Location: undefined;
  Main: undefined;
  RestaurantView: { id: string };
  FoodDetails: { id: string; restaurantName: string };
  Cart: undefined;
  Payment: undefined;
  AddCard: undefined;
  Success: { orderId: string };
  TrackOrder: { orderId: string };
  EditProfile: undefined;
  Addresses: undefined;
  AddAddress: undefined;
};

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Orders: undefined;
  Profile: undefined;
};

import type { CompositeScreenProps } from "@react-navigation/native";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;
