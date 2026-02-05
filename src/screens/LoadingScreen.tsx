import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../stores/themeStore';

const LoadingScreen: React.FC = () => {
  const { isDarkMode } = useThemeStore();

  return (
    <View 
      className={`flex-1 justify-center items-center ${
        isDarkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}
    >
      <ActivityIndicator 
        size="large" 
        color="#2563EB"
        className="mb-4"
      />
      <Text 
        className={`text-lg font-medium ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}
      >
        Loading...
      </Text>
    </View>
  );
};

export default LoadingScreen;