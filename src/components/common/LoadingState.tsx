import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';

interface LoadingStateProps {
  size?: 'small' | 'large';
  fullScreen?: boolean;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  size = 'large',
  fullScreen = false,
}) => {
  const { isDarkMode } = useThemeStore();

  if (fullScreen) {
    return (
      <Animated.View
        entering={FadeIn.duration(200)}
        className={`flex-1 items-center justify-center ${
          isDarkMode ? 'bg-slate-950' : 'bg-white'
        }`}
      >
        <View className={`rounded-3xl px-8 py-6 ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
          <ActivityIndicator
            size={size}
            color="#3b82f6"
          />
        </View>
      </Animated.View>
    );
  }

  return (
    <View className="py-16 items-center justify-center">
      <ActivityIndicator
        size={size}
        color="#3b82f6"
      />
    </View>
  );
};

// Skeleton Loader Components
export const SkeletonCard: React.FC = () => {
  const { isDarkMode } = useThemeStore();

  return (
    <Animated.View
      entering={FadeIn}
      className={`p-5 rounded-[32px] border mb-5 ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}
    >
      {/* Header */}
      <View className="flex-row justify-between items-start mb-4">
        <View
          className={`w-20 h-6 rounded-lg ${
            isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
          }`}
        />
        <View
          className={`w-10 h-6 rounded-lg ${
            isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
          }`}
        />
      </View>

      {/* Title */}
      <View
        className={`w-3/4 h-7 rounded-lg mb-2 ${
          isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
        }`}
      />

      {/* Subtitle */}
      <View
        className={`w-1/2 h-5 rounded-lg mb-4 ${
          isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
        }`}
      />

      {/* Tags */}
      <View className="flex-row gap-2 mb-4">
        <View
          className={`w-20 h-6 rounded-md ${
            isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
          }`}
        />
        <View
          className={`w-24 h-6 rounded-md ${
            isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
          }`}
        />
      </View>

      {/* Footer */}
      <View className="flex-row justify-between items-center">
        <View
          className={`w-32 h-5 rounded-lg ${
            isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
          }`}
        />
        <View
          className={`w-24 h-10 rounded-xl ${
            isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
          }`}
        />
      </View>
    </Animated.View>
  );
};

export const SkeletonList: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <View>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </View>
  );
};
