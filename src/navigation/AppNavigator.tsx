import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../stores/authStore';
import { useThemeStore } from '../stores/themeStore';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// Main App Screens
import TabNavigator from './TabNavigator';
import LoadingScreen from '../screens/LoadingScreen';

export type RootStackParamList = {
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
  const { isAuthenticated, isLoading } = useAuthStore();
  const { isDarkMode } = useThemeStore();

  if (isLoading) {
    return <LoadingScreen />;
  }

  const screenOptions = {
    headerStyle: {
      backgroundColor: isDarkMode ? '#111827' : '#ffffff',
    },
    headerTintColor: isDarkMode ? '#ffffff' : '#000000',
    headerTitleStyle: {
      fontWeight: 'bold',
    },
  };

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      {/* {!isAuthenticated ? (
        // Auth Stack
        <>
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
        </>
      ) : ( */}
        {/* // Main App Stack */}
        <>
          <Stack.Screen 
            name="Main" 
            component={TabNavigator}
            options={{ headerShown: false }}
          />
        </>
      {/* )} */}
    </Stack.Navigator>
  );
};

export default AppNavigator;