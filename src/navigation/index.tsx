import React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { RootStackParamList, TabParamList } from "./types";
import { useAuth } from "../context/AuthContext";
import { colors } from "../theme";

import SplashScreen from "../screens/auth/SplashScreen";
import OnboardingScreen from "../screens/auth/OnboardingScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import SignUpScreen from "../screens/auth/SignUpScreen";
import ForgotScreen from "../screens/auth/ForgotScreen";
import VerificationScreen from "../screens/auth/VerificationScreen";
import LocationScreen from "../screens/auth/LocationScreen";
import HomeScreen from "../screens/main/HomeScreen";
import SearchScreen from "../screens/main/SearchScreen";
import RestaurantScreen from "../screens/main/RestaurantScreen";
import FoodDetailsScreen from "../screens/main/FoodDetailsScreen";
import CartScreen from "../screens/order/CartScreen";
import PaymentScreen from "../screens/order/PaymentScreen";
import AddCardScreen from "../screens/order/AddCardScreen";
import SuccessScreen from "../screens/order/SuccessScreen";
import TrackOrderScreen from "../screens/order/TrackOrderScreen";
import OrdersScreen from "../screens/order/OrdersScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";
import EditProfileScreen from "../screens/profile/EditProfileScreen";
import AddressesScreen from "../screens/profile/AddressesScreen";
import AddAddressScreen from "../screens/profile/AddAddressScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const icons: Record<keyof TabParamList, [string, string]> = {
  Home: ["home", "home-outline"],
  Search: ["search", "search-outline"],
  Orders: ["receipt", "receipt-outline"],
  Profile: ["person", "person-outline"],
};

function Tabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { height: 58 + insets.bottom, paddingBottom: insets.bottom + 4, paddingTop: 6, borderTopColor: colors.border },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        tabBarIcon: ({ focused, color }) => (
          <Ionicons name={(focused ? icons[route.name][0] : icons[route.name][1]) as any} size={22} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} options={{ title: "My Orders" }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function Navigation() {
  const { user } = useAuth();
  return (
    <NavigationContainer theme={{ ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.white } }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Group>
            <Stack.Screen name="Location" component={LocationScreen} />
            <Stack.Screen name="Main" component={Tabs} />
            <Stack.Screen name="RestaurantView" component={RestaurantScreen} />
            <Stack.Screen name="FoodDetails" component={FoodDetailsScreen} />
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
            <Stack.Screen name="AddCard" component={AddCardScreen} />
            <Stack.Screen name="Success" component={SuccessScreen} options={{ gestureEnabled: false }} />
            <Stack.Screen name="TrackOrder" component={TrackOrderScreen} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen name="Addresses" component={AddressesScreen} />
            <Stack.Screen name="AddAddress" component={AddAddressScreen} />
          </Stack.Group>
        ) : (
          <Stack.Group>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="Forgot" component={ForgotScreen} />
            <Stack.Screen name="Verification" component={VerificationScreen} />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
