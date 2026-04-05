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
        return 'p-4';
      case 'md':
        return 'p-5';
      case 'lg':
        return 'p-7';
      default:
        return 'p-5';
    }
  };

  const getBackgroundClasses = () => {
    return isDarkMode 
      ? 'bg-[#16213a] border-[#25324f]' 
      : 'bg-white border-slate-200';
  };

  const getShadowClasses = () => {
    if (!shadow) return '';
    return isDarkMode 
      ? 'shadow-2xl shadow-black/30' 
      : 'shadow-xl shadow-slate-300/30';
  };

  return (
    <View
      className={`rounded-3xl border ${getBackgroundClasses()} ${getShadowClasses()} ${getPaddingClasses()} ${className}`}
    >
      {children}
    </View>
  );
};