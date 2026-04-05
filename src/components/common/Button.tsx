import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { useThemeStore } from '../../stores/themeStore';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  textStyle?: string;
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  textStyle = '',
  children,
}) => {
  const { isDarkMode } = useThemeStore();

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          button: `bg-blue-600 border-blue-600 ${!disabled && 'shadow-xl shadow-blue-500/30'}`,
          text: 'text-white font-bold',
          loader: '#ffffff'
        };
      case 'secondary':
        return {
          button: isDarkMode ? 'bg-slate-700 border-slate-700' : 'bg-slate-900 border-slate-900',
          text: 'text-white font-bold',
          loader: '#ffffff'
        };
      case 'outline':
        return {
          button: `${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border`,
          text: isDarkMode ? 'text-white font-bold' : 'text-slate-900 font-bold',
          loader: isDarkMode ? '#ffffff' : '#0f172a'
        };
      case 'ghost':
        return {
          button: 'bg-transparent border-transparent',
          text: 'text-blue-600 font-bold',
          loader: '#2563eb'
        };
      default:
        return { button: 'bg-blue-600', text: 'text-white', loader: '#ffffff' };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm': return { container: 'px-4 py-2', text: 'text-xs' };
      case 'lg': return { container: 'px-8 py-4.5', text: 'text-base' };
      default: return { container: 'px-6 py-3.5', text: 'text-sm' };
    }
  };

  const styles = getVariantStyles();
  const sizes = getSizeStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      className={`rounded-2xl border flex-row items-center justify-center ${styles.button} ${sizes.container} ${
        disabled ? 'opacity-50' : ''
      } ${className}`}
      // Native elevation for Android
      style={variant === 'primary' && !disabled ? {
        elevation: 8,
        shadowColor: '#2563eb',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      } : {}}
    >
      {loading ? (
        <ActivityIndicator size="small" color={styles.loader} />
      ) : (
        <View className="flex-row items-center">
          {children || (
            <Text className={`text-center tracking-tight ${styles.text} ${sizes.text} ${textStyle}`}>
              {title}
            </Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};