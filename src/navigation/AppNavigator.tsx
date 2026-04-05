import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useThemeStore } from '../stores/themeStore';
import { useAuthStore } from '../stores/authStore';

// Landing Screen
import LandingScreen from '../screens/LandingScreen';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import EmailVerificationScreen from '../screens/auth/EmailVerificationScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// Main App Screens
import TabNavigator from './TabNavigator';

// Hackathon Screens
import HackathonDetailScreen from '../screens/hackathons/HackathonDetailScreen';
import BookmarksScreen from '../screens/hackathons/BookmarksScreen';

// Teams + Resource Screens
import CreateTeammateRequestScreen from '../screens/collegeHub/CreateTeammateRequestScreen';
import TeamDetailScreen from '../screens/collegeHub/TeamDetailScreen';
import ResourcesScreen from '../screens/collegeHub/ResourcesScreen';
import ChatScreen from '../screens/messages/ChatScreen';

// Profile Screens
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

// Resource Screens
import ResourceDetailScreen from '../screens/resources/ResourceDetailScreen';

export type RootStackParamList = {
  Landing: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  EmailVerification: { email: string };
  ForgotPassword: undefined;
  Main: undefined;
  HackathonDetail: { hackathonId: string };
  Bookmarks: undefined;
  TeammateRequestDetail: { requestId: string };
  CreateTeammateRequest: {
    hackathonId?: string;
    source?: 'unstop' | 'devpost' | 'other';
    hackathonTitle?: string;
    hackathonUrl?: string;
    deadlineText?: string;
    thumbnailUrl?: string;
  };
  TeamDetail: { teamId: string };
  Resources: undefined;
  ResourceDetail: { resourceId: string };
  CollectionDetail: { collectionId: string };
  Messages: undefined;
  Chat: {
    conversationId?: string;
    teamId?: string;
    teamName?: string;
    hackathonTitle?: string;
    userId?: string;
    userName?: string;
  };
  Notifications: undefined;
  Profile: { userId: string };
  EditProfile: undefined;
  Competitions: undefined;
  Search: { initialQuery?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const { isDarkMode } = useThemeStore();
  const { isAuthenticated } = useAuthStore();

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
    <Stack.Navigator
      screenOptions={screenOptions}
      initialRouteName={isAuthenticated ? 'Main' : 'Landing'}
    >
      {!isAuthenticated ? (
        <>
          <Stack.Screen
            name="Landing"
            component={LandingScreen}
            options={{ headerShown: false }}
          />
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
          <Stack.Screen
            name="EmailVerification"
            component={EmailVerificationScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPasswordScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Main"
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="HackathonDetail"
            component={HackathonDetailScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Bookmarks"
            component={BookmarksScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CreateTeammateRequest"
            component={CreateTeammateRequestScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="TeamDetail"
            component={TeamDetailScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Chat"
            component={ChatScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Resources"
            component={ResourcesScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ResourceDetail"
            component={ResourceDetailScreen}
            options={{ headerShown: false }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;