import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { View, Text } from 'react-native';

import { useThemeStore } from '../stores/themeStore';



// Screens

import HomeScreen from '../screens/main/HomeScreen';

import HackathonsScreen from '../screens/hackathons/HackathonsScreen';

import CollegeHubScreen from '../screens/collegeHub/CollegeHubScreen';

import ProfileScreen from '../screens/profile/ProfileScreen';

import SettingsScreen from '../screens/settings/SettingsScreen';



export type TabParamList = {

  Home: undefined;

  Hackathons: undefined;

  CollegeHub: undefined;

  Profile: undefined;

  Settings: undefined;

};



const Tab = createBottomTabNavigator<TabParamList>();



const TabNavigator: React.FC = () => {

  const { isDarkMode } = useThemeStore();



  const tabBarOptions = {

    tabBarStyle: {

      backgroundColor: isDarkMode ? '#1F2937' : '#ffffff',

      borderTopColor: isDarkMode ? '#374151' : '#E5E7EB',

      paddingTop: 8,

      paddingBottom: 8,

      height: 70,

    },

    tabBarActiveTintColor: '#2563EB',

    tabBarInactiveTintColor: isDarkMode ? '#9CA3AF' : '#6B7280',

    tabBarLabelStyle: {

      fontSize: 12,

      fontWeight: '500',

      marginTop: 4,

    },

    headerStyle: {

      backgroundColor: isDarkMode ? '#111827' : '#ffffff',

      elevation: 0,

      shadowOpacity: 0,

      borderBottomWidth: 1,

      borderBottomColor: isDarkMode ? '#374151' : '#E5E7EB',

    },

    headerTintColor: isDarkMode ? '#ffffff' : '#000000',

    headerTitleStyle: {

      fontWeight: 'bold',

      fontSize: 18,

    },

  };



  return (

    <Tab.Navigator screenOptions={tabBarOptions}>

      <Tab.Screen

        name="Home"

        component={HomeScreen}

        options={{

          tabBarIcon: ({ color, size }) => (

            <TabIcon name="home" color={color} size={size} />

          ),

          title: 'Dashboard',

        }}

      />

      <Tab.Screen

        name="Hackathons"

        component={HackathonsScreen}

        options={{

          tabBarIcon: ({ color, size }) => (

            <TabIcon name="code" color={color} size={size} />

          ),

          title: 'Discover',

        }}

      />

      <Tab.Screen

        name="CollegeHub"

        component={CollegeHubScreen}

        options={{

          tabBarIcon: ({ color, size }) => (

            <TabIcon name="users" color={color} size={size} />

          ),

          title: 'College Hub',

        }}

      />

      <Tab.Screen

        name="Profile"

        component={ProfileScreen}

        options={{

          tabBarIcon: ({ color, size }) => (

            <TabIcon name="user" color={color} size={size} />

          ),

        }}

      />

      <Tab.Screen
        name="Settings"

        component={SettingsScreen}

        options={{

          tabBarIcon: ({ color, size }) => (

            <TabIcon name="settings" color={color} size={size} />

          ),

        }}

      />

    </Tab.Navigator>

  );

};



// Simple icon component (you can replace with your preferred icon library)

const TabIcon: React.FC<{ name: string; color: string; size: number }> = ({

  name,

  color,

  size,

}) => {

  const getIcon = () => {

    switch (name) {

      case 'home':

        return '🏠';

      case 'code':

        return '💻';

      case 'users':

        return '👥';

      case 'user':

        return '👤';

      case 'settings':

        return '⚙️';

      default:

        return '📱';

    }

  };



  return (

    <View

      style={{

        width: size,

        height: size,

        alignItems: 'center',

        justifyContent: 'center',

      }}

    >

      <Text style={{ fontSize: size - 4 }}>

        {getIcon()}

      </Text>

    </View>

  );

};



export default TabNavigator;