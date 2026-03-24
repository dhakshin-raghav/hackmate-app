import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useThemeStore } from '../stores/themeStore';

// Landing Screen
import LandingScreen from '../screens/LandingScreen';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import EmailVerificationScreen from '../screens/auth/EmailVerificationScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// Onboarding
import OnboardingScreen from '../screens/onboarding/OnboardingScreen';

// Main App Screens
import TabNavigator from './TabNavigator';

// Hackathon Screens
import HackathonDetailScreen from '../screens/hackathons/HackathonDetailScreen';
import BookmarksScreen from '../screens/hackathons/BookmarksScreen';

// College Hub Screens
import CreateTeammateRequestScreen from '../screens/collegeHub/CreateTeammateRequestScreen';
import TeammateRequestDetailScreen from '../screens/collegeHub/TeammateRequestDetailScreen';
import TeamDetailScreen from '../screens/collegeHub/TeamDetailScreen';
import ResourcesScreen from '../screens/collegeHub/ResourcesScreen';

// Messages Screens
import MessagesScreen from '../screens/messages/MessagesScreen';
import ChatScreen from '../screens/messages/ChatScreen';

// Notifications Screen
import NotificationsScreen from '../screens/notifications/NotificationsScreen';

// Profile Screens
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import PublicProfileScreen from '../screens/profile/PublicProfileScreen';

// Competition Screens
import CompetitionsScreen from '../screens/competitions/CompetitionsScreen';

// Resource Screens
import ResourceDetailScreen from '../screens/resources/ResourceDetailScreen';

// College Hub Screens - Collections
import CollectionDetailScreen from '../screens/collegeHub/CollectionDetailScreen';

// Search Screens
import SearchResultsScreen from '../screens/search/SearchResultsScreen';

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
  CreateTeammateRequest: { hackathonId?: string };
  TeamDetail: { teamId: string };
  Resources: undefined;
  ResourceDetail: { resourceId: string };
  CollectionDetail: { collectionId: string };
  Messages: undefined;
  Chat: { conversationId: string; userId: string; userName: string };
  Notifications: undefined;
  Profile: { userId: string };
  EditProfile: undefined;
  Competitions: undefined;
  Search: { initialQuery?: string };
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

      {/* Onboarding */}
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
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

      {/* Main App Stack */}
      <Stack.Screen
        name="Main"
        component={TabNavigator}
        options={{ headerShown: false }}
      />

      {/* Hackathon Screens */}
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

      {/* College Hub Screens */}
      <Stack.Screen
        name="CreateTeammateRequest"
        component={CreateTeammateRequestScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TeammateRequestDetail"
        component={TeammateRequestDetailScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TeamDetail"
        component={TeamDetailScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Resources"
        component={ResourcesScreen}
        options={{ headerShown: false }}
      />

      {/* Messages Screens */}
      <Stack.Screen
        name="Messages"
        component={MessagesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Chat"
        component={ChatScreen}
        options={{ headerShown: false }}
      />

      {/* Notifications Screen */}
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ headerShown: false }}
      />

      {/* Profile Screens */}
      <Stack.Screen
        name="Profile"
        component={PublicProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ headerShown: false }}
      />

      {/* Competition Screens */}
      <Stack.Screen
        name="Competitions"
        component={CompetitionsScreen}
        options={{ headerShown: false }}
      />

      {/* Resource Screens */}
      <Stack.Screen
        name="ResourceDetail"
        component={ResourceDetailScreen}
        options={{ headerShown: false }}
      />

      {/* Collection Detail */}
      <Stack.Screen
        name="CollectionDetail"
        component={CollectionDetailScreen}
        options={{ headerShown: false }}
      />

      {/* Search Screens */}
      <Stack.Screen
        name="Search"
        component={SearchResultsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;