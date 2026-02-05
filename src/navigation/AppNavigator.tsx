import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useThemeStore } from '../stores/themeStore';

// Landing Screen
import LandingScreen from '../screens/LandingScreen';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// Main App Screens
import TabNavigator from './TabNavigator';

export type RootStackParamList = {
  Landing: undefined;
  Login: undefined;
  Register: undefined;
  Main: undefined;
  HackathonDetail: { hackathonId: string };
  TeammateRequestDetail: { requestId: string };
  Profile: { userId: string };
  Settings: undefined;
  CreateTeammateRequest: { hackathonId?: string };
  TeamDetail: { teamId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const { isDarkMode } = useThemeStore();

  const screenOptions = {
    headerStyle: {
      backgroundColor: isDarkMode ? '#111827' : '#ffffff',
    },
    headerTintColor: isDarkMode ? '#ffffff' : '#000000',
    headerTitleStyle: {
      fontWeight: 'bold' as const,
    },
  };

  return (
    <Stack.Navigator screenOptions={screenOptions} initialRouteName="Landing">
      {/* Landing Screen - shown on app load */}
      <Stack.Screen
        name="Landing"
        component={LandingScreen}
        options={{ headerShown: false }}
      />

      {/* Auth Stack */}
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ headerShown: false }}
      />

      {/* Main App Stack */}
      <Stack.Screen
        name="Main"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;