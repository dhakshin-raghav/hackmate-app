import React from 'react';
import { View } from 'react-native';
import { useThemeStore } from '../../stores/themeStore';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  shadow = true,
}) => {
  const { isDarkMode } = useThemeStore();

  const getPaddingClasses = () => {
    switch (padding) {
      case 'sm':
        return 'p-3';
      case 'md':
        return 'p-4';
      case 'lg':
        return 'p-6';
      default:
        return 'p-4';
    }
  };

  const getBackgroundClasses = () => {
    return isDarkMode 
      ? 'bg-gray-800 border-gray-700' 
      : 'bg-white border-gray-200';
  };

  const getShadowClasses = () => {
    if (!shadow) return '';
    return isDarkMode 
      ? 'shadow-lg shadow-black/20' 
      : 'shadow-md shadow-gray-300/20';
  };

  return (
    <View
      className={`rounded-xl border ${getBackgroundClasses()} ${getShadowClasses()} ${getPaddingClasses()} ${className}`}
    >
      {children}
    </View>
  );
};