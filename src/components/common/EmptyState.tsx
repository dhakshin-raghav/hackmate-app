import React from 'react';
import { View, Text } from 'react-native';
import { Search, Inbox, Wifi, AlertCircle } from 'lucide-react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from './Button';

interface EmptyStateProps {
  type?: 'search' | 'no-data' | 'offline' | 'error';
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type = 'no-data',
  title,
  message,
  actionLabel,
  onAction,
}) => {
  const { isDarkMode } = useThemeStore();

  const getConfig = () => {
    switch (type) {
      case 'search':
        return {
          icon: Search,
          defaultTitle: 'No Results Found',
          defaultMessage: 'Try adjusting your search or filters to find what you\'re looking for.',
          iconColor: '#3b82f6',
        };
      case 'offline':
        return {
          icon: Wifi,
          defaultTitle: 'No Internet Connection',
          defaultMessage: 'Please check your connection and try again.',
          iconColor: '#f59e0b',
        };
      case 'error':
        return {
          icon: AlertCircle,
          defaultTitle: 'Something Went Wrong',
          defaultMessage: 'We encountered an error. Please try again.',
          iconColor: '#ef4444',
        };
      default:
        return {
          icon: Inbox,
          defaultTitle: 'Nothing Here Yet',
          defaultMessage: 'Check back later for new content.',
          iconColor: '#64748b',
        };
    }
  };

  const config = getConfig();
  const Icon = config.icon;
  const displayTitle = title || config.defaultTitle;
  const displayMessage = message || config.defaultMessage;

  return (
    <Animated.View
      entering={FadeIn.duration(400)}
      className="flex-1 items-center justify-center py-16 px-8"
    >
      <View
        className={`w-20 h-20 rounded-full items-center justify-center ${
          isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
        }`}
      >
        <Icon size={32} color={config.iconColor} />
      </View>

      <Text
        className={`text-2xl font-black text-center mt-6 ${
          isDarkMode ? 'text-white' : 'text-slate-900'
        }`}
      >
        {displayTitle}
      </Text>

      <Text
        className={`text-base text-center mt-3 leading-6 ${
          isDarkMode ? 'text-slate-400' : 'text-slate-500'
        }`}
      >
        {displayMessage}
      </Text>

      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          onPress={onAction}
          className="mt-8"
        />
      )}
    </Animated.View>
  );
};
