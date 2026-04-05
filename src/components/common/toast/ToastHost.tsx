import React, { useEffect, useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { CircleAlert, CircleCheck, Info } from 'lucide-react-native';
import { useToastStore } from '../../../stores/toastStore';
import { useThemeStore } from '../../../stores/themeStore';

export const ToastHost: React.FC = () => {
  const { queue, shift } = useToastStore();
  const { isDarkMode } = useThemeStore();

  const current = queue[0];

  useEffect(() => {
    if (!current) return;
    const timer = setTimeout(() => shift(), 2600);
    return () => clearTimeout(timer);
  }, [current, shift]);

  const config = useMemo(() => {
    if (!current) return null;

    if (current.type === 'success') {
      return { icon: CircleCheck, color: '#10B981' };
    }

    if (current.type === 'error') {
      return { icon: CircleAlert, color: '#F87171' };
    }

    return { icon: Info, color: '#3B82F6' };
  }, [current]);

  if (!current || !config) return null;

  const Icon = config.icon;

  return (
    <View pointerEvents="none" className="absolute left-0 right-0 top-12 z-50 items-center px-4">
      <Animated.View
        entering={FadeInDown.duration(250)}
        exiting={FadeOutUp.duration(220)}
        className={`w-full rounded-2xl border px-4 py-3 ${
          isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-white'
        }`}
      >
        <View className="flex-row items-center">
          <Icon size={20} color={config.color} />
          <Text className={`ml-2 flex-1 font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {current.title}
          </Text>
        </View>
        {current.description ? (
          <Text className={`mt-1 text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            {current.description}
          </Text>
        ) : null}
      </Animated.View>
    </View>
  );
};
