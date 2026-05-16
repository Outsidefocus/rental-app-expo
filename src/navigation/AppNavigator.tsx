// src/navigation/AppNavigator.tsx
import React from 'react';
import { View } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { useAuthStore, useAppStore } from '../store/useStore';
import { useTheme } from '../hooks/useTheme';

// Auth Screens
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen, { ForgotPasswordScreen } from '../screens/Auth/RegisterScreen';

// Home Stack
import HomeScreen from '../screens/Home/HomeScreen';
import FavoritesScreen from '../screens/Home/FavoritesScreen';
import PropertyDetailScreen from '../screens/Property/PropertyDetailScreen';
import BookingFlowScreen from '../screens/Booking/BookingFlowScreen';
import BookingConfirmScreen from '../screens/Booking/BookingConfirmScreen';

// Booking Tab
import BookingsScreen from '../screens/Booking/BookingsScreen';

// Profile Tab
import ProfileScreen from '../screens/Profile/ProfileScreen';

// Host
import HostDashboardScreen, { AddPropertyScreen } from '../screens/Host/HostDashboardScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

// ─── Home Stack ───────────────────────────────────────────────────────────────
const HomeStackNavigator = () => (
  <HomeStack.Navigator screenOptions={{ headerShown: false }}>
    <HomeStack.Screen name="Home" component={HomeScreen} />
    <HomeStack.Screen name="PropertyDetail" component={PropertyDetailScreen} />
    <HomeStack.Screen name="BookingFlow" component={BookingFlowScreen} />
    <HomeStack.Screen name="BookingConfirm" component={BookingConfirmScreen} />
    <HomeStack.Screen name="HostDashboard" component={HostDashboardScreen} />
    <HomeStack.Screen name="AddProperty" component={AddPropertyScreen} />
  </HomeStack.Navigator>
);

// ─── Main Tabs ────────────────────────────────────────────────────────────────
const MainTabs = () => {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          paddingBottom: 6,
          paddingTop: 6,
          height: 62,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: 2 },
        tabBarIcon: ({ focused, color }) => {
          const icons: Record<string, [string, string]> = {
            HomeTab: ['home', 'home-outline'],
            FavoritesTab: ['heart', 'heart-outline'],
            BookingsTab: ['calendar', 'calendar-outline'],
            ProfileTab: ['person', 'person-outline'],
          };
          const [active, inactive] = icons[route.name] ?? ['ellipse', 'ellipse-outline'];
          return <Ionicons name={(focused ? active : inactive) as any} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStackNavigator} options={{ title: 'Explore' }} />
      <Tab.Screen name="FavoritesTab" component={FavoritesScreen} options={{ title: 'Saved' }} />
      <Tab.Screen name="BookingsTab" component={BookingsScreen} options={{ title: 'Trips' }} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
};

// ─── Root Navigator ───────────────────────────────────────────────────────────
const AppNavigator = () => {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  const isDark = useAppStore(s => s.isDarkMode);
  const { colors } = useTheme();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainTabs} />
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
